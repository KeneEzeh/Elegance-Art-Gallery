import React, { createContext, useState, useContext, useCallback, ReactNode, Dispatch, SetStateAction } from "react";
import { isAxiosError } from "axios";
import axios from "../axios";
import { Artist } from "../../components/dashboard/helper/Card";

interface IProduct {
	id: string;
	artName: string;
	description: string;
	artistID: string;
	soldOut: boolean;
	editionSize?: number;
	remaining?: number;
	artClass: string;
	imageUrl: string;
	category: string;
	price: number;
	artist: Artist;
	createdAt: string;
	bid: Bids[];
}
export type Bids = {
	id: string;
	artworkID: string;
	bidderID: string;
	bidTime: string;
	price: number;
	createdAt: string;
};

export interface IAuction {
	id: string;
	artworkId: string;
	startingPrice: number;
	currentPrice: number;
	status: string;
	startDate: string;
	endDate: string;
	artwork: IProduct;
}

interface ProductContextProps {
	products: IProduct[];
	liveArtwork: IAuction[];
	allAuctions: IAuction[];
	endedArtwork: IAuction[];
	artworksByArtist: IProduct[];
	artsOnSale: IProduct[];
	artsOnAuction: IProduct[];
	bidPrice: number;
	setBidPrice: (bidPrice: number) => void;
	loading: boolean;
	catalogLoading: boolean;
	catalogError: boolean;
	auctionCatalogLoading: boolean;
	auctionCatalogError: boolean;
	fetchAllArtworksByArtist: () => Promise<void>;
	artists: { [key: string]: string | number }[];
	upcomingArtwork: IAuction[];
	fetchArtworks: () => Promise<void>;
	fetchArtists: () => Promise<void>;
	fetchLiveArtworks: () => Promise<void>;
	fetchUpcomingArtworks: () => Promise<void>;
	fetchEndedArtworks: () => Promise<void>;
	fetchAllAuctions: () => Promise<void>;
	fetchArtsOnAuction: () => Promise<void>;
	fetchArtsOnSale: () => Promise<void>;
	artBids: boolean;
	setArtBids: Dispatch<SetStateAction<boolean>>;
	bid: IAuction;
	setBid: Dispatch<SetStateAction<IAuction>>;
	loadAuction: boolean;
}

const ProductContext = createContext<ProductContextProps | undefined>(undefined);

export const useProductContext = () => {
	const context = useContext(ProductContext);
	if (!context) {
		throw new Error("useProductContext must be used within a ProductProvider");
	}
	return context;
};

interface ProductProviderProps {
	children: ReactNode;
}

const asList = <T,>(data: T[] | undefined | null): T[] => (Array.isArray(data) ? data : []);

const isEmptyResult = (error: unknown) => isAxiosError(error) && error.response?.status === 404;

