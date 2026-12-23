import styled from "styled-components";
import { Link } from "react-router-dom";
import { dateDiff, formatDateByYear, numberWithCommas } from "../utils";
import { editionLabel, isSoldOut } from "../utils/edition";
import { TbCurrencyNaira } from "react-icons/tb";
import Button from "../../ui/Button";
import { color, font, mq, radius, space } from "../../../styles/tokens";

export interface Artist {
	id: string;
	firstname: string;
	surname: string;
	email: string;
	phone: string;
	password: string;
	location: string;
	verificationToken: string;
	profilePic: string;
	active: boolean;
	role: string;
	resetPasswordToken: string;
	otp: number;
	otp_expiry: string;
	birthday: string;
	address: string;
	state: string;
	zipcode: number;
}

export interface Art {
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
}

export interface IAuction {
	id: string;
	artworkId: string;
	startingPrice: number;
	currentPrice: number;
	status: string;
	startDate: string;
	endDate: string;
	artwork: Art;
}

type Props = {
	image: string;
	title: string;
	onClick?: () => void;
};

type CardProps = {
	data: Art;
	viewDetail?: () => void;
	whichBid?: string;
	textColor?: string;
	time?: string;
	addToCart?: () => void;
	showCart?: boolean;
	onClick?: () => void;
	icon?: string;
};

type AProps = {
	data: IAuction;
	viewDetail?: () => void;
	whichBid?: string;
	textColor?: string;
	time?: string;
	addToCart?: () => void;
	icon?: string;
	onClick?: () => void;
};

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

const artistDisplayName = (artist?: Partial<Artist> | null): string => {
	if (!artist) {
		return "";
	}
	return [artist.firstname, artist.surname]
		.filter((part): part is string => typeof part === "string" && part.trim().length > 0)
		.map((part) => part.trim())
		.join(" ");
};

const artworkAlt = (artName?: string): string => {
	const name = artName?.trim();
	return name ? name : "Artwork";
};

export const Card = ({ image, title, onClick }: Props) => {
	const src = usableSrc(image);
	const label = title?.trim() ?? "";

	return (
		<TileCard onClick={onClick} $clickable={Boolean(onClick)}>
			<TileFrame>
				{src ? <TileImage src={src} alt={label || "Gallery item"} /> : <ArtworkPlaceholder aria-hidden="true" />}
			</TileFrame>
			{label ? <TileTitle>{label}</TileTitle> : null}
		</TileCard>
	);
};

type GalleryTileProps = {
	image: string;
	title: string;
	to?: string;
	variant?: "category" | "portrait";
};

export const GalleryTile = ({ image, title, to, variant = "category" }: GalleryTileProps) => {
	const src = usableSrc(image);
	const label = title?.trim() ?? "";
	const body = (
		<>
			<GalleryFrame $variant={variant}>
				{src ? <GalleryImage src={src} alt="" $variant={variant} /> : <ArtworkPlaceholder aria-hidden="true" />}
			</GalleryFrame>
			{label ? <GalleryCaption>{label}</GalleryCaption> : null}
		</>
	);

	if (to) {
		return (
			<GalleryLink to={to}>
				{body}
			</GalleryLink>
		);
	}

	return <GalleryStatic>{body}</GalleryStatic>;
};

