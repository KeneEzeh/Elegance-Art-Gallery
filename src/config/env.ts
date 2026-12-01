const DEFAULT_API_URL = "http://localhost:5000";

export const getApiUrl = (): string => {
	const url = import.meta.env.VITE_API_URL?.trim();
	return url ? url.replace(/\/$/, "") : DEFAULT_API_URL;
};

export const getPaystackPublicKey = (): string => {
	return import.meta.env.VITE_PAYSTACK_PUBLIC_KEY?.trim() ?? "";
};

export const getGoogleAuthUrl = (): string => {
	return `${getApiUrl()}/google`;
};
