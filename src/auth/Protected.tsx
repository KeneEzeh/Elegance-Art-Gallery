import { Navigate, useLocation } from "react-router-dom";
import { getRole, isAuthenticated } from "./session";

type Props = {
	children: JSX.Element;
	roles?: string[];
};

const Protected = ({ children, roles }: Props) => {
	const location = useLocation();

	if (!isAuthenticated()) {
		return <Navigate to="/login" replace state={{ from: location }} />;
	}

	if (roles?.length && !roles.includes(getRole() ?? "")) {
		return <Navigate to="/dashboard/main" replace />;
	}

	return children;
};

export default Protected;
