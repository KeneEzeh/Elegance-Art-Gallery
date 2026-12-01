/// <reference types="vite/client" />

interface ImportMetaEnv {
	readonly API_URL?: string;
	readonly PAYSTACK_PUBLIC_KEY?: string;
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}
