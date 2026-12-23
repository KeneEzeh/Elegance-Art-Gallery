import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoMdClose } from "react-icons/io";
import Artistic1 from "../../assets/Artistic1.jpg";
import { color, font, mq, radius, space } from "../../styles/tokens";

const HEADER_HEIGHT = "4.5rem";

const navItems = [
	{ href: "#home", label: "Home" },
	{ href: "#about", label: "About" },
	{ href: "#gallery", label: "Gallery" },
	{ href: "#contact", label: "Contact" },
] as const;

const Header = () => {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const menuId = "public-primary-menu";
	const toggleRef = useRef<HTMLButtonElement>(null);
	const panelRef = useRef<HTMLElement>(null);

	const closeMenu = () => setIsMenuOpen(false);

	const getMenuFocusables = () => {
		const items: HTMLElement[] = [];
		if (toggleRef.current) {
			items.push(toggleRef.current);
		}
		const panelLinks = panelRef.current?.querySelectorAll<HTMLElement>("a, button");
		panelLinks?.forEach((node) => items.push(node));
		return items;
	};

	useEffect(() => {
		if (!isMenuOpen) return;

		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				setIsMenuOpen(false);
				toggleRef.current?.focus();
				return;
			}

			if (event.key !== "Tab") {
				return;
			}

			const focusables = getMenuFocusables();
			if (focusables.length === 0) {
				return;
			}

			const first = focusables[0];
			const last = focusables[focusables.length - 1];
			const active = document.activeElement as HTMLElement | null;

			if (event.shiftKey) {
				if (active === first || !focusables.includes(active as HTMLElement)) {
					event.preventDefault();
					last.focus();
				}
			} else if (active === last) {
				event.preventDefault();
				first.focus();
			}
		};

		document.addEventListener("keydown", onKeyDown);
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";

		return () => {
			document.removeEventListener("keydown", onKeyDown);
			document.body.style.overflow = previousOverflow;
		};
	}, [isMenuOpen]);

	useEffect(() => {
		const onResize = () => {
			if (window.innerWidth >= 1024) {
				setIsMenuOpen(false);
			}
		};

		window.addEventListener("resize", onResize);
		return () => window.removeEventListener("resize", onResize);
	}, []);

	useEffect(() => {
		if (!isMenuOpen) return;

		const onPointerDown = (event: MouseEvent) => {
			const target = event.target as Node;
			if (panelRef.current?.contains(target) || toggleRef.current?.contains(target)) {
				return;
			}
			setIsMenuOpen(false);
		};

		document.addEventListener("mousedown", onPointerDown);
		return () => document.removeEventListener("mousedown", onPointerDown);
	}, [isMenuOpen]);

	return (
		<Bar>
			<BarInner>
				<Wordmark href="#home">Artistic Elegance Gallery</Wordmark>

				<DesktopNav aria-label="Primary">
					<NavList>
						{navItems.map((item) => (
							<li key={item.href}>
								<NavAnchor href={item.href}>{item.label}</NavAnchor>
							</li>
						))}
					</NavList>
					<ActionRow>
						<TextLink to="/login">Login</TextLink>
						<RegisterLink to="/register">Register</RegisterLink>
					</ActionRow>
				</DesktopNav>

				<MenuToggle
					ref={toggleRef}
					type="button"
					aria-expanded={isMenuOpen}
					aria-controls={menuId}
					aria-label={isMenuOpen ? "Close menu" : "Open menu"}
					onClick={() => setIsMenuOpen((open) => !open)}
				>
					{isMenuOpen ? <IoMdClose size={22} aria-hidden /> : <GiHamburgerMenu size={20} aria-hidden />}
				</MenuToggle>
			</BarInner>

			<MobilePanel
				ref={panelRef}
				id={menuId}
				hidden={!isMenuOpen}
				aria-label="Menu"
			>
				<NavList $stacked>
					{navItems.map((item) => (
						<li key={`mobile-${item.href}`}>
							<NavAnchor $stacked href={item.href} onClick={closeMenu}>
								{item.label}
							</NavAnchor>
						</li>
					))}
				</NavList>
				<ActionRow $stacked>
					<TextLink $stacked to="/login" onClick={closeMenu}>
						Login
					</TextLink>
					<RegisterLink $stacked to="/register" onClick={closeMenu}>
						Register
					</RegisterLink>
				</ActionRow>
			</MobilePanel>
		</Bar>
	);
};

