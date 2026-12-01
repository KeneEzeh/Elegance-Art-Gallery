const DEFAULT_API_URL = "http://localhost:5000";

export const getApiUrl = (): string => {
	const url = import.meta.env.API_URL?.trim();
	return url ? url.replace(/\/$/, "") : DEFAULT_API_URL;
};

export const getPaystackPublicKey = (): string => {
	return import.meta.env.PAYSTACK_PUBLIC_KEY?.trim() ?? "";
};

export const getGoogleAuthUrl = (): string => {
	return `${getApiUrl()}/google`;
};
