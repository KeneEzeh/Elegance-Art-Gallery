import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { timeIcon, loveIcon, marisPic, arrowLeft } from "../../assets/dashboard";
import { Link } from "react-router-dom";
import { ProfileAvatar, FlexIcon } from "./helper/styles";
import { useParams } from "react-router-dom";
import { formatDate, numberWithCommas } from "./utils";
import { Art } from "./helper/Card";
import {
	createPaymentIntent,
	parsePaymentIntent,
	type PaymentIntent,
} from "../../api/user";
import { toast } from "react-toastify";
import { TbCurrencyNaira } from "react-icons/tb";
import { getUserId } from "../../auth/session";
import { getPaystackPublicKey } from "../../config/env";
import { fetchCart } from "../../api/cart";
import { editionLabel, isSoldOut } from "./utils/edition";
import { loadPaystackScript, openPaystackCheckout } from "../../payments/openPaystack";
import {
	isPaymentVerificationInFlight,
	persistUnresolvedPayment,
	readUnresolvedPayment,
	type UnresolvedPayment,
} from "../../payments/unresolvedPayment";
import {
	UNCONFIRMED_PAYMENT_MESSAGE,
	useUnresolvedPaymentRecovery,
} from "../../payments/useUnresolvedPaymentRecovery";
import UnresolvedPaymentRecovery from "./UnresolvedPaymentRecovery";
import loadingA from "../../assets/dashboard/loadingA.svg";

const readApiError = (res: { data?: { error?: unknown } } | undefined, fallback: string): string => {
	const error = res?.data?.error;
	return typeof error === "string" && error.trim() ? error : fallback;
};

