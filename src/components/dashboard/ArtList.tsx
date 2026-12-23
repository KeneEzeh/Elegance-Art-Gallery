import { useEffect, useState } from "react";
import { Art, AuctionCard, IAuction } from "./helper/Card";
import { useParams } from "react-router-dom";
import {
	ArtworkGrid,
	GalleryPage,
	GallerySection,
	GallerySectionTitle,
	LoadingArtworkFrame,
	PageIntro,
	PageLead,
	PageTitle,
	SectionEmptyHint,
	StatusHint,
	VisuallyHidden,
} from "./helper/styles";
import { useProductContext } from "../../Service/contextApi/ProductProvider";
import { toast } from "react-toastify";
import { addToCart } from "../../api/cart";
import { isSoldOut } from "./utils/edition";
import { isAxiosError } from "axios";
import CollectionWork from "./helper/CollectionWork";

const ArtList = () => {
	const {
		products,
		allAuctions,
		fetchArtworks,
		fetchAllAuctions,
		catalogLoading,
		catalogError,
		auctionCatalogLoading,
		auctionCatalogError,
	} = useProductContext();
	const { name } = useParams();
	const [catalogAttempted, setCatalogAttempted] = useState(false);
	const [auctionAttempted, setAuctionAttempted] = useState(false);

	useEffect(() => {
		let cancelled = false;

		void fetchArtworks().finally(() => {
			if (!cancelled) {
				setCatalogAttempted(true);
			}
		});
		void fetchAllAuctions().finally(() => {
			if (!cancelled) {
				setAuctionAttempted(true);
			}
		});

		return () => {
			cancelled = true;
		};
	}, [fetchArtworks, fetchAllAuctions]);

	const allproducts = products.filter((p) => p.category === name);
	const auctionBycategory = allAuctions.filter((p) => p.artwork?.category === name);
	const artworkOnSale = allproducts.filter((p: Art) => p.artClass === "Sale");

	const catalogPending =
		!name || (!catalogAttempted && products.length === 0) || (catalogLoading && products.length === 0);
	const auctionPending =
		!name ||
		(!auctionAttempted && allAuctions.length === 0) ||
		(auctionCatalogLoading && allAuctions.length === 0);

	const addToCartHandler = async (art: Art) => {
		if (isSoldOut(art)) {
			toast.error("This edition is sold out");
			return;
		}
		try {
			await addToCart(art.id);
			toast.success("Art added to cart");
		} catch (error) {
			if (isAxiosError(error) && error.response?.data?.error) {
				toast.error(error.response.data.error);
				return;
			}
			toast.error("Unable to add art to cart");
		}
	};

	const categoryLabel = name?.trim() ?? "Category";

	const renderSaleSection = () => {
		if (catalogPending) {
			return (
				<div aria-busy="true" aria-live="polite">
					<VisuallyHidden>Loading artworks.</VisuallyHidden>
					<ArtworkGrid>
						<LoadingArtworkFrame aria-hidden="true" />
						<LoadingArtworkFrame aria-hidden="true" />
					</ArtworkGrid>
				</div>
			);
		}

		if (catalogError && artworkOnSale.length === 0) {
			return <StatusHint role="status">Unable to load artworks.</StatusHint>;
		}

		if (artworkOnSale.length === 0) {
			return <SectionEmptyHint>No works on sale in this category.</SectionEmptyHint>;
		}

		return (
			<ArtworkGrid>
				{artworkOnSale.map((art: Art) => (
					<CollectionWork key={art.id} data={art} addToCart={() => addToCartHandler(art)} />
				))}
			</ArtworkGrid>
		);
	};

	const renderAuctionSection = () => {
		if (auctionPending) {
			return (
				<div aria-busy="true" aria-live="polite">
					<VisuallyHidden>Loading auctions.</VisuallyHidden>
					<ArtworkGrid>
						<LoadingArtworkFrame aria-hidden="true" />
					</ArtworkGrid>
				</div>
			);
		}

		if (auctionCatalogError && auctionBycategory.length === 0) {
			return <StatusHint role="status">Unable to load auctions.</StatusHint>;
		}

		if (auctionBycategory.length === 0) {
			return <SectionEmptyHint>No auctions in this category.</SectionEmptyHint>;
		}

		return (
			<ArtworkGrid>
				{auctionBycategory.map((art: IAuction) => (
					<AuctionCard key={art.id} data={art} />
				))}
			</ArtworkGrid>
		);
	};

	return (
		<GalleryPage>
			<PageIntro>
				<PageTitle>{categoryLabel}</PageTitle>
				<PageLead>Sale works and auctions in this category.</PageLead>
			</PageIntro>

			<GallerySection aria-labelledby="category-on-view-heading">
				<GallerySectionTitle id="category-on-view-heading">On view</GallerySectionTitle>
				{renderSaleSection()}
			</GallerySection>

			<GallerySection aria-labelledby="category-auctions-heading">
				<GallerySectionTitle id="category-auctions-heading">Auctions</GallerySectionTitle>
				{renderAuctionSection()}
			</GallerySection>
		</GalleryPage>
	);
};

export default ArtList;
