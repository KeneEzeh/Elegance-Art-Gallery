import axios from "../Service/axios";
import { Art } from "../components/dashboard/helper/Card";

export type SearchArtwork = Art & {
	auction?: {
		id: string;
		artworkId: string;
		startingPrice: number;
		currentPrice: number;
		status: string;
		startDate: string;
		endDate: string;
	} | null;
};

export type ArtworkSearchResult = {
	query: string;
	count: number;
	limit: number;
	offset: number;
	data: SearchArtwork[];
};

export const getArtwork = async (id: string, signal?: AbortSignal): Promise<Art> => {
	const response = await axios.get(`/art/getOne/${id}`, { signal });
	return response.data.data as Art;
};

export const searchArtworks = async (
	q: string,
	options?: { limit?: number; offset?: number; signal?: AbortSignal }
): Promise<ArtworkSearchResult> => {
	const response = await axios.get("/art/search", {
		params: {
			q,
			limit: options?.limit,
			offset: options?.offset ?? 0,
		},
		signal: options?.signal,
	});
	const payload = response.data as Partial<ArtworkSearchResult> & { error?: string };
	if (payload.error) {
		throw new Error(payload.error);
	}
	return {
		query: payload.query ?? q,
		count: payload.count ?? 0,
		limit: payload.limit ?? options?.limit ?? 24,
		offset: payload.offset ?? options?.offset ?? 0,
		data: payload.data ?? [],
	};
};
