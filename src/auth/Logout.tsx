import React, { useEffect } from "react";
import { Navigate } from "react-router-dom";
import axios from "../Service/axios";

type Props = {
	children: string | JSX.Element | JSX.Element[];
};

const Logout = () => {
    useEffect(() => {
        axios.post("/users/logout");
    },[]);
	
		return <Navigate to="/" replace />;
};

export default Logout;