export const LandingHero = () => {
	return (
		<Hero id="home">
			<HeroImage src={Artistic1} alt="" />
			<HeroOverlay />
			<HeroContent>
				<HeroHeading>
					Bridge the gap
					<br />
					between artists
					<br />
					and art enthusiasts
				</HeroHeading>
				<HeroLead>Embark on a visual odyssey, where imagination flourishes.</HeroLead>
				<HeroActions>
					<PrimaryCta href="#gallery">Explore the gallery</PrimaryCta>
					<GhostCta to="/login">Login</GhostCta>
					<GhostCta to="/register">Register</GhostCta>
				</HeroActions>
			</HeroContent>
		</Hero>
	);
};

export default Header;

const focusRing = `
	&:focus-visible {
		outline: 2px solid ${color.gold};
		outline-offset: 3px;
	}
`;

const Bar = styled.header`
	position: sticky;
	top: 0;
	z-index: 40;
	background: ${color.ivory};
	border-bottom: 1px solid ${color.border};
	color: ${color.charcoal};
`;

const BarInner = styled.div`
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: ${space.lg};
	min-height: ${HEADER_HEIGHT};
	padding: ${space.sm} ${space.lg};

	${mq.desktop} {
		padding: ${space.sm} ${space.xxl};
	}
`;

const Wordmark = styled.a`
	font-family: "Freestyle script", "Freestyle Script", cursive;
	font-size: 1.85rem;
	line-height: 1;
	color: ${color.charcoal};
	text-decoration: none;
	white-space: nowrap;

	&:hover {
		color: ${color.gold};
	}

	${focusRing}

	${mq.desktop} {
		font-size: 2.15rem;
	}
`;

const DesktopNav = styled.nav`
	display: none;
	align-items: center;
	gap: ${space.xxl};

	${mq.desktop} {
		display: flex;
	}
`;

const NavList = styled.ul<{ $stacked?: boolean }>`
	display: flex;
	align-items: center;
	gap: ${({ $stacked }) => ($stacked ? space.md : space.xl)};
	list-style: none;
	margin: 0;
	padding: 0;
	flex-direction: ${({ $stacked }) => ($stacked ? "column" : "row")};

	${({ $stacked }) =>
		$stacked &&
		`
		align-items: stretch;
		width: 100%;
	`}
`;

const NavAnchor = styled.a<{ $stacked?: boolean }>`
	font-family: ${font.body};
	font-size: ${font.size.sm};
	font-weight: ${font.weight.medium};
	letter-spacing: 0.04em;
	color: ${color.charcoal};
	text-decoration: none;
	padding: ${space.xs} 0;

	${({ $stacked }) =>
		$stacked &&
		`
		display: flex;
		align-items: center;
		min-height: 44px;
		padding: 0;
	`}

	&:hover {
		color: ${color.gold};
	}

	${focusRing}
`;

const ActionRow = styled.div<{ $stacked?: boolean }>`
	display: flex;
	align-items: center;
	gap: ${space.md};
	flex-direction: ${({ $stacked }) => ($stacked ? "column" : "row")};

	${({ $stacked }) =>
		$stacked &&
		`
		width: 100%;
		margin-top: ${space.lg};
		align-items: stretch;
	`}
`;

