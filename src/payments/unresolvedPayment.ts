const STORAGE_KEY_PREFIX = "eag.unresolvedPayment.v1:";

export type UnresolvedPayment = {
	version: 1;
	userId: string;
	artworkId: string;
	reference: string;
};

export type UnresolvedPaymentRead =
	| { status: "found"; record: UnresolvedPayment }
	| { status: "empty" }
	| { status: "unavailable" };

export type PersistUnresolvedResult =
	| { status: "saved"; record: UnresolvedPayment }
	| { status: "exists"; record: UnresolvedPayment }
	| { status: "conflict"; record: UnresolvedPayment }
	| { status: "unavailable" };

type LockManagerLike = {
	request: <T>(name: string, callback: () => T | Promise<T>) => Promise<T>;
};

const verifyingReferences = new Set<string>();

const storageKeyForUser = (userId: string): string => `${STORAGE_KEY_PREFIX}${userId}`;

const recordsMatch = (left: UnresolvedPayment, right: UnresolvedPayment): boolean => {
	return left.userId === right.userId && left.artworkId === right.artworkId && left.reference === right.reference;
};

const getLockManager = (): LockManagerLike | undefined => {
	if (typeof navigator === "undefined") {
		return undefined;
	}
	const locks = (navigator as Navigator & { locks?: LockManagerLike }).locks;
	if (locks && typeof locks.request === "function") {
		return locks;
	}
	return undefined;
};

export const parseUnresolvedPayment = (
	data: unknown,
	expectedUserId: string
): UnresolvedPayment | null => {
	const expected = expectedUserId.trim();
	if (!expected) {
		return null;
	}
	if (!data || typeof data !== "object") {
		return null;
	}

	const body = data as Record<string, unknown>;
	if (body.version !== 1) {
		return null;
	}
	if (typeof body.userId !== "string" || !body.userId.trim()) {
		return null;
	}
	if (body.userId.trim() !== expected) {
		return null;
	}
	if (typeof body.artworkId !== "string" || !body.artworkId.trim()) {
		return null;
	}
	if (typeof body.reference !== "string" || !body.reference.trim()) {
		return null;
	}

	return {
		version: 1,
		userId: body.userId.trim(),
		artworkId: body.artworkId.trim(),
		reference: body.reference.trim(),
	};
};

const removeUserRecord = (userId: string) => {
	try {
		localStorage.removeItem(storageKeyForUser(userId));
	} catch {
		return;
	}
};

const readRawRecord = (userId: string): UnresolvedPaymentRead => {
	try {
		const raw = localStorage.getItem(storageKeyForUser(userId));
		if (!raw) {
			return { status: "empty" };
		}
		try {
			const parsed = parseUnresolvedPayment(JSON.parse(raw), userId);
			if (!parsed) {
				removeUserRecord(userId);
				return { status: "empty" };
			}
			return { status: "found", record: parsed };
		} catch {
			removeUserRecord(userId);
			return { status: "empty" };
		}
	} catch {
		return { status: "unavailable" };
	}
};

export const readUnresolvedPayment = (userId: string | null | undefined): UnresolvedPaymentRead => {
	const id = userId?.trim() ?? "";
	if (!id) {
		return { status: "empty" };
	}
	return readRawRecord(id);
};

const persistUnresolvedPaymentSync = (record: UnresolvedPayment): PersistUnresolvedResult => {
	const parsed = parseUnresolvedPayment(record, record.userId);
	if (!parsed) {
		return { status: "unavailable" };
	}

	const existing = readRawRecord(parsed.userId);
	if (existing.status === "unavailable") {
		return { status: "unavailable" };
	}
	if (existing.status === "found") {
		if (recordsMatch(existing.record, parsed)) {
			return { status: "exists", record: existing.record };
		}
		return { status: "conflict", record: existing.record };
	}

	try {
		localStorage.setItem(storageKeyForUser(parsed.userId), JSON.stringify(parsed));
	} catch {
		return { status: "unavailable" };
	}

	const confirmed = readRawRecord(parsed.userId);
	if (confirmed.status === "unavailable") {
		return { status: "unavailable" };
	}
	if (confirmed.status === "found" && recordsMatch(confirmed.record, parsed)) {
		return { status: "saved", record: confirmed.record };
	}
	if (confirmed.status === "found") {
		return { status: "conflict", record: confirmed.record };
	}
	return { status: "unavailable" };
};

export const persistUnresolvedPayment = async (
	record: UnresolvedPayment
): Promise<PersistUnresolvedResult> => {
	const parsed = parseUnresolvedPayment(record, record.userId);
	if (!parsed) {
		return { status: "unavailable" };
	}

	const run = () => persistUnresolvedPaymentSync(parsed);
	const locks = getLockManager();
	if (!locks) {
		return run();
	}

	try {
		return await locks.request(storageKeyForUser(parsed.userId), run);
	} catch {
		return run();
	}
};

export const clearUnresolvedPayment = (record: {
	userId: string;
	artworkId: string;
	reference: string;
}): void => {
	const existing = readUnresolvedPayment(record.userId);
	if (existing.status !== "found") {
		return;
	}
	if (
		existing.record.userId !== record.userId.trim() ||
		existing.record.artworkId !== record.artworkId.trim() ||
		existing.record.reference !== record.reference.trim()
	) {
		return;
	}
	removeUserRecord(existing.record.userId);
};

export const beginPaymentVerification = (reference: string): boolean => {
	const ref = reference.trim();
	if (!ref || verifyingReferences.has(ref)) {
		return false;
	}
	verifyingReferences.add(ref);
	return true;
};

export const endPaymentVerification = (reference: string): void => {
	verifyingReferences.delete(reference.trim());
};

export const isPaymentVerificationInFlight = (reference: string): boolean => {
	return verifyingReferences.has(reference.trim());
};
