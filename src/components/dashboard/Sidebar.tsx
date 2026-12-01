import { dashboardIcon, autionIcon, messageIcon, wishlistIcon, orderIcon, analyticIcon, setting, logout, showroom } from "../../assets/dashboard";
import { NavLink } from "react-router-dom";
import styled from "styled-components";
import { useUserContext } from "../../Service/contextApi/UserProvider";
import { isArtist } from "../../auth/session";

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
	const { showDrawerHandle } = useUserContext();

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
							style={({ isActive }) => ({ backgroundColor: isActive ? "#9fc7fd" : "" })}
							onClick={showDrawerHandle}>
							<img src={nav.icon} alt="dashboardIcon" />
							{nav.name}
						</StyledNavLink>
					);
				})}
			</div>

			<div>
				<SideBarTitle>Others</SideBarTitle>
				{sidebarNavO.map((nav, i) => (
					<StyledNavLink to={nav.link} key={i} style={({ isActive }) => ({ backgroundColor: isActive ? "#9fc7fd" : "" })} onClick={showDrawerHandle}>
						<img src={nav.icon} alt="dashboardIcon" />
						{nav.name}
					</StyledNavLink>
				))}
			</div>
		</>
	);
};

export default SidebarSection;

const SideBarTitle = styled.h3`
	font-size: 16px;
	font-weight: 400;
	color: #98a2b3;
	padding: 10px 0;
`;

// const SidebarItem = styled.div`
// 	padding: 10px;
// 	cursor: pointer;
// 	display: flex;
// 	align-items: center;
// 	gap: 10px;

// 	&:hover {
// 		background: #9fc7fd;
// 		border-radius: 10px;
// 	}
// `;

const StyledNavLink = styled(NavLink)`
	padding: 10px;
	cursor: pointer;
	display: flex;
	align-items: center;
	gap: 10px;
	color: #101828;
	font-size: 18px;
	font-weight: 500;
	text-decoration: none;
	border-radius: 10px;

	i {
		margin-right: 10px;
	}
	&:hover {
		color: #9fc7fd;
	}
`;
