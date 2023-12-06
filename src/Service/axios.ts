import axios from "axios";

const BASE_URL = "https://eag-vkis.onrender.com";

export default axios.create({
	baseURL: BASE_URL,
	headers: {
		"Content-type": "application/json",
		Authorization: `Bearer ${localStorage.getItem("token")}`,
	},
});