const CartDetails = () => {
	const { cartId } = useParams();
	const publicKey = getPaystackPublicKey();
	const {
		unresolved,
		setUnresolved,
		storageUnavailable,
		checkoutBusy,
		checkoutBusyRef,
		startBusy,
		finishBusy,
		verifyPersistedPayment,
		handleCheckPaymentStatus,
	} = useUnresolvedPaymentRecovery();

	const [carts, setCarts] = React.useState<Art[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		fetchCart()
			.then((items) => {
				setCarts(items);
			})
			.catch((error) => {
				console.error("Error fetching cart:", error);
			})
			.finally(() => setLoading(false));
	}, [cartId]);

	const product = carts.find((p) => p.id === cartId);

	const handlePayment = async () => {
		if (!product || checkoutBusyRef.current) {
			return;
		}

		const userId = getUserId()?.trim() ?? "";
		if (!userId) {
			toast.error("Your session expired. Log in again.");
			return;
		}

		const pendingRead = readUnresolvedPayment(userId);
		if (pendingRead.status === "unavailable") {
			toast.error(
				"Payment recovery details could not be read from this browser. Try again without starting another payment."
			);
			return;
		}
		if (pendingRead.status === "found") {
			setUnresolved(pendingRead.record);
			toast.info(UNCONFIRMED_PAYMENT_MESSAGE);
			return;
		}
		setUnresolved(null);

		if (isSoldOut(product)) {
			return;
		}

		if (!publicKey) {
			toast.error("Paystack is not configured. Payment cannot continue.");
			return;
		}

		startBusy();

		let intent: PaymentIntent | null;
		try {
			const intentRes = await createPaymentIntent(product.id);
			intent = intentRes?.status === 200 ? parsePaymentIntent(intentRes.data) : null;
			if (!intent) {
				toast.error(readApiError(intentRes, "Unable to start payment. Please try again."));
				finishBusy();
				return;
			}
		} catch {
			toast.error("Unable to start payment. Please try again.");
			finishBusy();
			return;
		}

		const afterIntentRead = readUnresolvedPayment(userId);
		if (afterIntentRead.status === "unavailable") {
			toast.error(
				"Unable to save payment recovery details. Payment cannot continue."
			);
			finishBusy();
			return;
		}
		if (afterIntentRead.status === "found") {
			setUnresolved(afterIntentRead.record);
			if (
				afterIntentRead.record.reference !== intent.reference ||
				afterIntentRead.record.artworkId !== product.id
			) {
				toast.info(
					"Another payment is already unconfirmed. Check its status before trying again."
				);
			} else {
				toast.info(UNCONFIRMED_PAYMENT_MESSAGE);
			}
			finishBusy();
			return;
		}

		const record: UnresolvedPayment = {
			version: 1,
			userId,
			artworkId: product.id,
			reference: intent.reference,
		};
		const persistResult = await persistUnresolvedPayment(record);
		if (persistResult.status === "conflict") {
			setUnresolved(persistResult.record);
			toast.info(
				"Another payment is already unconfirmed. Check its status before trying again."
			);
			finishBusy();
			return;
		}
		if (persistResult.status === "exists") {
			setUnresolved(persistResult.record);
			toast.info(UNCONFIRMED_PAYMENT_MESSAGE);
			finishBusy();
			return;
		}
		if (persistResult.status !== "saved") {
			toast.error("Unable to save payment recovery details. Payment cannot continue.");
			finishBusy();
			return;
		}
		setUnresolved(persistResult.record);

		try {
			await loadPaystackScript();
			openPaystackCheckout({
				publicKey,
				email: intent.email,
				amount: intent.amount,
				reference: intent.reference,
				currency: "NGN",
				onSuccess: (response) => {
					const callbackRef =
						typeof response?.reference === "string" ? response.reference.trim() : "";
					verifyPersistedPayment(persistResult.record, callbackRef || undefined);
				},
				onClose: () => {
					if (isPaymentVerificationInFlight(persistResult.record.reference)) {
						return;
					}
					finishBusy();
					toast.info(UNCONFIRMED_PAYMENT_MESSAGE);
				},
			});
		} catch {
			finishBusy();
			toast.error(
				"Paystack could not open. If you completed payment, check its status before trying again."
			);
		}
	};

	const recovery = unresolved ? (
		<UnresolvedPaymentRecovery
			unresolved={unresolved}
			currentArtworkId={product?.id}
			busy={checkoutBusy}
			onCheck={handleCheckPaymentStatus}
		/>
	) : null;

	if (loading && !product && !unresolved) {
		return <img src={loadingA} alt="loading" style={{ margin: "20px auto", display: "block" }} />;
	}

	if (!product) {
		return (
			<div>
				<Link to="/dashboard/wishlist">
					<img src={arrowLeft} alt="" style={{ margin: "10px 20px", cursor: "pointer" }} />
				</Link>
				<div style={{ margin: "20px" }}>
					{recovery ?? <p>Product not found</p>}
					{storageUnavailable && !unresolved ? (
						<p>{UNCONFIRMED_PAYMENT_MESSAGE}</p>
					) : null}
				</div>
			</div>
		);
	}

	const { artName, price, artist, imageUrl, category, description, createdAt } = product;

	return (
		<div>
			<Link to="/dashboard/wishlist">
				<img src={arrowLeft} alt="" style={{ margin: "10px 20px", cursor: "pointer" }} />
			</Link>
			<DetailContainer>
				<DetailInfo>
					{/* <div> */}
					<h3>Popular Art</h3>
					<img src={imageUrl} alt="" id="photo" />
					<h4>{artName}</h4>
					{/* </div> */}

					<FlexIcon>
						<img src={timeIcon} alt="Time icon" />
						<span>{formatDate(createdAt)}</span>
					</FlexIcon>
					<h2><TbCurrencyNaira />{numberWithCommas(price)}</h2>
					<p>{editionLabel(product)}</p>
					{recovery ? (
						recovery
					) : storageUnavailable ? (
						<p>
							Payment recovery details could not be read from this browser. Try again without
							starting another payment.
						</p>
					) : isSoldOut(product) ? (
						<button type="button" disabled style={{cursor:"not-allowed",fontSize:"22px",opacity: 0.6}}>Sold out</button>
					) : (
						<button
							type="button"
							onClick={() => void handlePayment()}
							disabled={checkoutBusy}
							style={{cursor: checkoutBusy ? "not-allowed" : "pointer", fontSize:"22px", opacity: checkoutBusy ? 0.7 : 1}}
						>
							{checkoutBusy ? "Processing…" : "Buy"}
						</button>
					)}
				</DetailInfo>

				<DetailInfo>
					<FlexIcon>
						<img src={loveIcon} alt="Love icon" />
						<span>0</span>
					</FlexIcon>
					<ProfileAvatar src={marisPic} alt="Profile" />
					<h3>{artist.firstname}</h3>
					<h4>Artist</h4>
					<div>
						<p>{description}</p>
					</div>
					<table>
						<tr>
							<TableHeader>Location</TableHeader>
							<TableHeader>Specialized in</TableHeader>
						</tr>
						<tr>
							<td>{artist.address || "Not specified"}</td>
							<td>{category || ""}</td>
						</tr>
					</table>
					<div>
						<h3>More Art</h3>
						{/* <div></div> */}
					</div>
				</DetailInfo>
			</DetailContainer>
		</div>
	);
};

export default CartDetails;

const DetailContainer = styled.div`
	display: flex;
	justify-content: space-between;
	margin: 20px;
	gap: 30px;

	/* display: flex;
 flex-direction: column;
 align-items: center;
 margin: 0 auto;
 width: 80%;
 height: 80vh; */

	@media screen and (max-width: 768px) {
		width: 90%;
	}
`;

const DetailInfo = styled.div`
	display: flex;
	flex-direction: column;
	gap: 20px;
	flex: 1;
	width: 0px;

	/* display: flex;
 justify-content: space-between;
 width: 100%;
 padding: 1rem;
 border-bottom: 1px solid #ddd; */
	button {
		background-color: blue;
		color: white;
		width: Fill (500px);
		height: 46px;
		padding: 13px, 50px;
		border-radius: 16px;
		border: 2px;
		gap: 10px;
	}
	@media (max-width: 768px) {
		/* display: flex; */
		/* flex-direction: column; */
		/* #photo{
            height: 100px;
            width: 500%;
        } */
	}
`;

const TableHeader = styled.th`
	text-align: left;
	padding: 5px 0;
`;
