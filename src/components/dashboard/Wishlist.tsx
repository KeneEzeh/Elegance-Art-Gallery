import { useEffect, useState } from "react";
import { ContentSection, FeaturedSection } from "./helper/styles";
import { Art, CartCard } from "./helper/Card";
import { useNavigate } from "react-router-dom";
import { fetchCart } from "../../api/cart";
import { useUnresolvedPaymentRecovery } from "../../payments/useUnresolvedPaymentRecovery";
import UnresolvedPaymentRecovery from "./UnresolvedPaymentRecovery";
import loadingA from "../../assets/dashboard/loadingA.svg";

const Wishlist = () => {
	const navigate = useNavigate();
	const { unresolved, storageUnavailable, checkoutBusy, handleCheckPaymentStatus } =
		useUnresolvedPaymentRecovery();
	const [carts, setCarts] = useState<Art[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		fetchCart()
			.then((items) => setCarts(items))
			.catch((error) => {
				console.error("Error fetching cart:", error);
				setCarts([]);
			})
			.finally(() => setLoading(false));
	}, []);

	const artWorks = (artId: string) => {
		navigate(`/dashboard/cart-detail/${artId}`);
	};

	if (loading && !unresolved && !storageUnavailable) {
		return <img src={loadingA} alt="loading" style={{ margin: "20px auto", display: "block" }} />;
	}

	return (
		<>
			<ContentSection>
				<h3>My Cart</h3>
				{unresolved ? (
					<div style={{ margin: "20px 0" }}>
						<UnresolvedPaymentRecovery
							unresolved={unresolved}
							busy={checkoutBusy}
							onCheck={handleCheckPaymentStatus}
						/>
					</div>
				) : storageUnavailable ? (
					<p style={{ margin: "20px 0" }}>
						Payment recovery details could not be read from this browser. Try again without
						starting another payment.
					</p>
				) : null}
				{!loading && carts.length === 0 && (
					<p style={{ margin: "20px 0", textAlign: "center" }}>No record found</p>
				)}
				<FeaturedSection>
					{carts.map((artwork) => (
						<CartCard key={artwork.id} data={artwork} onClick={() => artWorks(artwork.id)} />
					))}
				</FeaturedSection>
			</ContentSection>
		</>
	);
};

export default Wishlist;