export const ArtCard = ({ data, viewDetail, textColor, addToCart, showCart }: CardProps) => {
	const { artName, price, imageUrl, artist, artClass, category, createdAt } = data;
	const soldOut = isSoldOut(data);
	const name = artistDisplayName(artist);
	const address = artist?.address?.trim() ?? "";
	const src = usableSrc(imageUrl);

	return (
		<ArtCardContainer>
			<ArtworkFrame onClick={viewDetail} $clickable={Boolean(viewDetail)}>
				{src ? <ArtworkImage src={src} alt={artworkAlt(artName)} /> : <ArtworkPlaceholder aria-hidden="true" />}
			</ArtworkFrame>
			<MetaBlock onClick={viewDetail} $clickable={Boolean(viewDetail)}>
				{artName?.trim() ? <CardName>{artName}</CardName> : null}
				<ArtistInfo>
					{name ? <span>{name}</span> : null}
					{showCart && address ? <span>{address}</span> : null}
					{!showCart && createdAt ? <span>{formatDateByYear(createdAt)}</span> : null}
				</ArtistInfo>
				{category?.trim() ? <Subtle>{category}</Subtle> : null}
				<PriceRow>
					<PriceLabel>Price</PriceLabel>
					<PriceValue $tone={textColor}>
						<TbCurrencyNaira aria-hidden="true" />
						{numberWithCommas(price)}
					</PriceValue>
				</PriceRow>
				<Subtle>{editionLabel(data)}</Subtle>
			</MetaBlock>
			{showCart && !soldOut && addToCart ? (
				<Button variant="ghost" size="sm" onClick={addToCart}>
					Add to Cart
				</Button>
			) : null}
			{showCart && soldOut ? <StatusNote>Sold</StatusNote> : null}
			{!showCart && artClass?.trim() ? <StatusNote>{artClass}</StatusNote> : null}
		</ArtCardContainer>
	);
};

export const UpcomingAuctionCard = ({ data, onClick, whichBid, textColor, icon, time }: CardProps) => {
	const { artName, price, imageUrl, artist } = data;
	const name = artistDisplayName(artist);
	const address = artist?.address?.trim() ?? "";
	const src = usableSrc(imageUrl);

	return (
		<ArtCardContainer onClick={onClick} $clickable={Boolean(onClick)}>
			<ArtworkFrame $clickable={Boolean(onClick)}>
				{src ? <ArtworkImage src={src} alt={artworkAlt(artName)} /> : <ArtworkPlaceholder aria-hidden="true" />}
			</ArtworkFrame>
			<MetaBlock $clickable={Boolean(onClick)}>
				{artName?.trim() ? <CardName>{artName}</CardName> : null}
				<ArtistInfo>
					{name ? <span>{name}</span> : null}
					{address ? <span>{address}</span> : null}
				</ArtistInfo>
				<PriceRow>
					<PriceLabel>{whichBid}</PriceLabel>
					<PriceValue $tone={textColor}>
						<TbCurrencyNaira aria-hidden="true" />
						{numberWithCommas(price)}
					</PriceValue>
				</PriceRow>
			</MetaBlock>
			{time ? (
				<StatusNote>
					{icon ? <StatusIcon src={icon} alt="" /> : null}
					<span>{time}</span>
				</StatusNote>
			) : null}
		</ArtCardContainer>
	);
};

export const AuctionCard = ({ data }: AProps) => {
	const { startingPrice, artwork, status } = data;
	const { artName, imageUrl, artist, category } = artwork ?? ({} as Art);
	const name = artistDisplayName(artist);
	const address = artist?.address?.trim() ?? "";
	const src = usableSrc(imageUrl);

	return (
		<ArtCardContainer>
			<ArtworkFrame>
				{src ? <ArtworkImage src={src} alt={artworkAlt(artName)} /> : <ArtworkPlaceholder aria-hidden="true" />}
			</ArtworkFrame>
			<MetaBlock>
				{artName?.trim() ? <CardName>{artName}</CardName> : null}
				<ArtistInfo>
					{name ? <span>{name}</span> : null}
					{address ? <span>{address}</span> : null}
				</ArtistInfo>
				{category?.trim() ? <Subtle>{category}</Subtle> : null}
				<PriceRow>
					<PriceLabel>Starting bid</PriceLabel>
					<PriceValue>
						<TbCurrencyNaira aria-hidden="true" />
						{numberWithCommas(startingPrice)}
					</PriceValue>
				</PriceRow>
			</MetaBlock>
			{status?.trim() ? <StatusNote>{status}</StatusNote> : null}
		</ArtCardContainer>
	);
};

