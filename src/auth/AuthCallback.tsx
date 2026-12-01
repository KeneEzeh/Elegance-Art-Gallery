import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "../Service/axios";
import { getJwtPayload, setSession } from "./session";

const AuthCallback = () => {
	const [params] = useSearchParams();
	const navigate = useNavigate();
	const [status, setStatus] = useState("Signing you in...");
	const started = useRef(false);

	useEffect(() => {
		if (started.current) {
			return;
		}
		started.current = true;

		const token = params.get("token");
		const role = params.get("role") || "User";
		const error = params.get("error");

		if (error || !token) {
			toast.error(error ? decodeURIComponent(error) : "Google sign-in failed");
			navigate("/login", { replace: true });
			return;
		}

		const payload = getJwtPayload(token);
		if (!payload?.id) {
			toast.error("Google sign-in failed");
			navigate("/login", { replace: true });
			return;
		}

		localStorage.setItem("token", token);

		axios
			.get(`/users/get-user/${payload.id}`)
			.then((res) => {
				setSession({
					token,
					role,
					user: res.data.user,
				});
				navigate("/dashboard/main", { replace: true });
			})
			.catch(() => {
				setSession({
					token,
					role,
					user: { id: payload.id },
				});
				setStatus("Signed in. Redirecting...");
				navigate("/dashboard/main", { replace: true });
			});
	}, [navigate, params]);

	return (
		<p style={{ textAlign: "center", marginTop: "80px", fontFamily: "Montserrat" }}>{status}</p>
	);
};

export default AuthCallback;
