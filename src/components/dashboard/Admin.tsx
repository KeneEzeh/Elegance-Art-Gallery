import React, { useEffect, useRef } from "react";
import styled from "styled-components";
import { Routes, Route } from "react-router-dom";
import { Auction, Wishlist, Order, Message, Setting, SidebarSection, Main, Nav, OrderDetail } from "./index";
import { useUserContext } from "../../Service/contextApi/UserProvider";
import Category from "./Category";
import Payment from "./Payment/Index";
import Detail from "./Detail";
import ArtList from "./ArtList";
import SearchResults from "./SearchResults";
import Bid from "./Bid";
import Showroom from "./Showroom";
import UploadArtwork from "./UploadArtwork";
import PaymentModal from "./Payment/Index";
import CartDetails from "./CartDetails";
import Index from "../dashboard/Payment/Index";
// import Modal from "../";
import CreateAuction from "./CreateAuction";
import ShowroomDetail from "./ShowroomDetail";
import Analytics from "./analytics/Analytics"
import Logout from "../../auth/Logout";
import Protected from "../../auth/Protected";
import { breakpoint, color, font, radius, shadow, space } from "../../styles/tokens";

const DASHBOARD_HEADER_HEIGHT = "4.5rem";
const MENU_TOGGLE_ID = "dashboard-menu-toggle";
const SIDEBAR_ID = "dashboard-sidebar";
const MAIN_ID = "dashboard-main";
const FOCUSABLE_SELECTOR =
	'a[href]:not([tabindex="-1"]), button:not([disabled]):not([tabindex="-1"]), input:not([disabled]):not([tabindex="-1"]), select:not([disabled]):not([tabindex="-1"]), textarea:not([disabled]):not([tabindex="-1"]), [tabindex]:not([tabindex="-1"])';

const getFocusableElements = (container: HTMLElement | null) => {
	if (!container) {
		return [];
	}
	return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
};

const focusMenuToggle = () => {
	const toggle = document.getElementById(MENU_TOGGLE_ID);
	toggle?.focus();
};

const AdminDashboard = () => {
	const { showDrawer, closeDrawer, isMobileNav } = useUserContext();
	const sidebarRef = useRef<HTMLElement>(null);
	const mainRef = useRef<HTMLElement>(null);
	const wasDrawerOpen = useRef(false);
	const mobileDrawerOpen = Boolean(isMobileNav && showDrawer);
	const mobileDrawerClosed = Boolean(isMobileNav && !showDrawer);

	useEffect(() => {
		const node = sidebarRef.current;
		if (!node) {
			return;
		}
		if (mobileDrawerClosed) {
			node.setAttribute("inert", "");
		} else {
			node.removeAttribute("inert");
		}
	}, [mobileDrawerClosed]);

	useEffect(() => {
		if (mobileDrawerOpen) {
			wasDrawerOpen.current = true;
			const frame = window.requestAnimationFrame(() => {
				getFocusableElements(sidebarRef.current)[0]?.focus();
			});
			return () => window.cancelAnimationFrame(frame);
		}

		if (wasDrawerOpen.current) {
			wasDrawerOpen.current = false;
			if (isMobileNav) {
				focusMenuToggle();
			}
		}
	}, [mobileDrawerOpen, isMobileNav]);

	useEffect(() => {
		if (!mobileDrawerOpen) {
			return;
		}

		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				event.preventDefault();
				closeDrawer();
				return;
			}

			if (event.key !== "Tab") {
				return;
			}

			const focusables = getFocusableElements(sidebarRef.current);
			if (focusables.length === 0) {
				event.preventDefault();
				return;
			}

			const first = focusables[0];
			const last = focusables[focusables.length - 1];
			const active = document.activeElement as HTMLElement | null;
			const inDrawer = Boolean(active && sidebarRef.current?.contains(active));

			if (event.shiftKey) {
				if (!inDrawer || active === first) {
					event.preventDefault();
					last.focus();
				}
			} else if (!inDrawer || active === last) {
				event.preventDefault();
				first.focus();
			}
		};

		document.addEventListener("keydown", onKeyDown);
		return () => document.removeEventListener("keydown", onKeyDown);
	}, [mobileDrawerOpen, closeDrawer]);

	const skipToMain = (event: React.MouseEvent<HTMLAnchorElement>) => {
		event.preventDefault();
		closeDrawer();
		mainRef.current?.focus();
	};

	return (
		<DashboardContainer>
			<SkipLink href={`#${MAIN_ID}`} onClick={skipToMain}>
				Skip to main content
			</SkipLink>
			<Nav />
			<ContentContainer>
				<Sidebar
					as="nav"
					ref={sidebarRef}
					id={SIDEBAR_ID}
					aria-label="Dashboard"
					aria-hidden={mobileDrawerClosed ? true : undefined}
					hidden={mobileDrawerClosed}
					showDrawer={showDrawer}>
					<SidebarSection />
				</Sidebar>
				{mobileDrawerOpen ? <Backdrop aria-hidden="true" onClick={closeDrawer} /> : null}
				<MainContent
					id={MAIN_ID}
					ref={mainRef}
					tabIndex={-1}
					$scrollLocked={mobileDrawerOpen}>
					<Routes>
						<Route index element={<Main />} />
						<Route path="main" element={<Main />} />
						<Route path="auction" element={<Auction />} />
						<Route path="payment" element={<Payment />} />
						<Route path="wishlist" element={<Wishlist />} />
						<Route path="order" element={<Order />} />
						<Route path="message" element={<Message />} />
						<Route path="setting" element={<Setting />} />
						<Route path="logout" element={<Logout />} />
						<Route path="analytics" element={<Analytics />} />
						<Route path="orderDetail/:id" element={<OrderDetail />} />
						<Route path="arts" element={<Category />} />
						<Route path="detail/:productId" element={<Detail />} />
						<Route path="artList/:name" element={<ArtList />} />
						<Route path="search" element={<SearchResults />} />
						<Route path="bid/:productId" element={<Bid />} />
						<Route path="paymentModal" element={<PaymentModal />} />
						<Route path="cart-detail/:cartId" element={<CartDetails />} />
						<Route path="payment-info/:atId" element={<Index />} />
						<Route
							path="showroom"
							element={
								<Protected roles={["Artist"]}>
									<Showroom />
								</Protected>
							}
						/>
						<Route
							path="showroom/upload"
							element={
								<Protected roles={["Artist"]}>
									<UploadArtwork />
								</Protected>
							}
						/>
						<Route
							path="showroom/create-auction/:artId"
							element={
								<Protected roles={["Artist"]}>
									<CreateAuction />
								</Protected>
							}
						/>
						<Route
							path="showroom-detail/:productId"
							element={
								<Protected roles={["Artist"]}>
									<ShowroomDetail />
								</Protected>
							}
						/>
					</Routes>
				</MainContent>
			</ContentContainer>
		</DashboardContainer>
	);
};

