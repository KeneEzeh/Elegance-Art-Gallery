const LOCAL_API_URL = "http://localhost:5001";

export const getApiUrl = (): string => {
	const url = import.meta.env.API_URL?.trim();
	if (url) {
		return url.replace(/\/$/, "");
	}
	if (import.meta.env.DEV) {
		return LOCAL_API_URL;
	}
	throw new Error("API_URL is missing. Set it in the host environment and rebuild.");
};

export const getPaystackPublicKey = (): string => {
	return import.meta.env.PAYSTACK_PUBLIC_KEY?.trim() ?? "";
};

export const getGoogleAuthUrl = (): string => {
	return `${getApiUrl()}/google`;
};
