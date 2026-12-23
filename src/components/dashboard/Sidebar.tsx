import { dashboardIcon, autionIcon, messageIcon, wishlistIcon, orderIcon, analyticIcon, setting, logout, showroom } from "../../assets/dashboard";
import { NavLink } from "react-router-dom";
import styled from "styled-components";
import { useUserContext } from "../../Service/contextApi/UserProvider";
import { isArtist } from "../../auth/session";
import { color, font, radius, space } from "../../styles/tokens";

type Name = {
	name: string;
	link: string;
	icon: string;
};
// Dashboard navbar list
const sidebarNav: Name[] = [
	{ name: "Dashboard", link: "/dashboard/main", icon: dashboardIcon },
	{ name: "Auction", link: "/dashboard/auction", icon: autionIcon },
	{ name: "My Cart", link: "/dashboard/wishlist", icon: wishlistIcon },
	{ name: "Showroom", link: "/dashboard/showroom", icon: showroom },
	{ name: "Orders", link: "/dashboard/order", icon: orderIcon },
	{ name: "Notifications", link: "/dashboard/message", icon: messageIcon },
	{ name: "Analytics", link: "/dashboard/analytics", icon: analyticIcon },
];
const sidebarNavO: Name[] = [
	{ name: "Settings", link: "/dashboard/setting", icon: setting },
	{ name: "Logout", link: "/dashboard/logout", icon: logout },
];

const SidebarSection = () => {
	const { closeDrawer, isMobileNav, showDrawer } = useUserContext();
	const linksInert = Boolean(isMobileNav && !showDrawer);

	return (
		<>
			<div style={{ padding: "20px 0" }}>
				<SideBarTitle>Overview</SideBarTitle>
				{sidebarNav.map((nav, i) => {
					if (!isArtist() && nav.name === "Showroom") {
						return null; // Skip Showroom
					}

					return (
						<StyledNavLink
							to={nav.link}
							key={i}
							tabIndex={linksInert ? -1 : undefined}
							onClick={closeDrawer}>
							<img src={nav.icon} alt="" aria-hidden="true" />
							{nav.name}
						</StyledNavLink>
					);
				})}
			</div>

			<div>
				<SideBarTitle>Others</SideBarTitle>
				{sidebarNavO.map((nav, i) => (
					<StyledNavLink
						to={nav.link}
						key={i}
						tabIndex={linksInert ? -1 : undefined}
						onClick={closeDrawer}>
						<img src={nav.icon} alt="" aria-hidden="true" />
						{nav.name}
					</StyledNavLink>
				))}
			</div>
		</>
	);
};

export default SidebarSection;

const SideBarTitle = styled.h3`
	font-family: ${font.body};
	font-size: ${font.size.xs};
	font-weight: ${font.weight.medium};
	letter-spacing: 0.08em;
	text-transform: uppercase;
	color: ${color.muted};
	padding: ${space.sm} ${space.sm} ${space.md};
`;

const StyledNavLink = styled(NavLink)`
	padding: ${space.sm} ${space.md};
	cursor: pointer;
	display: flex;
	align-items: center;
	gap: ${space.md};
	color: ${color.charcoal};
	font-family: ${font.body};
	font-size: ${font.size.md};
	font-weight: ${font.weight.medium};
	text-decoration: none;
	border-radius: ${radius.md};
	border-left: 2px solid transparent;
	margin-bottom: ${space.xs};

	img {
		width: 1.25rem;
		height: 1.25rem;
		flex-shrink: 0;
		opacity: 0.85;
	}

	&:hover {
		background: ${color.mat};
		color: ${color.charcoal};
	}

	&:focus-visible {
		outline: 2px solid ${color.gold};
		outline-offset: 2px;
	}

	&.active {
		background: ${color.mat};
		color: ${color.charcoal};
		border-left-color: ${color.gold};
		font-weight: ${font.weight.semibold};

		img {
			opacity: 1;
		}
	}
`;
