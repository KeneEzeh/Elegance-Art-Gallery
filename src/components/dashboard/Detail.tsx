import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import styled from "styled-components";
import { isAxiosError } from "axios";
import { toast } from "react-toastify";
import { TbCurrencyNaira } from "react-icons/tb";
import { getArtwork } from "../../api/art";
import { addToCart } from "../../api/cart";
import { Art } from "./helper/Card";
import { editionLabel, isSoldOut } from "./utils/edition";
import { numberWithCommas } from "./utils";
import Button from "../ui/Button";
import { GalleryPage, PageTitle, StatusHint } from "./helper/styles";
import { color, font, mq, radius, space } from "../../styles/tokens";

type PageStatus = "loading" | "ready" | "missing" | "error";

const usableSrc = (src?: string | null): string => {
	if (typeof src !== "string") {
		return "";
	}
	const trimmed = src.trim();
	if (!trimmed || trimmed === "null" || trimmed === "undefined") {
		return "";
	}
	return trimmed;
};

const artistDisplayName = (artist?: Art["artist"] | null): string => {
	if (!artist) {
		return "";
	}
	return [artist.firstname, artist.surname]
		.filter((part): part is string => typeof part === "string" && part.trim().length > 0)
		.map((part) => part.trim())
		.join(" ");
};

const hasArtworkRecord = (artwork: unknown): artwork is Art => {
	if (!artwork || typeof artwork !== "object") {
		return false;
	}
	const id = (artwork as Art).id;
	return typeof id === "string" && id.trim().length > 0;
};