export const LiveAuctionCard = ({ data, onClick, whichBid, textColor, icon }: AProps) => {
	const { currentPrice, startDate, endDate, artwork } = data;
	const { imageUrl, artist, artName, category } = artwork ?? ({} as Art);
	const name = artistDisplayName(artist);
	const address = artist?.address?.trim() ?? "";
	const src = usableSrc(imageUrl);
	const timeLeft = dateDiff(startDate, endDate);

	return (
		<ArtCardContainer onClick={onClick} $clickable={Boolean(onClick)}>
			<ArtworkFrame $clickable={Boolean(onClick)}>
				{src ? <ArtworkImage src={src} alt={artworkAlt(artName)} /> : <ArtworkPlaceholder aria-hidden="true" />}
			</ArtworkFrame>
			<MetaBlock $clickable={Boolean(onClick)}>
				{artName?.trim() ? <CardName>{artName}</CardName> : null}
				<ArtistInfo>
					{name ? <span>{name}</span> : null}
					{address ? <span>{address}</span> : null}
				</ArtistInfo>
				{category?.trim() ? <Subtle>{category}</Subtle> : null}
				<PriceRow>
					<PriceLabel>{whichBid}</PriceLabel>
					<PriceValue $tone={textColor}>
						<TbCurrencyNaira aria-hidden="true" />
						{numberWithCommas(currentPrice)}
					</PriceValue>
				</PriceRow>
			</MetaBlock>
			{timeLeft ? (
				<StatusNote>
					{icon ? <StatusIcon src={icon} alt="" /> : null}
					<span>{timeLeft}</span>
				</StatusNote>
			) : null}
		</ArtCardContainer>
	);
};

export const CartCard = ({ data, textColor, onClick }: CardProps) => {
	const { artName, price, imageUrl, artist, category } = data;
	const name = artistDisplayName(artist);
	const address = artist?.address?.trim() ?? "";
	const src = usableSrc(imageUrl);

	return (
		<ArtCardContainer>
			<ArtworkFrame onClick={onClick} $clickable={Boolean(onClick)}>
				{src ? <ArtworkImage src={src} alt={artworkAlt(artName)} /> : <ArtworkPlaceholder aria-hidden="true" />}
			</ArtworkFrame>
			<MetaBlock>
				{artName?.trim() ? <CardName>{artName}</CardName> : null}
				<ArtistInfo>
					{name ? <span>{name}</span> : null}
					{address ? <span>{address}</span> : null}
				</ArtistInfo>
				{category?.trim() ? <Subtle>{category}</Subtle> : null}
				<PriceRow>
					<PriceLabel>Price</PriceLabel>
					<PriceValue $tone={textColor}>
						<TbCurrencyNaira aria-hidden="true" />
						{numberWithCommas(price)}
					</PriceValue>
				</PriceRow>
			</MetaBlock>
		</ArtCardContainer>
	);
};

const TileCard = styled.div<{ $clickable?: boolean }>`
	border: 1px solid ${color.border};
	border-radius: ${radius.md};
	overflow: hidden;
	background: ${color.white};
	cursor: ${({ $clickable }) => ($clickable ? "pointer" : "default")};
`;

const TileFrame = styled.div`
	background: ${color.mat};
	aspect-ratio: 4 / 3;
	display: flex;
	align-items: center;
	justify-content: center;
	overflow: hidden;
`;

const TileImage = styled.img`
	width: 100%;
	height: 100%;
	object-fit: cover;
`;

const TileTitle = styled.h3`
	padding: ${space.md} ${space.sm};
	text-align: center;
	font-family: ${font.body};
	font-size: ${font.size.sm};
	font-weight: ${font.weight.medium};
	color: ${color.charcoal};
	line-height: ${font.line.tight};
`;