const TextLink = styled(Link)<{ $stacked?: boolean }>`
	font-family: ${font.body};
	font-size: ${font.size.sm};
	font-weight: ${font.weight.medium};
	letter-spacing: 0.04em;
	color: ${color.charcoal};
	text-decoration: none;
	padding: ${space.xs} ${space.sm};

	${({ $stacked }) =>
		$stacked &&
		`
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		padding-left: 0;
	`}

	&:hover {
		color: ${color.gold};
	}

	${focusRing}
`;

const RegisterLink = styled(Link)<{ $stacked?: boolean }>`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	min-height: ${({ $stacked }) => ($stacked ? "44px" : "40px")};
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

const MenuToggle = styled.button`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 44px;
	height: 44px;
	padding: 0;
	border: 1px solid ${color.border};
	border-radius: ${radius.sm};
	background: ${color.white};
	color: ${color.charcoal};
	cursor: pointer;

	&:hover {
		border-color: ${color.gold};
		color: ${color.gold};
	}

	${focusRing}

	${mq.desktop} {
		display: none;
	}
`;

const MobilePanel = styled.nav`
	display: flex;
	flex-direction: column;
	padding: ${space.lg} ${space.lg} ${space.xl};
	border-top: 1px solid ${color.border};
	background: ${color.ivory};

	&[hidden] {
		display: none;
	}

	${mq.desktop} {
		display: none;
	}
`;

const Hero = styled.section`
	position: relative;
	display: flex;
	align-items: flex-end;
	min-height: calc(100svh - ${HEADER_HEIGHT});
	overflow: hidden;
	scroll-margin-top: ${HEADER_HEIGHT};
	color: ${color.ivory};
`;

const HeroImage = styled.img`
	position: absolute;
	inset: 0;
	width: 100%;
	height: 100%;
	object-fit: cover;
	object-position: center;
`;

const HeroOverlay = styled.div`
	position: absolute;
	inset: 0;
	background: linear-gradient(
		90deg,
		rgba(32, 32, 30, 0.82) 0%,
		rgba(32, 32, 30, 0.55) 42%,
		rgba(32, 32, 30, 0.22) 100%
	);

	@media (max-width: 767px) {
		background: linear-gradient(
			180deg,
			rgba(32, 32, 30, 0.55) 0%,
			rgba(32, 32, 30, 0.78) 55%,
			rgba(32, 32, 30, 0.88) 100%
		);
	}
`;

const HeroContent = styled.div`
	position: relative;
	z-index: 1;
	width: min(38rem, 100%);
	padding: ${space.xxl} ${space.lg} 4.5rem;

	${mq.desktop} {
		padding: 4.5rem ${space.xxl} 5.5rem;
	}
`;

const HeroHeading = styled.h1`
	margin: 0;
	font-family: ${font.display};
	font-size: clamp(2.35rem, 6vw, 4.25rem);
	font-weight: 500;
	line-height: 1.12;
	letter-spacing: -0.01em;
	color: ${color.ivory};
`;

const HeroLead = styled.p`
	margin: ${space.xl} 0 0;
	max-width: 28rem;
	font-family: ${font.body};
	font-size: ${font.size.md};
	font-weight: ${font.weight.regular};
	line-height: ${font.line.body};
	color: ${color.ivory};
	opacity: 0.92;
`;

const HeroActions = styled.div`
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	gap: ${space.md};
	margin-top: ${space.xxl};
`;

const PrimaryCta = styled.a`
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
	background: ${color.ivory};
	border: 1px solid ${color.ivory};
	border-radius: ${radius.sm};
	text-decoration: none;

	&:hover {
		background: ${color.gold};
		border-color: ${color.gold};
		color: ${color.white};
	}

	${focusRing}
`;

const GhostCta = styled(Link)`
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
	background: transparent;
	border: 1px solid rgba(247, 245, 240, 0.7);
	border-radius: ${radius.sm};
	text-decoration: none;

	&:hover {
		border-color: ${color.gold};
		color: ${color.gold};
	}

	${focusRing}
`;
