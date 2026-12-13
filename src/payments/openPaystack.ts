const PAYSTACK_INLINE_SRC = "https://js.paystack.co/v1/inline.js";
const PAYSTACK_SCRIPT_TIMEOUT_MS = 10_000;

type PaystackPopHandle = {
	openIframe: () => void;
};

type PaystackPopApi = {
	setup: (args: Record<string, unknown>) => PaystackPopHandle | undefined;
};

type HtmlScriptWithReadyState = HTMLScriptElement & { readyState?: string };

export type PaystackSuccessResponse = {
	reference?: string;
};

export type PaystackCheckoutArgs = {
	publicKey: string;
	email: string;
	amount: number;
	reference: string;
	currency: "NGN";
	onSuccess: (response?: PaystackSuccessResponse) => void;
	onClose: () => void;
};

const getPaystackPop = (): PaystackPopApi | undefined => {
	return (window as Window & { PaystackPop?: PaystackPopApi }).PaystackPop;
};

const findPaystackScript = (): HTMLScriptElement | null => {
	return document.querySelector<HTMLScriptElement>(`script[src="${PAYSTACK_INLINE_SRC}"]`);
};

const scriptLoadAlreadyFinished = (script: HTMLScriptElement): boolean => {
	const readyState = (script as HtmlScriptWithReadyState).readyState;
	if (readyState === "complete" || readyState === "loaded") {
		return true;
	}

	if (typeof performance === "undefined" || typeof performance.getEntriesByName !== "function") {
		return false;
	}

	return performance.getEntriesByName(PAYSTACK_INLINE_SRC).length > 0;
};

const removePaystackScript = (script: HTMLScriptElement | null) => {
	if (script?.parentNode) {
		script.parentNode.removeChild(script);
	}
};

let inFlightLoad: Promise<void> | null = null;

const loadPaystackScriptOnce = (): Promise<void> => {
	if (getPaystackPop()) {
		return Promise.resolve();
	}

	return new Promise<void>((resolve, reject) => {
		let settled = false;
		let timer: ReturnType<typeof setTimeout> | undefined;
		let script = findPaystackScript();
		const createdScript = !script;

		const onLoad = () => finishSuccess();
		const onError = () => finishFailure();

		const cleanup = () => {
			if (timer !== undefined) {
				clearTimeout(timer);
				timer = undefined;
			}
			script?.removeEventListener("load", onLoad);
			script?.removeEventListener("error", onError);
		};

		const settle = (complete: () => void) => {
			if (settled) {
				return;
			}
			settled = true;
			cleanup();
			complete();
		};

		const finishSuccess = () => {
			if (getPaystackPop()) {
				settle(() => resolve());
				return;
			}
			finishFailure();
		};

		const finishFailure = () => {
			if (!getPaystackPop()) {
				removePaystackScript(script);
			}
			settle(() => reject(new Error("Unable to load Paystack")));
		};

		if (script && scriptLoadAlreadyFinished(script)) {
			finishFailure();
			return;
		}

		if (!script) {
			script = document.createElement("script");
			script.src = PAYSTACK_INLINE_SRC;
			script.async = true;
		}

		timer = setTimeout(finishFailure, PAYSTACK_SCRIPT_TIMEOUT_MS);
		script.addEventListener("load", onLoad);
		script.addEventListener("error", onError);

		if (getPaystackPop()) {
			finishSuccess();
			return;
		}

		if (createdScript) {
			document.body.appendChild(script);
		}
	});
};

export const loadPaystackScript = (): Promise<void> => {
	if (getPaystackPop()) {
		return Promise.resolve();
	}

	if (!inFlightLoad) {
		inFlightLoad = loadPaystackScriptOnce().finally(() => {
			inFlightLoad = null;
		});
	}

	return inFlightLoad;
};

export const openPaystackCheckout = (args: PaystackCheckoutArgs): void => {
	const pop = getPaystackPop();
	if (!pop) {
		throw new Error("Paystack is not loaded");
	}

	const handler = pop.setup({
		key: args.publicKey,
		email: args.email,
		amount: args.amount,
		ref: args.reference,
		currency: args.currency,
		callback: args.onSuccess,
		onClose: args.onClose,
	});

	if (!handler || typeof handler.openIframe !== "function") {
		throw new Error("Paystack could not open");
	}

	handler.openIframe();
};
