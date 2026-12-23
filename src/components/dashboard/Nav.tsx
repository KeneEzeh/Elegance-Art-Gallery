import React, { useState } from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";
import { useUserContext } from "../../Service/contextApi/UserProvider";
import { notification, logo, dp } from "../../assets/dashboard";
import { FaTimes, FaBars } from "react-icons/fa";
import SearchInput from "./helper/Search";
import NotificationModal from "./NotificatinModal";
import { breakpoint, color, font, shadow, space } from "../../styles/tokens";

const Nav = () => {
  const localName = localStorage.getItem("username");
  const pic = localStorage.getItem("profilePic");
  const { showDrawer, showDrawerHandle } = useUserContext();
  const [modal, setModal] = useState(false);

  const toggleModal = () => {
    setModal(!modal);
    document.body.classList.toggle("active-modal");
  };

  const closeModal = () => {
    setModal(false);
  };

  return (
    <>
     <Navbar>
      <Hamburger
        id="dashboard-menu-toggle"
        type="button"
        aria-expanded={showDrawer}
        aria-controls="dashboard-sidebar"
        aria-label={showDrawer ? "Close menu" : "Open menu"}
        onClick={showDrawerHandle}
      >
        {showDrawer ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
      </Hamburger>
      <Logo to="/dashboard/main">
        <img src={logo} alt="Artistic Elegance Gallery" height="100%" width="100%" />
      </Logo>
      <SearchInput />
      <Profile>
        <NotificationButton type="button" onClick={toggleModal} aria-label="Notifications">
          <img src={notification} alt="" aria-hidden="true" />
        </NotificationButton>
        <ProfileLink to="/dashboard/setting" aria-label={localName ? `${localName}, settings` : "Settings"}>
          <ProfileAvatar src={pic !== "null" ? pic : dp} alt="" />
          <ProfileSpan>{localName}</ProfileSpan>
        </ProfileLink>
      </Profile>

    </Navbar>
          {modal && <NotificationModal onClose={closeModal} />}

    </>

  );
};

export default Nav;

const Navbar = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: ${space.md};
  min-height: var(--dashboard-header-height, 4.5rem);
  padding: 0 ${space.xl} 0 ${space.lg};
  background: ${color.ivory};
  color: ${color.charcoal};
  border-bottom: 1px solid ${color.border};
  box-shadow: ${shadow.quiet};
  position: sticky;
  top: 0;
  z-index: 40;
  width: 100%;
  flex-shrink: 0;
  font-family: ${font.body};

  @media (max-width: ${breakpoint.desktop - 1}px) {
    padding: 0 ${space.lg};
  }
`;

const Hamburger = styled.button`
  display: none;
  align-items: center;
  justify-content: center;
  margin: 0;
  padding: ${space.sm};
  border: 1px solid transparent;
  background: transparent;
  color: ${color.charcoal};
  font-size: 1.5rem;
  line-height: 1;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${color.gold};
    outline-offset: 2px;
  }

  @media (max-width: ${breakpoint.desktop - 1}px) {
    display: flex;
  }
`;

const Logo = styled(Link)`
  display: block;
  width: 7.5rem;
  height: 2.25rem;
  flex-shrink: 0;
  text-decoration: none;

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  &:focus-visible {
    outline: 2px solid ${color.gold};
    outline-offset: 2px;
  }

  @media (max-width: ${breakpoint.desktop - 1}px) {
    display: none;
  }
`;

const Profile = styled.div`
  display: flex;
  align-items: center;
  gap: ${space.md};
  flex-shrink: 0;
`;

const NotificationButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0;
  padding: ${space.xs};
  border: 1px solid transparent;
  background: transparent;
  cursor: pointer;

  img {
    display: block;
    width: 1.5rem;
    height: 1.5rem;
  }

  &:focus-visible {
    outline: 2px solid ${color.gold};
    outline-offset: 2px;
  }
`;

const ProfileLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: ${space.sm};
  text-decoration: none;
  color: ${color.charcoal};
  font-family: ${font.body};

  &:focus-visible {
    outline: 2px solid ${color.gold};
    outline-offset: 2px;
  }
`;

const ProfileSpan = styled.span`
  display: block;
  font-size: ${font.size.sm};
  font-weight: ${font.weight.medium};
  @media (max-width: ${breakpoint.desktop - 1}px) {
    display: none;
  }
`;

const ProfileAvatar = styled.img`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid ${color.border};
  object-fit: cover;
`;
