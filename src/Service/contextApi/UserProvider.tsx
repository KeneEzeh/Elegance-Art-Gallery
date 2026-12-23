import React, { createContext, useState, useContext, ReactNode, useEffect, useCallback } from "react";
import { breakpoint } from "../../styles/tokens";

interface Props {
	children: ReactNode;
}
const UserContext = createContext(undefined);

export const useUserContext = () => useContext(UserContext);

const mobileNavQuery = `(max-width: ${breakpoint.desktop - 1}px)`;

export const UserProvider = ({ children }: Props) => {
	const [showDrawer, setShowDrawer] = useState(false);
	const [isMobileNav, setIsMobileNav] = useState(() =>
		typeof window !== "undefined" ? window.matchMedia(mobileNavQuery).matches : false
	);

	const showDrawerHandle = () => {
		setShowDrawer((open) => !open);
	};

	const closeDrawer = useCallback(() => {
		setShowDrawer(false);
	}, []);

	useEffect(() => {
		const media = window.matchMedia(mobileNavQuery);
		const onChange = () => {
			const matches = media.matches;
			setIsMobileNav(matches);
			if (!matches) {
				setShowDrawer(false);
			}
		};

		onChange();
		media.addEventListener("change", onChange);
		return () => media.removeEventListener("change", onChange);
	}, []);

	return (
		<UserContext.Provider value={{ showDrawer, showDrawerHandle, closeDrawer, isMobileNav }}>
			{children}
		</UserContext.Provider>
	);
};