const ProductProvider: React.FC<ProductProviderProps> = ({ children }) => {
	const [products, setProducts] = useState<IProduct[]>([]);
	const [liveArtwork, setLiveArtwork] = useState<IAuction[]>([]);
	const [upcomingArtwork, setUpcomingArtwork] = useState<IAuction[]>([]);
	const [endedArtwork, setEndedArtwork] = useState<IAuction[]>([]);
	const [allAuctions, setAllAuctions] = useState<IAuction[]>([]);
	const [artworksByArtist, setArtworksByArtist] = useState<IProduct[]>([]);
	const [artists, setArtists] = useState<{ [key: string]: string | number }[]>([]);
	const [loading, setLoading] = useState<boolean>(false);
	const [catalogLoading, setCatalogLoading] = useState<boolean>(false);
	const [catalogError, setCatalogError] = useState<boolean>(false);
	const [auctionCatalogLoading, setAuctionCatalogLoading] = useState<boolean>(false);
	const [auctionCatalogError, setAuctionCatalogError] = useState<boolean>(false);
	const [loadAuction, setloadAuction] = useState<boolean>(false);
	const [artsOnSale, setArtsOnSale] = useState<IProduct[]>([]);
	const [artsOnAuction, setArtsOnAuction] = useState<IProduct[]>([]);
	const [bidPrice, setBidPrice] = useState(1000);
	const [artBids, setArtBids] = useState(false);
	const [bid, setBid] = useState({} as IAuction);

	const fetchAllArtworksByArtist = useCallback(async () => {
		setLoading(true);
		try {
			const response = await axios.get("/art/artist-artworks");
			setArtworksByArtist(asList(response.data.data));
		} catch (error) {
			console.error("Error fetching artworks by artist:", error);
		} finally {
			setLoading(false);
		}
	}, []);

	const fetchArtworks = useCallback(async () => {
		setCatalogLoading(true);
		setCatalogError(false);
		try {
			const response = await axios.get("/art/getAll");
			setProducts(asList(response.data.data));
			setCatalogError(false);
		} catch (error) {
			console.error("Error fetching products:", error);
			setCatalogError(true);
		} finally {
			setCatalogLoading(false);
		}
	}, []);

	const fetchArtists = useCallback(async () => {
		try {
			const response = await axios.get("/artist/get-artists");
			setArtists(asList(response.data.artists));
		} catch (error) {
			console.error("Error fetching Artist:", error);
			throw error;
		}
	}, []);

	const fetchArtsOnSale = useCallback(async () => {
		try {
			const response = await axios.get("/art/sales");
			setArtsOnSale(asList(response.data.data));
		} catch (error) {
			console.error("Error fetching products:", error);
		}
	}, []);

	const fetchArtsOnAuction = useCallback(async () => {
		try {
			const response = await axios.get("/art/auction");
			setArtsOnAuction(asList(response.data.data));
		} catch (error) {
			console.error("Error fetching products:", error);
		}
	}, []);

	const fetchAllAuctions = useCallback(async () => {
		setAuctionCatalogLoading(true);
		setAuctionCatalogError(false);
		try {
			const response = await axios.get("/auction/get-auctions");
			setAllAuctions(asList(response.data.data));
			setAuctionCatalogError(false);
		} catch (error) {
			console.error("Error fetching Live Auctions:", error);
			setAuctionCatalogError(true);
		} finally {
			setAuctionCatalogLoading(false);
		}
	}, []);

	const fetchLiveArtworks = useCallback(async () => {
		setloadAuction(true);
		try {
			const response = await axios.get("/artwork/live-auctions");
			setLiveArtwork(asList(response.data.data));
		} catch (error) {
			if (isEmptyResult(error)) {
				setLiveArtwork([]);
			} else {
				console.error("Error fetching Live Auctions:", error);
			}
		} finally {
			setloadAuction(false);
		}
	}, []);

	const fetchUpcomingArtworks = useCallback(async () => {
		try {
			const response = await axios.get("/artwork/upcoming-auctions");
			setUpcomingArtwork(asList(response.data.data));
		} catch (error) {
			if (isEmptyResult(error)) {
				setUpcomingArtwork([]);
			} else {
				console.error("Error fetching Upcoming Auctions:", error);
			}
		}
	}, []);

	const fetchEndedArtworks = useCallback(async () => {
		try {
			const response = await axios.get("/artwork/ended-auctions");
			setEndedArtwork(asList(response.data.data));
		} catch (error) {
			if (isEmptyResult(error)) {
				setEndedArtwork([]);
			} else {
				console.error("Error fetching Ended Auctions:", error);
			}
		}
	}, []);

	return (
		<ProductContext.Provider
			value={{
				products,
				liveArtwork,
				allAuctions,
				artworksByArtist,
				bidPrice,
				setBidPrice,
				loading,
				catalogLoading,
				catalogError,
				auctionCatalogLoading,
				auctionCatalogError,
				fetchAllArtworksByArtist,
				artists,
				upcomingArtwork,
				fetchArtworks,
				fetchArtists,
				fetchLiveArtworks,
				fetchUpcomingArtworks,
				fetchEndedArtworks,
				fetchAllAuctions,
				endedArtwork,
				loadAuction,
				artsOnSale,
				artsOnAuction,
				fetchArtsOnAuction,
				fetchArtsOnSale,
				artBids,
				setArtBids,
				bid,
				setBid,
			}}>
			{children}
		</ProductContext.Provider>
	);
};

export { ProductContext, ProductProvider };
