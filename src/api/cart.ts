import axios from "../Service/axios";
import { Art } from "../components/dashboard/helper/Card";

export const fetchCart = async (): Promise<Art[]> => {
	const response = await axios.get("/cart");
	return response.data.data ?? [];
};

export const addToCart = async (artworkId: string): Promise<Art[]> => {
	const response = await axios.post(`/cart/${artworkId}`);
	return response.data.data ?? [];
};

export const removeFromCart = async (artworkId: string): Promise<Art[]> => {
	const response = await axios.delete(`/cart/${artworkId}`);
	return response.data.data ?? [];
};
