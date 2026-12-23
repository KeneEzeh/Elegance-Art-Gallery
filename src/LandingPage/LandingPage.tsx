import styled from "styled-components";
import Header, { LandingHero } from "./Header/Header";
import About from "./About/About";
import Gallery from "./Gallery/Gallery";
import FooterPage from "./Footer/FooterPage";
import { color, font, radius, space } from "../styles/tokens";

const HEADER_OFFSET = "4.5rem";

const LandingPage = () => {
	return (
		<Page>
			<SkipLink href="#main-content">Skip to main content</SkipLink>
			<Header />
			<Main id="main-content">
				<LandingHero />
				<Section id="about">
					<About />
				</Section>
				<Section id="gallery">
					<Gallery />
				</Section>
				<Section id="contact">
					<FooterPage />
				</Section>
			</Main>
		</Page>
	);
};

export default LandingPage;

const Page = styled.div`
	min-height: 100vh;
	overflow-x: clip;
	background: ${color.ivory};
	color: ${color.charcoal};
`;

const SkipLink = styled.a`
	position: absolute;
	left: ${space.lg};
	top: ${space.lg};
	z-index: 100;
	padding: ${space.sm} ${space.xl};
	font-family: ${font.body};
	font-size: ${font.size.sm};
	font-weight: ${font.weight.medium};
	letter-spacing: 0.04em;
	color: ${color.ivory};
	background: ${color.charcoal};
	border-radius: ${radius.sm};
	text-decoration: none;
	transform: translateY(-150%);

	&:focus,
	&:focus-visible {
		transform: translateY(0);
		outline: 2px solid ${color.gold};
		outline-offset: 3px;
	}
`;

const Main = styled.main`
	display: block;
`;

const Section = styled.section`
	scroll-margin-top: ${HEADER_OFFSET};
`;
