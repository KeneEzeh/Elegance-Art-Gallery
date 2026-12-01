const AUTH_STORAGE_KEYS = [
	"token",
	"username",
	"userId",
	"address",
	"zipcode",
	"state",
	"role",
	"email",
	"profilePic",
	"user",
] as const;

export type UserRole = "User" | "Artist";

export type SessionUser = {
	id?: string;
	firstname?: string;
	address?: string;
	zipcode?: string | number;
	state?: string;
	email?: string;
	profilePic?: string;
};

type SessionPayload = {
	token: string;
	role: string;
	user: SessionUser;
};

const asStorageValue = (value: string | number | undefined | null): string => {
	if (value === undefined || value === null) {
		return "";
	}
	return String(value);
};

export const setSession = ({ token, role, user }: SessionPayload): void => {
	localStorage.setItem("token", token);
	localStorage.setItem("role", role);
	localStorage.setItem("username", asStorageValue(user.firstname));
	localStorage.setItem("userId", asStorageValue(user.id));
	localStorage.setItem("address", asStorageValue(user.address));
	localStorage.setItem("zipcode", asStorageValue(user.zipcode));
	localStorage.setItem("state", asStorageValue(user.state));
	localStorage.setItem("email", asStorageValue(user.email));
	localStorage.setItem("profilePic", asStorageValue(user.profilePic));
	localStorage.setItem("user", JSON.stringify(user ?? {}));
};

export const clearSession = (): void => {
	AUTH_STORAGE_KEYS.forEach((key) => localStorage.removeItem(key));
	localStorage.removeItem("carts");
};

export const getToken = (): string | null => localStorage.getItem("token");

export const getRole = (): string | null => localStorage.getItem("role");

export const getUserId = (): string | null => localStorage.getItem("userId");

export const getEmail = (): string | null => localStorage.getItem("email");

export const getSessionAddress = (): {
	address: string;
	state: string;
	zipcode: string;
} => ({
	address: localStorage.getItem("address") ?? "",
	state: localStorage.getItem("state") ?? "",
	zipcode: localStorage.getItem("zipcode") ?? "",
});

export const updateSessionAddress = (address: {
	address?: string | null;
	state?: string | null;
	zipcode?: string | number | null;
}): void => {
	if (address.address !== undefined) {
		localStorage.setItem("address", asStorageValue(address.address));
	}
	if (address.state !== undefined) {
		localStorage.setItem("state", asStorageValue(address.state));
	}
	if (address.zipcode !== undefined) {
		localStorage.setItem("zipcode", asStorageValue(address.zipcode));
	}
};

export const isArtist = (): boolean => getRole() === "Artist";

export const getJwtPayload = (token: string): { id?: string; exp?: number } | null => {
	const parts = token.split(".");
	if (parts.length < 2) {
		return null;
	}

	try {
		const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
		const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), "=");
		return JSON.parse(atob(padded));
	} catch {
		return null;
	}
};

export const isAuthenticated = (): boolean => {
	const token = getToken();
	if (!token?.trim()) {
		return false;
	}

	const payload = getJwtPayload(token);
	if (payload?.exp && payload.exp * 1000 <= Date.now()) {
		clearSession();
		return false;
	}

	return true;
};
