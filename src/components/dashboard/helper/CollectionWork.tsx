import { Link } from "react-router-dom";
import styled from "styled-components";
import { TbCurrencyNaira } from "react-icons/tb";
import Button from "../../ui/Button";
import { color, font, mq, radius, space } from "../../../styles/tokens";
import { numberWithCommas } from "../utils";
import { editionLabel, isSoldOut } from "../utils/edition";
import { Art } from "./Card";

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

type Props = {
	data: Art;
	addToCart?: () => void;
};

const CollectionWork = ({ data, addToCart }: Props) => {
	const { id, artName, price, imageUrl, artist, category } = data;
	const soldOut = isSoldOut(data);
	const name = artistDisplayName(artist);
	const src = usableSrc(imageUrl);
	const title = artName?.trim() ?? "";
	const workName = title || "Artwork";

	return (
		<Article>
			<WorkLink to={`/dashboard/detail/${id}`} aria-label={`View ${workName}`}>
				<Frame>
					{src ? <Image src={src} alt="" /> : <Placeholder aria-hidden="true" />}
				</Frame>
				<Meta>
					<Title>{workName}</Title>
					{name ? <Muted>{name}</Muted> : null}
					{category?.trim() ? <Subtle>{category}</Subtle> : null}
					<PriceRow>
						<PriceLabel>Price</PriceLabel>
						<PriceValue>
							<TbCurrencyNaira aria-hidden="true" />
							{numberWithCommas(price)}
						</PriceValue>
					</PriceRow>
					<Subtle>{editionLabel(data)}</Subtle>
				</Meta>
			</WorkLink>
			{!soldOut && addToCart ? (
				<Button variant="ghost" size="sm" onClick={addToCart} aria-label={`Add ${workName} to cart`}>
					Add to Cart
				</Button>
			) : null}
			{soldOut ? <SoldNote>Sold</SoldNote> : null}
		</Article>
	);
};

export default CollectionWork;

const Article = styled.article`
	display: flex;
	flex-direction: column;
	align-items: flex-start;
	gap: ${space.md};
	min-width: 0;
`;

const WorkLink = styled(Link)`
	display: flex;
	flex-direction: column;
	gap: ${space.md};
	min-width: 0;
	width: 100%;
	text-decoration: none;
	color: inherit;

	&:focus,
	&:focus-visible {
		outline: 2px solid ${color.gold};
		outline-offset: 3px;
		box-shadow: 0 0 0 3px ${color.gold};
	}
`;

const Frame = styled.div`
	background: ${color.mat};
	border: 1px solid ${color.border};
	border-radius: ${radius.sm};
	min-height: 220px;
	height: 280px;
	display: flex;
	align-items: center;
	justify-content: center;
	overflow: hidden;

	${mq.tablet} {
		height: 300px;
	}
`;

const Image = styled.img`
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

const Meta = styled.div`
	display: flex;
	flex-direction: column;
	gap: ${space.sm};
	min-width: 0;
`;

const Title = styled.span`
	font-family: ${font.display};
	font-size: ${font.size.lg};
	font-weight: ${font.weight.medium};
	color: ${color.charcoal};
	line-height: ${font.line.tight};

	${mq.tablet} {
		font-size: ${font.size.xl};
	}
`;

const Muted = styled.span`
	font-family: ${font.body};
	font-size: ${font.size.sm};
	font-weight: ${font.weight.regular};
	color: ${color.muted};
	line-height: ${font.line.body};
`;

const Subtle = styled.span`
	font-family: ${font.body};
	font-size: ${font.size.xs};
	color: ${color.muted};
	letter-spacing: 0.04em;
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
	font-size: ${font.size.md};
	font-weight: ${font.weight.medium};
	color: ${color.charcoal};

	${mq.tablet} {
		font-size: ${font.size.lg};
	}
`;

const SoldNote = styled.div`
	display: inline-flex;
	align-items: center;
	align-self: flex-start;
	font-family: ${font.body};
	font-size: ${font.size.xs};
	letter-spacing: 0.08em;
	text-transform: uppercase;
	color: ${color.gold};
`;
