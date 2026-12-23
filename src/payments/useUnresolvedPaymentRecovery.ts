import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { parsePaymentVerifySuccess, paystackVerify } from "../api/user";
import { removeFromCart } from "../api/cart";
import { getUserId } from "../auth/session";
import {
	beginPaymentVerification,
	clearUnresolvedPayment,
	endPaymentVerification,
	readUnresolvedPayment,
	type UnresolvedPayment,
	type UnresolvedPaymentRead,
} from "./unresolvedPayment";

export const UNCONFIRMED_PAYMENT_MESSAGE =
	"Payment may still be processing. Check its status before trying again.";

const STORAGE_UNAVAILABLE_MESSAGE =
	"Payment recovery details could not be read from this browser. Try again without starting another payment.";

const readApiError = (res: { data?: { error?: unknown } } | undefined, fallback: string): string => {
	const error = res?.data?.error;
	return typeof error === "string" && error.trim() ? error : fallback;
};

const applyUnresolvedRead = (
	read: UnresolvedPaymentRead,
	setUnresolved: (record: UnresolvedPayment | null) => void,
	setStorageUnavailable: (value: boolean) => void
) => {
	if (read.status === "unavailable") {
		setStorageUnavailable(true);
		return;
	}
	setStorageUnavailable(false);
	setUnresolved(read.status === "found" ? read.record : null);
};

export const useUnresolvedPaymentRecovery = () => {
	const navigate = useNavigate();
	const dispatch = useDispatch();
	const checkoutBusyRef = useRef(false);
	const [checkoutBusy, setCheckoutBusy] = useState(false);
	const [unresolved, setUnresolved] = useState<UnresolvedPayment | null>(null);
	const [storageUnavailable, setStorageUnavailable] = useState(false);

	const syncUnresolvedFromStorage = () => {
		applyUnresolvedRead(readUnresolvedPayment(getUserId()), setUnresolved, setStorageUnavailable);
	};

	useEffect(() => {
		syncUnresolvedFromStorage();
		const onStorage = () => {
			syncUnresolvedFromStorage();
		};
		window.addEventListener("storage", onStorage);
		return () => {
			window.removeEventListener("storage", onStorage);
		};
	}, []);

	const startBusy = () => {
		checkoutBusyRef.current = true;
		setCheckoutBusy(true);
	};

	const finishBusy = () => {
		checkoutBusyRef.current = false;
		setCheckoutBusy(false);
	};

	const verifyPersistedPayment = (record: UnresolvedPayment, callbackReference?: string) => {
		const userId = getUserId()?.trim() ?? "";
		if (!userId || record.userId !== userId) {
			return;
		}

		const storedRead = readUnresolvedPayment(userId);
		if (storedRead.status === "unavailable") {
			setStorageUnavailable(true);
			toast.error(STORAGE_UNAVAILABLE_MESSAGE);
			return;
		}
		if (storedRead.status === "empty") {
			setStorageUnavailable(false);
			setUnresolved(null);
			return;
		}

		setStorageUnavailable(false);
		const stored = storedRead.record;
		if (
			stored.reference !== record.reference ||
			stored.artworkId !== record.artworkId ||
			stored.userId !== userId
		) {
			setUnresolved(stored);
			return;
		}

		if (callbackReference && callbackReference !== record.reference) {
			toast.error("This payment could not be matched. Check its status before trying again.");
			return;
		}

		if (!beginPaymentVerification(record.reference)) {
			return;
		}

		startBusy();

		paystackVerify({ reference: record.reference, artworkId: record.artworkId }, dispatch)
			.then((res) => {
				const storedNow = readUnresolvedPayment(userId);
				if (storedNow.status === "unavailable") {
					setStorageUnavailable(true);
					toast.error(STORAGE_UNAVAILABLE_MESSAGE);
					return;
				}
				if (storedNow.status === "empty") {
					setUnresolved(null);
					return;
				}
				if (
					storedNow.record.reference !== record.reference ||
					storedNow.record.artworkId !== record.artworkId
				) {
					setUnresolved(storedNow.record);
					return;
				}

				const verified = res?.status === 200 ? parsePaymentVerifySuccess(res.data) : null;
				if (
					!verified ||
					verified.data.paymentReference !== record.reference ||
					verified.data.artworkId !== record.artworkId
				) {
					toast.error(
						readApiError(
							res,
							"Payment is not confirmed yet. Check its status again before trying another payment."
						)
					);
					return;
				}

				clearUnresolvedPayment(record);
				setUnresolved(null);
				void removeFromCart(record.artworkId).catch(() => undefined);
				toast.success(verified.message);
				navigate(`/dashboard/payment-info/${record.artworkId}`);
			})
			.catch(() => {
				toast.error(
					"Payment is not confirmed yet. Check its status again before trying another payment."
				);
			})
			.finally(() => {
				endPaymentVerification(record.reference);
				finishBusy();
			});
	};

	const handleCheckPaymentStatus = () => {
		const storedRead = readUnresolvedPayment(getUserId());
		if (storedRead.status === "unavailable") {
			setStorageUnavailable(true);
			toast.error(STORAGE_UNAVAILABLE_MESSAGE);
			return;
		}
		if (storedRead.status === "empty") {
			setStorageUnavailable(false);
			setUnresolved(null);
			toast.info("There is no unconfirmed payment to check.");
			return;
		}
		setStorageUnavailable(false);
		setUnresolved(storedRead.record);
		verifyPersistedPayment(storedRead.record);
	};

	return {
		unresolved,
		setUnresolved,
		storageUnavailable,
		checkoutBusy,
		checkoutBusyRef,
		startBusy,
		finishBusy,
		syncUnresolvedFromStorage,
		verifyPersistedPayment,
		handleCheckPaymentStatus,
	};
};