export default AdminDashboard;
interface SidebarProps {
	showDrawer: boolean; // Define the expected type for the prop
}

const DashboardContainer = styled.div`
	--dashboard-header-height: ${DASHBOARD_HEADER_HEIGHT};
	position: relative;
	display: flex;
	flex-direction: column;
	height: 100vh;
	overflow-x: clip;
	background: ${color.ivory};
	color: ${color.charcoal};
	font-family: ${font.body};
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

const ContentContainer = styled.div`
	display: flex;
	flex: 1;
	min-height: 0;
	overflow: hidden;
`;

const Sidebar = styled.div<SidebarProps>`
	flex-shrink: 0;
	width: 15.5rem;
	padding: ${space.lg} ${space.md};
	height: 100%;
	overflow-y: auto;
	background: ${color.ivory};
	border-right: 1px solid ${color.border};

	@media (max-width: ${breakpoint.desktop - 1}px) {
		position: fixed;
		top: var(--dashboard-header-height);
		bottom: 0;
		left: ${({ showDrawer }) => (showDrawer ? "0" : "-16rem")};
		z-index: 30;
		height: auto;
		width: 15.5rem;
		background-color: ${color.ivory};
		border-right: 1px solid ${color.border};
		box-shadow: ${({ showDrawer }) => (showDrawer ? shadow.quiet : "none")};
		transition: left 0.3s ease;
		visibility: ${({ showDrawer }) => (showDrawer ? "visible" : "hidden")};
		pointer-events: ${({ showDrawer }) => (showDrawer ? "auto" : "none")};
	}

	&[hidden] {
		display: none;
	}
`;

const Backdrop = styled.div`
	display: none;

	@media (max-width: ${breakpoint.desktop - 1}px) {
		display: block;
		position: fixed;
		top: var(--dashboard-header-height);
		right: 0;
		bottom: 0;
		left: 15.5rem;
		z-index: 20;
		background: rgba(32, 32, 30, 0.28);
		cursor: pointer;
	}
`;

const MainContent = styled.main<{ $scrollLocked?: boolean }>`
	flex: 1;
	min-width: 0;
	padding: ${space.xl};
	overflow-y: ${({ $scrollLocked }) => ($scrollLocked ? "hidden" : "auto")};
	background: ${color.ivory};

	&:focus {
		outline: none;
	}

	&:focus-visible {
		outline: 2px solid ${color.gold};
		outline-offset: -2px;
	}

	@media (max-width: ${breakpoint.desktop - 1}px) {
		padding: ${space.md};
	}
`;