const Detail = () => {
	const { productId } = useParams();
	const [product, setProduct] = useState<Art | null>(null);
	const [status, setStatus] = useState<PageStatus>("loading");

	useEffect(() => {
		if (!productId) {
			setProduct(null);
			setStatus("missing");
			return;
		}

		const controller = new AbortController();
		let active = true;
		let settled = false;
		setStatus("loading");
		setProduct(null);

		const finish = (nextStatus: PageStatus, nextProduct: Art | null) => {
			if (!active || settled) {
				return;
			}
			settled = true;
			setProduct(nextProduct);
			setStatus(nextStatus);
		};

		const timeoutId = window.setTimeout(() => {
			controller.abort();
			finish("error", null);
		}, 12000);

		getArtwork(productId, controller.signal)
			.then((artwork) => {
				if (!hasArtworkRecord(artwork)) {
					finish("missing", null);
					return;
				}
				finish("ready", artwork);
			})
			.catch((error) => {
				if (controller.signal.aborted || (isAxiosError(error) && error.code === "ERR_CANCELED")) {
					return;
				}
				if (isAxiosError(error) && error.response?.status === 404) {
					finish("missing", null);
					return;
				}
				finish("error", null);
			})
			.finally(() => {
				window.clearTimeout(timeoutId);
			});

		return () => {
			active = false;
			window.clearTimeout(timeoutId);
			controller.abort();
		};
	}, [productId]);

	const category = product?.category?.trim() ?? "";
	const backTo = category ? `/dashboard/artList/${category}` : "/dashboard";
	const backLabel = category ? `Back to ${category}` : "Back to the gallery";

	const addToCartHandler = async (art: Art) => {
		if (art.artClass !== "Sale" || isSoldOut(art)) {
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

	return (
		<GalleryPage>
			<BackLink to={backTo}>{backLabel}</BackLink>
			{status === "loading" ? (
				<Layout aria-busy="true">
					<Stage>
						<Placeholder aria-hidden="true" />
					</Stage>
					<Copy>
						<StatusHint role="status">Loading artwork.</StatusHint>
					</Copy>
				</Layout>
			) : null}
			{status === "error" ? (
				<StatusHint role="status">Unable to load artwork.</StatusHint>
			) : null}
			{status === "missing" ? (
				<StatusHint role="status">Artwork not found.</StatusHint>
			) : null}
			{status === "ready" && product ? <ArtworkDetail product={product} onAddToCart={addToCartHandler} /> : null}
		</GalleryPage>
	);
};

type DetailViewProps = {
	product: Art;
	onAddToCart: (art: Art) => void;
};

const ArtworkDetail = ({ product, onAddToCart }: DetailViewProps) => {
	const { artName, artist, description, imageUrl, category, price, artClass } = product;
	const title = artName?.trim() || "Artwork";
	const name = artistDisplayName(artist);
	const src = usableSrc(imageUrl);
	const categoryLabel = category?.trim() ?? "";
	const descriptionText = description?.trim() ?? "";
	const saleWork = artClass === "Sale";
	const soldOut = saleWork && isSoldOut(product);
	const showCart = saleWork && !soldOut;
	const showPrice = saleWork && typeof price === "number" && Number.isFinite(price);

	return (
		<Layout>
			<Stage>
				{src ? <ArtworkImage src={src} alt="" /> : <Placeholder aria-hidden="true" />}
			</Stage>
			<Copy>
				<PageTitle>{title}</PageTitle>
				{name ? <ArtistName>{name}</ArtistName> : null}
				{categoryLabel ? <MetaLine>{categoryLabel}</MetaLine> : null}
				{showPrice ? (
					<PriceRow>
						<PriceLabel>Price</PriceLabel>
						<PriceValue>
							<TbCurrencyNaira aria-hidden="true" />
							{numberWithCommas(price)}
						</PriceValue>
					</PriceRow>
				) : null}
				<MetaLine>{editionLabel(product)}</MetaLine>
				{descriptionText ? <Description>{descriptionText}</Description> : null}
				{showCart ? (
					<Button variant="ghost" onClick={() => onAddToCart(product)} aria-label={`Add ${title} to cart`}>
						Add to Cart
					</Button>
				) : null}
				{soldOut ? <SoldNote>Sold</SoldNote> : null}
			</Copy>
		</Layout>
	);
};

export default Detail;

const BackLink = styled(Link)`
	display: inline-flex;
	align-items: center;
	margin: 0 0 ${space.xl};
	font-family: ${font.body};
	font-size: ${font.size.sm};
	font-weight: ${font.weight.medium};
	color: ${color.charcoal};
	text-decoration: none;
	letter-spacing: 0.02em;

	&:hover {
		color: ${color.gold};
	}

	&:focus,
	&:focus-visible {
		outline: 2px solid ${color.gold};
		outline-offset: 3px;
	}
`;

const Layout = styled.div`
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	gap: ${space.xl};
	min-width: 0;
	align-items: start;

	${mq.desktop} {
		grid-template-columns: minmax(0, 1.35fr) minmax(16rem, 0.85fr);
		gap: ${space.xxl};
	}
`;

const Stage = styled.div`
	display: flex;
	align-items: center;
	justify-content: center;
	min-width: 0;
	width: 100%;
	min-height: 280px;
	height: min(70vw, 420px);
	background: ${color.mat};
	border: 1px solid ${color.border};
	border-radius: ${radius.sm};
	overflow: hidden;

	${mq.desktop} {
		height: min(70vh, 640px);
		min-height: 420px;
	}
`;

const ArtworkImage = styled.img`
	max-width: 100%;
	max-height: 100%;
	width: auto;
	height: auto;
	object-fit: contain;
`;

const Placeholder = styled.div`
	width: 40%;
	height: 40%;
	border: 1px solid ${color.border};
	background: ${color.ivory};
`;

const Copy = styled.div`
	display: flex;
	flex-direction: column;
	align-items: flex-start;
	gap: ${space.md};
	min-width: 0;
	width: 100%;
`;

const ArtistName = styled.p`
	margin: 0;
	font-family: ${font.body};
	font-size: ${font.size.md};
	font-weight: ${font.weight.regular};
	color: ${color.muted};
	line-height: ${font.line.body};
`;

const MetaLine = styled.p`
	margin: 0;
	font-family: ${font.body};
	font-size: ${font.size.sm};
	color: ${color.muted};
	letter-spacing: 0.04em;
	line-height: ${font.line.body};
`;

const PriceRow = styled.div`
	display: flex;
	align-items: baseline;
	gap: ${space.sm};
	flex-wrap: wrap;
`;

const PriceLabel = styled.span`
	font-family: ${font.body};
	font-size: ${font.size.xs};
	color: ${color.muted};
	letter-spacing: 0.06em;
	text-transform: uppercase;
`;

const PriceValue = styled.span`
	display: inline-flex;
	align-items: center;
	gap: 2px;
	font-family: ${font.body};
	font-size: ${font.size.lg};
	font-weight: ${font.weight.medium};
	color: ${color.charcoal};
`;

const Description = styled.p`
	margin: ${space.sm} 0 0;
	max-width: 36rem;
	font-family: ${font.body};
	font-size: ${font.size.md};
	line-height: ${font.line.body};
	color: ${color.mutedInk};
`;

const SoldNote = styled.p`
	margin: 0;
	font-family: ${font.body};
	font-size: ${font.size.xs};
	letter-spacing: 0.08em;
	text-transform: uppercase;
	color: ${color.gold};
`;
