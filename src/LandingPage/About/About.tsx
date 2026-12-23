import styled from "styled-components";
import { color, font, mq, radius, space } from "../../styles/tokens";

const capabilities = [
	{
		title: "Auction System",
		body: "Artists can choose to list their artworks for auction, where users can engage in a competitive and exciting bidding process for the artworks they desire.",
	},
	{
		title: "Direct Purchase",
		body: "Users can purchase artworks directly at a fixed price set by the artist, with secure payment options integrated for hassle-free transactions.",
	},
	{
		title: "Artwork Catalog",
		body: "Explore a comprehensive catalog of artworks, offering sorting by categories, styles, and artists, with search and filter options for easy navigation and discovery.",
	},
] as const;

const About = () => {
	return (
		<Wrap>
			<Intro>
				<Heading>About Us</Heading>
			</Intro>
			<Grid>
				{capabilities.map((item) => (
					<article key={item.title}>
						<CapabilityTitle>{item.title}</CapabilityTitle>
						<CapabilityBody>{item.body}</CapabilityBody>
					</article>
				))}
			</Grid>
			<Actions>
				<ContactLink href="#contact">Contact Us</ContactLink>
			</Actions>
		</Wrap>
	);
};

export default About;

const focusRing = `
	&:focus-visible {
		outline: 2px solid ${color.gold};
		outline-offset: 3px;
	}
`;

const Wrap = styled.div`
	padding: ${space.xxl} ${space.lg} 4.5rem;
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

const Grid = styled.div`
	display: grid;
	grid-template-columns: 1fr;
	gap: ${space.xxl} ${space.xl};

	${mq.desktop} {
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: ${space.xxl};
	}
`;

const CapabilityTitle = styled.h3`
	margin: 0 0 ${space.md};
	font-family: ${font.display};
	font-size: ${font.size.xl};
	font-weight: 500;
	line-height: ${font.line.tight};
	color: ${color.charcoal};
`;

const CapabilityBody = styled.p`
	margin: 0;
	max-width: 22rem;
	font-family: ${font.body};
	font-size: ${font.size.sm};
	font-weight: ${font.weight.regular};
	line-height: ${font.line.body};
	color: ${color.mutedInk};
`;

const Actions = styled.div`
	display: flex;
	margin-top: ${space.xxl};
`;

const ContactLink = styled.a`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	min-height: 44px;
	padding: ${space.sm} ${space.xl};
	font-family: ${font.body};
	font-size: ${font.size.sm};
	font-weight: ${font.weight.medium};
	letter-spacing: 0.04em;
	color: ${color.ivory};
	background: ${color.charcoal};
	border: 1px solid ${color.charcoal};
	border-radius: ${radius.sm};
	text-decoration: none;

	&:hover {
		background: ${color.gold};
		border-color: ${color.gold};
		color: ${color.white};
	}

	${focusRing}
`;