const gallerySurface = `
	display: block;
	min-width: 0;
	text-decoration: none;
	color: ${color.charcoal};
	background: ${color.ivory};
	border: 1px solid ${color.border};
	border-radius: ${radius.sm};
	overflow: hidden;
`;

const GalleryLink = styled(Link)`
	${gallerySurface}

	&:hover {
		border-color: ${color.gold};
	}

	&:focus-visible {
		outline: 2px solid ${color.gold};
		outline-offset: 3px;
	}
`;

const GalleryStatic = styled.div`
	${gallerySurface}
`;

const GalleryFrame = styled.div<{ $variant: "category" | "portrait" }>`
	background: ${color.mat};
	aspect-ratio: ${({ $variant }) => ($variant === "portrait" ? "3 / 4" : "4 / 3")};
	display: flex;
	align-items: center;
	justify-content: center;
	overflow: hidden;
`;

const GalleryImage = styled.img<{ $variant: "category" | "portrait" }>`
	width: 100%;
	height: 100%;
	object-fit: cover;
	object-position: ${({ $variant }) => ($variant === "portrait" ? "center top" : "center")};
`;

const GalleryCaption = styled.span`
	display: block;
	padding: ${space.md} ${space.sm} ${space.lg};
	font-family: ${font.body};
	font-size: ${font.size.sm};
	font-weight: ${font.weight.medium};
	color: ${color.charcoal};
	line-height: ${font.line.tight};
	text-align: left;
`;

const ArtCardContainer = styled.div<{ $clickable?: boolean }>`
	display: flex;
	flex-direction: column;
	gap: ${space.md};
	cursor: ${({ $clickable }) => ($clickable ? "pointer" : "default")};
	min-width: 0;
`;

const ArtworkFrame = styled.div<{ $clickable?: boolean }>`
	background: ${color.mat};
	border: 1px solid ${color.border};
	border-radius: ${radius.sm};
	min-height: 220px;
	height: 280px;
	display: flex;
	align-items: center;
	justify-content: center;
	overflow: hidden;
	cursor: ${({ $clickable }) => ($clickable ? "pointer" : "default")};

	${mq.tablet} {
		height: 300px;
	}
`;

const ArtworkImage = styled.img`
	max-width: 100%;
	max-height: 100%;
	width: auto;
	height: auto;
	object-fit: contain;
`;

const ArtworkPlaceholder = styled.div`
	width: 40%;
	height: 40%;
	border: 1px solid ${color.border};
	background: ${color.ivory};
`;

const MetaBlock = styled.div<{ $clickable?: boolean }>`
	display: flex;
	flex-direction: column;
	gap: ${space.sm};
	min-width: 0;
	cursor: ${({ $clickable }) => ($clickable ? "pointer" : "default")};
`;

const CardName = styled.h3`
	font-family: ${font.display};
	font-size: ${font.size.lg};
	font-weight: ${font.weight.medium};
	color: ${color.charcoal};
	line-height: ${font.line.tight};

	${mq.tablet} {
		font-size: ${font.size.xl};
	}
`;

const ArtistInfo = styled.div`
	display: flex;
	flex-direction: column;
	gap: ${space.xs};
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

const PriceValue = styled.span<{ $tone?: string }>`
	display: inline-flex;
	align-items: center;
	gap: 2px;
	font-family: ${font.body};
	font-size: ${font.size.md};
	font-weight: ${font.weight.medium};
	color: ${({ $tone }) => $tone || color.charcoal};

	${mq.tablet} {
		font-size: ${font.size.lg};
	}
`;

const StatusNote = styled.div`
	display: inline-flex;
	align-items: center;
	gap: ${space.xs};
	align-self: flex-start;
	font-family: ${font.body};
	font-size: ${font.size.xs};
	letter-spacing: 0.08em;
	text-transform: uppercase;
	color: ${color.gold};
`;

const StatusIcon = styled.img`
	width: 12px;
	height: 12px;
	object-fit: contain;
`;
