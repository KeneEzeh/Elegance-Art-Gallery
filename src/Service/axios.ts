import axios from "axios";
import { clearSession, getToken } from "../auth/session";
import { getApiUrl } from "../config/env";

const PUBLIC_AUTH_PATHS = [
	"/users/login",
	"/users/register",
	"/users/verify",
	"/users/resendOTP",
	"/users/forget-password",
	"/users/logout",
];

const isPublicAuthRequest = (url?: string): boolean => {
	if (!url) {
		return false;
	}
	return PUBLIC_AUTH_PATHS.some((path) => url.includes(path));
};

const api = axios.create({
	baseURL: getApiUrl(),
});

api.interceptors.request.use((config) => {
	const token = getToken();
	if (token) {
		config.headers.Authorization = `Bearer ${token}`;
	}

	if (!(config.data instanceof FormData)) {
		config.headers["Content-Type"] = "application/json";
	}

	return config;
});

api.interceptors.response.use(
	(response) => response,
	(error) => {
		const status = error.response?.status;
		const url = error.config?.url as string | undefined;

		if (status === 401 && !isPublicAuthRequest(url) && getToken()) {
			clearSession();
			if (!window.location.pathname.startsWith("/login")) {
				window.location.assign("/login");
			}
		}

		return Promise.reject(error);
	}
);

export default api;
