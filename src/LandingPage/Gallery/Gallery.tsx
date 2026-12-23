import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import Art1 from "../../assets/GalleryImages/Art1.jpeg";
import Art2 from "../../assets/GalleryImages/Art2.jpeg";
import Art3 from "../../assets/GalleryImages/Art3.jpeg";
import Art4 from "../../assets/GalleryImages/Art4.jpeg";
import Art5 from "../../assets/GalleryImages/Art5.jpeg";
import Art6 from "../../assets/GalleryImages/Art6.jpeg";
import Art7 from "../../assets/GalleryImages/Art7.jpeg";
import Button from "../../components/ui/Button";
import { useProductContext } from "../../Service/contextApi/ProductProvider";
import { isAuthenticated } from "../../auth/session";
import { color, font, mq, radius, space } from "../../styles/tokens";

const fallbackImages = [Art1, Art2, Art3, Art4, Art5, Art6, Art7];

type Slot = {
	src: string;
	alt: string;
	caption?: string;
};

const Gallery = () => {
	const navigate = useNavigate();
	const { products, fetchArtworks, catalogLoading } = useProductContext();

	useEffect(() => {
		void fetchArtworks();
	}, [fetchArtworks]);

	const liveSlots: Slot[] = products
		.filter((art) => art.imageUrl)
		.slice(0, 7)
		.map((art) => {
			const title = art.artName?.trim();
			return {
				src: art.imageUrl,
				alt: title || "Artwork",
				caption: title,
			};
		});

	const fallbackSlots: Slot[] = fallbackImages.map((src, index) => ({
		src,
		alt: `Gallery artwork ${index + 1}`,
	}));

	const slots = liveSlots.length > 0 ? liveSlots : catalogLoading ? [] : fallbackSlots;
	const showPlaceholders = catalogLoading && liveSlots.length === 0;
	const placeholderCount = fallbackImages.length;

	const enterCollection = () => {
		navigate(isAuthenticated() ? "/dashboard/main" : "/login");
	};

	return (
		<Wrap>
			<Intro>
				<Heading>Gallery</Heading>
				<Lead>Explore a catalog of artworks.</Lead>
			</Intro>

			<Mosaic aria-busy={catalogLoading} aria-live="polite">
				{showPlaceholders
					? Array.from({ length: placeholderCount }, (_, index) => (
							<Tile key={`placeholder-${index}`}>
								<Frame $placeholder aria-hidden="true" />
							</Tile>
						))
					: slots.map((slot, index) => (
							<Tile key={`${slot.src}-${index}`}>
								<Frame>
									<Artwork src={slot.src} alt={slot.alt} />
								</Frame>
								{slot.caption ? <Caption>{slot.caption}</Caption> : null}
							</Tile>
						))}
			</Mosaic>

			<Actions>
				<ViewCollection href="#gallery">View collection</ViewCollection>
				<EnterButton type="button" onClick={enterCollection}>
					Enter the collection
				</EnterButton>
			</Actions>
		</Wrap>
	);
};

export default Gallery;

const focusRing = `
	&:focus-visible {
		outline: 2px solid ${color.gold};
		outline-offset: 3px;
	}
`;

const Wrap = styled.div`
	padding: ${space.xxl} ${space.lg} 4.5rem;
	background: ${color.mat};
	color: ${color.charcoal};

	${mq.desktop} {
		padding: 4.5rem ${space.xxl} 5rem;
	}
`;

const Intro = styled.div`
	margin-bottom: ${space.xxl};
`;

const Heading = styled.h2`
	margin: 0;
	font-family: ${font.display};
	font-size: clamp(2rem, 4vw, 2.75rem);
	font-weight: 500;
	line-height: ${font.line.tight};
	letter-spacing: -0.01em;
	color: ${color.charcoal};

	&::after {
		content: "";
		display: block;
		width: 3rem;
		height: 1px;
		margin-top: ${space.md};
		background: ${color.gold};
	}
`;

const Lead = styled.p`
	margin: ${space.lg} 0 0;
	max-width: 28rem;
	font-family: ${font.body};
	font-size: ${font.size.md};
	line-height: ${font.line.body};
	color: ${color.mutedInk};
`;

const Mosaic = styled.div`
	display: grid;
	grid-template-columns: 1fr;
	align-items: start;
	gap: ${space.xl};

	${mq.tablet} {
		grid-template-columns: repeat(2, minmax(0, 1fr));
	}

	${mq.desktop} {
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: ${space.xxl} ${space.xl};

		& > *:nth-child(7) {
			grid-column: 2;
		}
	}
`;

const Tile = styled.figure`
	margin: 0;
	min-width: 0;
`;

const Frame = styled.div<{ $placeholder?: boolean }>`
	display: flex;
	align-items: center;
	justify-content: center;
	background: ${color.white};
	border: 1px solid ${color.border};
	padding: ${space.sm};

	${({ $placeholder }) =>
		$placeholder &&
		`
		aspect-ratio: 4 / 5;
		background: ${color.ivory};
		padding: 0;
	`}
`;

const Artwork = styled.img`
	display: block;
	width: 100%;
	height: auto;
	object-fit: contain;
`;

const Caption = styled.figcaption`
	margin-top: ${space.sm};
	font-family: ${font.body};
	font-size: ${font.size.sm};
	line-height: ${font.line.body};
	color: ${color.charcoal};
`;

const Actions = styled.div`
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	gap: ${space.md};
	margin-top: ${space.xxl};
`;

const EnterButton = styled(Button)`
	min-height: 44px;
`;

const ViewCollection = styled.a`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	min-height: 44px;
	padding: ${space.sm} ${space.xl};
	font-family: ${font.body};
	font-size: ${font.size.sm};
	font-weight: ${font.weight.medium};
	letter-spacing: 0.04em;
	color: ${color.charcoal};
	background: transparent;
	border: 1px solid ${color.charcoal};
	border-radius: ${radius.sm};
	text-decoration: none;

	&:hover {
		border-color: ${color.gold};
		color: ${color.gold};
	}

	${focusRing}
`;
