import { useEffect } from "react";
import { Navigate } from "react-router-dom";
import axios from "../Service/axios";
import { clearSession } from "./session";

const Logout = () => {
	useEffect(() => {
		void axios.post("/users/logout").catch(() => undefined);
		clearSession();
	}, []);

	return <Navigate to="/" replace />;
};

export default Logout;
