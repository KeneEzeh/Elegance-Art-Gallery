import { isAxiosError } from "axios";
import { UserActions } from "../store/user";
import axios from "../Service/axios";
import { LoginDataType } from "../components/Login";
import { AppDispatch } from "../store";
import { AddressData } from "../components/dashboard/Payment/Shipping";
import { Data } from "../components/dashboard/CartDetails";
import { getRole, getUserId, setSession, updateSessionAddress } from "../auth/session";

export const loginUser = async (formData: LoginDataType, dispatch: AppDispatch) => {
	try {
		dispatch(UserActions.startLoading());

		const response = await axios.post("/users/login", formData);
		setSession({
			token: response.data.token,
			role: response.data.role,
			user: response.data.user,
		});
		dispatch(UserActions.endLoading());
		dispatch(UserActions.loginUser(response.data.user));
		return response;
	} catch (err) {
		dispatch(UserActions.endLoading());
		if (isAxiosError(err)) {
			return err.response;
		}
		return undefined;
	}
};

export const paystackVerify = async (cardDetails: Data, dispatch: AppDispatch) => {
	try {
		dispatch(UserActions.startLoading());
		const response = await axios.post("/payment/verify", cardDetails);

		if (response.status === 200) {
			dispatch(UserActions.paySuccess());
		} else {
			dispatch(UserActions.payFail());
		}

		dispatch(UserActions.endLoading());
		dispatch(UserActions.paystackVerify(response.data));
		return response;
	} catch (err) {
		dispatch(UserActions.endLoading());
		dispatch(UserActions.payFail());
		if (isAxiosError(err)) {
			return err.response;
		}
		return undefined;
	}
};

export type SavedShippingAddress = AddressData & {
	id: string;
	isDefault?: boolean;
};

export const fetchDeliveryAddress = async (): Promise<AddressData | null> => {
	const userId = getUserId();
	const role = getRole();
	if (!userId) {
		return null;
	}

	const path =
		role === "User" ? `/delivery/${userId}/address` : `/delivery/${userId}/artist-address`;
	const response = await axios.get(path);
	const data = response.data as AddressData;
	return {
		address: data?.address ? String(data.address) : "",
		state: data?.state ? String(data.state) : "",
		zipcode: data?.zipcode != null && data.zipcode !== "" ? String(data.zipcode) : "",
	};
};

export const fetchShippingBook = async (): Promise<SavedShippingAddress[]> => {
	const response = await axios.get("/delivery/book");
	const addresses = (response.data?.addresses ?? []) as Array<{
		id: string;
		address?: string;
		state?: string;
		zipcode?: string | number;
		isDefault?: boolean;
	}>;
	return addresses.map((entry) => ({
		id: entry.id,
		address: entry.address ? String(entry.address) : "",
		state: entry.state ? String(entry.state) : "",
		zipcode: entry.zipcode != null && entry.zipcode !== "" ? String(entry.zipcode) : "",
		isDefault: Boolean(entry.isDefault),
	}));
};

export const shipping = async (formDetails: AddressData, dispatch: AppDispatch) => {
	try {
		dispatch(UserActions.startLoading());
		const userId = getUserId();
		const role = getRole();
		const path =
			role === "User"
				? `/delivery/${userId}/add-address`
				: `/delivery/${userId}/add-artist-address`;
		const response = await axios.post(path, formDetails);

		if (response.status === 200 && response.data?.user) {
			updateSessionAddress(response.data.user);
		}

		dispatch(UserActions.endLoading());
		dispatch(UserActions.shipping(response.data));
		return response;
	} catch (err) {
		dispatch(UserActions.endLoading());
		if (isAxiosError(err)) {
			return err.response;
		}
		return undefined;
	}
};

export const attachCheckoutShipping = async (
	payload: {
		artworkId: string;
		addressId?: string;
		address?: string;
		state?: string;
		zipcode?: string;
		saveToBook?: boolean;
	},
	dispatch: AppDispatch
) => {
	try {
		dispatch(UserActions.startLoading());
		const response = await axios.post("/delivery/checkout-shipping", payload);
		dispatch(UserActions.endLoading());
		dispatch(UserActions.shipping(response.data));
		return response;
	} catch (err) {
		dispatch(UserActions.endLoading());
		if (isAxiosError(err)) {
			return err.response;
		}
		return undefined;
	}
};

export const getUser = async (dispatch: AppDispatch) => {
	try {
		const response = await axios.get("/users/all");

		if (!response.data) {
			throw new Error("error fetching data");
		}

		dispatch(UserActions.getUser(response.data));
	} catch (error) {
		console.log(error);
	}
};

export const getBids = async (artworkId: string, dispatch: AppDispatch) => {
	try {
		const response = await axios.get(`/artwork/list-bids/${artworkId}`);

		if (!response.data) {
			throw new Error("error fetching data");
		}

		dispatch(UserActions.getBids(response.data));
		return response.data.bids;
	} catch (error) {
		console.log(error);
	}
};
