import styled from "styled-components";
import { color, font, mq, radius, space } from "../../../styles/tokens";

export const GalleryPage = styled.div`
	background: ${color.ivory};
	min-height: 100%;
	padding-bottom: ${space.xxl};
`;

export const PageIntro = styled.header`
	margin: 0 0 ${space.xxl};
	min-width: 0;
`;

export const PageTitle = styled.h1`
	margin: 0;
	font-family: ${font.display};
	font-size: clamp(2rem, 4vw, 2.75rem);
	font-weight: ${font.weight.medium};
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

export const PageLead = styled.p`
	margin: ${space.lg} 0 0;
	max-width: 32rem;
	font-family: ${font.body};
	font-size: ${font.size.md};
	line-height: ${font.line.body};
	color: ${color.mutedInk};
`;

export const GallerySection = styled.section`
	margin: 0 0 ${space.xxl};
	min-width: 0;

	&:last-child {
		margin-bottom: 0;
	}
`;

export const GallerySectionTitle = styled.h2`
	margin: 0 0 ${space.lg};
	font-family: ${font.display};
	font-size: ${font.size.xl};
	font-weight: ${font.weight.medium};
	color: ${color.charcoal};
	letter-spacing: 0.01em;
`;

export const CategoryGrid = styled.div`
	display: grid;
	grid-template-columns: repeat(2, minmax(0, 1fr));
	gap: ${space.lg};
	min-width: 0;

	${mq.tablet} {
		grid-template-columns: repeat(3, minmax(0, 1fr));
	}

	${mq.desktop} {
		grid-template-columns: repeat(3, minmax(0, 1fr));
	}

	@media (min-width: 1280px) {
		grid-template-columns: repeat(4, minmax(0, 1fr));
	}
`;

export const ArtistGrid = styled.div`
	display: grid;
	grid-template-columns: repeat(2, minmax(0, 1fr));
	gap: ${space.lg};
	min-width: 0;

	${mq.tablet} {
		grid-template-columns: repeat(3, minmax(0, 1fr));
	}

	${mq.desktop} {
		grid-template-columns: repeat(3, minmax(0, 1fr));
	}

	@media (min-width: 1280px) {
		grid-template-columns: repeat(4, minmax(0, 1fr));
	}
`;

export const ContentSection = styled.div`
	margin: ${space.xl} ${space.lg};
	margin-top: ${space.xxl};
	min-width: 0;

	${mq.desktop} {
		margin-left: ${space.xl};
		margin-right: ${space.xl};
	}
`;

export const SectionTitle = styled.h3`
	font-family: ${font.display};
	font-size: ${font.size.xl};
	font-weight: ${font.weight.medium};
	color: ${color.charcoal};
	margin-bottom: ${space.lg};
	letter-spacing: 0.01em;
`;

export const ArtistSection = styled.div`
	display: grid;
	grid-template-columns: repeat(2, minmax(0, 1fr));
	gap: ${space.lg};
	margin-top: ${space.md};
	min-width: 0;

	${mq.tablet} {
		grid-template-columns: repeat(3, minmax(0, 1fr));
	}

	${mq.desktop} {
		grid-template-columns: repeat(4, minmax(0, 1fr));
	}
`;

export const FeaturedSection = styled.div`
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	gap: ${space.xl};
	margin-top: ${space.md};
	min-width: 0;

	${mq.tablet} {
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: ${space.xl};
	}

	${mq.desktop} {
		grid-template-columns: repeat(3, minmax(0, 1fr));
	}
`;

export const ArtworkGrid = styled.div`
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	gap: ${space.xl};
	min-width: 0;

	${mq.tablet} {
		grid-template-columns: repeat(2, minmax(0, 1fr));
	}

	${mq.desktop} {
		grid-template-columns: repeat(3, minmax(0, 1fr));
	}
`;

export const LoadingArtworkFrame = styled.div`
	min-height: 220px;
	height: 280px;
	background: ${color.mat};
	border: 1px solid ${color.border};
	border-radius: ${radius.sm};

	${mq.tablet} {
		height: 300px;
	}
`;

export const EmptyHint = styled.p`
	margin: ${space.xl} 0;
	text-align: center;
	font-family: ${font.body};
	font-size: ${font.size.sm};
	color: ${color.muted};
`;

export const SectionEmptyHint = styled.p`
	margin: 0;
	max-width: 28rem;
	font-family: ${font.body};
	font-size: ${font.size.sm};
	line-height: ${font.line.body};
	color: ${color.mutedInk};
`;

export const StatusHint = styled.p`
	margin: ${space.md} 0 0;
	font-family: ${font.body};
	font-size: ${font.size.sm};
	line-height: ${font.line.body};
	color: ${color.mutedInk};
`;

export const LoadingGrid = styled(ArtistGrid)`
	position: relative;
	pointer-events: none;
`;

export const LoadingFrame = styled.div`
	aspect-ratio: 3 / 4;
	background: ${color.mat};
	border: 1px solid ${color.border};
	border-radius: ${radius.sm};
`;

export const VisuallyHidden = styled.span`
	position: absolute;
	width: 1px;
	height: 1px;
	padding: 0;
	margin: -1px;
	overflow: hidden;
	clip: rect(0, 0, 0, 0);
	white-space: nowrap;
	border: 0;
`;

export const ProfileAvatar = styled.img`
	width: 40px;
	height: 40px;
	border-radius: 50%;
	object-fit: cover;
`;

export const FlexIcon = styled.div`
	display: flex;
	align-items: center;
	gap: ${space.xs};
`;
