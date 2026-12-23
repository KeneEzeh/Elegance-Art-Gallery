import styled from "styled-components";
import { color, font, mq, space } from "../../styles/tokens";

const navItems = [
	{ href: "#home", label: "Home" },
	{ href: "#about", label: "About" },
	{ href: "#gallery", label: "Gallery" },
	{ href: "#contact", label: "Contact" },
] as const;

const FooterPage = () => {
	return (
		<Wrap>
			<Brand>
				<Wordmark>Artistic Elegance Gallery</Wordmark>
				<Nav aria-label="Footer">
					<NavList>
						{navItems.map((item) => (
							<li key={item.href}>
								<NavLink href={item.href}>{item.label}</NavLink>
							</li>
						))}
					</NavList>
				</Nav>
			</Brand>
			<Contact>
				<ContactHeading>Contact</ContactHeading>
				<ContactList>
					<li>
						<MailLink href="mailto:contact@artisticelegancegallery.com">
							contact@artisticelegancegallery.com
						</MailLink>
					</li>
					<li>Lagos, Nigeria</li>
				</ContactList>
			</Contact>
		</Wrap>
	);
};

export default FooterPage;

const focusRing = `
	&:focus-visible {
		outline: 2px solid ${color.gold};
		outline-offset: 3px;
	}
`;

const Wrap = styled.footer`
	display: grid;
	grid-template-columns: 1fr;
	gap: ${space.xxl};
	padding: ${space.xxl} ${space.lg} 4rem;
	border-top: 1px solid ${color.border};
	color: ${color.charcoal};

	${mq.tablet} {
		grid-template-columns: 1fr 1fr;
		align-items: start;
		padding: 3.5rem ${space.xl} 4rem;
	}

	${mq.desktop} {
		padding: 4rem ${space.xxl} 4.5rem;
	}
`;

const Brand = styled.div`
	min-width: 0;
`;

const Wordmark = styled.p`
	margin: 0 0 ${space.xl};
	font-family: "Freestyle script", "Freestyle Script", cursive;
	font-size: 2rem;
	line-height: 1;
	color: ${color.charcoal};
`;

const Nav = styled.nav``;

const NavList = styled.ul`
	display: flex;
	flex-wrap: wrap;
	gap: ${space.md} ${space.xl};
	margin: 0;
	padding: 0;
	list-style: none;
`;

const NavLink = styled.a`
	font-family: ${font.body};
	font-size: ${font.size.sm};
	font-weight: ${font.weight.medium};
	letter-spacing: 0.04em;
	color: ${color.charcoal};
	text-decoration: none;

	&:hover {
		color: ${color.gold};
	}

	${focusRing}
`;

const Contact = styled.div`
	min-width: 0;
`;

const ContactHeading = styled.h2`
	margin: 0 0 ${space.md};
	font-family: ${font.display};
	font-size: ${font.size.xl};
	font-weight: 500;
	line-height: ${font.line.tight};
	color: ${color.charcoal};
`;

const ContactList = styled.ul`
	margin: 0;
	padding: 0;
	list-style: none;
	font-family: ${font.body};
	font-size: ${font.size.sm};
	line-height: ${font.line.body};
	color: ${color.mutedInk};

	li + li {
		margin-top: ${space.sm};
	}
`;

const MailLink = styled.a`
	color: ${color.charcoal};
	text-decoration: none;
	overflow-wrap: anywhere;

	&:hover {
		color: ${color.gold};
	}

	${focusRing}
`;
