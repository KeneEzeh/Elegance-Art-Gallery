import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios, { isAxiosError } from "axios";
import { toast } from "react-toastify";
import styled from "styled-components";
import { searchArtworks, SearchArtwork } from "../../api/art";
import { addToCart } from "../../api/cart";
import { ArtCard, IAuction, LiveAuctionCard } from "./helper/Card";
import { ContentSection, FeaturedSection } from "./helper/styles";
import { isSoldOut } from "./utils/edition";
import loadingA from "../../assets/dashboard/loadingA.svg";
import { time } from "../../assets/dashboard";

const MIN_QUERY_LENGTH = 2;

const asAuctionCard = (art: SearchArtwork): IAuction | null => {
	if (!art.auction?.id) {
		return null;
	}
	const { auction, ...artwork } = art;
	return {
		id: auction.id,
		artworkId: auction.artworkId,
		startingPrice: auction.startingPrice,
		currentPrice: auction.currentPrice,
		status: auction.status,
		startDate: auction.startDate,
		endDate: auction.endDate,
		artwork,
	};
};

const SearchResults = () => {
	const [params] = useSearchParams();
	const navigate = useNavigate();
	const q = (params.get("q") ?? "").trim();
	const [results, setResults] = useState<SearchArtwork[]>([]);
	const [count, setCount] = useState(0);
	const [loading, setLoading] = useState(false);
	const [loadingMore, setLoadingMore] = useState(false);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		if (q.length < MIN_QUERY_LENGTH) {
			setResults([]);
			setCount(0);
			setError(null);
			setLoading(false);
			return;
		}

		const controller = new AbortController();
		setLoading(true);
		setError(null);

		searchArtworks(q, { offset: 0, signal: controller.signal })
			.then((response) => {
				setResults(response.data);
				setCount(response.count);
			})
			.catch((err) => {
				if (controller.signal.aborted || axios.isCancel(err) || (isAxiosError(err) && err.code === "ERR_CANCELED")) {
					return;
				}
				const message = isAxiosError(err) ? err.response?.data?.error ?? err.message : "Unable to search artworks";
				setError(message);
				setResults([]);
				setCount(0);
			})
			.finally(() => {
				if (!controller.signal.aborted) {
					setLoading(false);
				}
			});

		return () => controller.abort();
	}, [q]);

	const loadMore = async () => {
		setLoadingMore(true);
		try {
			const response = await searchArtworks(q, { offset: results.length });
			setResults((current) => {
				const seen = new Set(current.map((item) => item.id));
				return [...current, ...response.data.filter((item) => !seen.has(item.id))];
			});
			setCount(response.count);
		} catch (err) {
			if (isAxiosError(err) && err.response?.data?.error) {
				toast.error(err.response.data.error);
			} else {
				toast.error("Unable to load more results");
			}
		} finally {
			setLoadingMore(false);
		}
	};

	const getArtDetails = (art: SearchArtwork) => {
		if (art.artClass === "Auction" && art.auction?.id) {
			navigate(`/dashboard/bid/${art.auction.id}`);
			return;
		}
		navigate(`/dashboard/detail/${art.id}`);
	};

	const addToCartHandler = async (art: SearchArtwork) => {
		if (isSoldOut(art)) {
			toast.error("This edition is sold out");
			return;
		}
		try {
			await addToCart(art.id);
			toast.success("Art added to cart");
		} catch (err) {
			if (isAxiosError(err) && err.response?.data?.error) {
				toast.error(err.response.data.error);
				return;
			}
			toast.error("Unable to add art to cart");
		}
	};

	const sales = results.filter((art) => art.artClass !== "Auction");
	const auctionArts = results.filter((art) => art.artClass === "Auction");
	const auctions = auctionArts.map(asAuctionCard).filter((art): art is IAuction => art !== null);
	const auctionListings = auctionArts.filter((art) => !art.auction?.id);

	if (q.length < MIN_QUERY_LENGTH) {
		return (
			<ContentSection>
				<Title>Search</Title>
				<p>Type at least 2 characters in the search bar and press Enter.</p>
			</ContentSection>
		);
	}

	if (loading && results.length === 0) {
		return <img src={loadingA} alt="loading" style={{ margin: "20px auto", display: "block" }} />;
	}

	if (error) {
		return (
			<ContentSection>
				<Title>Search results for “{q}”</Title>
				<p>{error}</p>
			</ContentSection>
		);
	}

	return (
		<>
			<ContentSection>
				<Title>
					Search results for “{q}”
					<Count>
						{count} {count === 1 ? "match" : "matches"}
					</Count>
				</Title>
				{results.length === 0 && <p>No matches. Try a title, artist name, or category.</p>}

				{sales.length + auctionListings.length > 0 && (
					<>
						<Subtitle>On sale</Subtitle>
						<FeaturedSection>
							{[...sales, ...auctionListings].map((art) => (
								<ArtCard
									key={art.id}
									data={art}
									showCart={true}
									viewDetail={() => getArtDetails(art)}
									addToCart={() => addToCartHandler(art)}
								/>
							))}
						</FeaturedSection>
					</>
				)}
			</ContentSection>

			{auctions.length > 0 && (
				<ContentSection>
					<Subtitle>Auctions</Subtitle>
					<FeaturedSection>
						{auctions.map((auction) => (
							<LiveAuctionCard
								key={auction.id}
								data={auction}
								whichBid="Last Bid"
								textColor="red"
								icon={time}
								onClick={() => navigate(`/dashboard/bid/${auction.id}`)}
							/>
						))}
					</FeaturedSection>
				</ContentSection>
			)}

			{results.length > 0 && results.length < count && (
				<LoadMore type="button" onClick={() => void loadMore()} disabled={loadingMore}>
					{loadingMore ? "Loading…" : "Load more"}
				</LoadMore>
			)}
		</>
	);
};

export default SearchResults;

const Title = styled.h3`
	padding-bottom: 12px;
	font-weight: bolder;
	display: flex;
	flex-wrap: wrap;
	align-items: baseline;
	gap: 10px;
`;

const Subtitle = styled.h4`
	padding: 12px 0;
	font-weight: bolder;
`;

const Count = styled.span`
	font-size: 14px;
	font-weight: 500;
	color: #667085;
`;

const LoadMore = styled.button`
	display: block;
	margin: 20px auto 40px;
	padding: 10px 24px;
	border: none;
	border-radius: 16px;
	background-color: #0000cd;
	color: #fff;
	cursor: pointer;

	&:disabled {
		opacity: 0.7;
		cursor: default;
	}
`;
