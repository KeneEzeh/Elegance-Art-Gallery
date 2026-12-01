import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { timeIcon, loveIcon, marisPic, arrowLeft } from "../../assets/dashboard";
import { Link } from "react-router-dom";
import { ProfileAvatar, FlexIcon } from "./helper/styles";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import { formatDate, numberWithCommas } from "./utils";
import { Art } from "./helper/Card";
// import { userEmail, config } from "./Payment/PaymentInfo";
import { useDispatch } from "react-redux";
import { paystackVerify } from "../../api/user";
import { toast } from "react-toastify";
import { usePaystackPayment } from "react-paystack";
import { TbCurrencyNaira } from "react-icons/tb";
import { getEmail, getUserId } from "../../auth/session";
import { getPaystackPublicKey } from "../../config/env";
import { fetchCart, removeFromCart } from "../../api/cart";
import { editionLabel, isSoldOut } from "./utils/edition";
import loadingA from "../../assets/dashboard/loadingA.svg";



export interface Data {
	artwork:string;
	artworkId:string;
	message:string;
	price:number;
	redirecturl:string;
	reference:string;
	status:string;
	trans:string;
	transaction:string;
	trxref:string;
	userEmail:string;
	userId:string;

}
const CartDetails = () => {
	const navigate = useNavigate();
	const dispatch = useDispatch();

	const [miniPrice, setMiniPrice] = useState(0);

// interface Ref {
// 	onSuccess: (reference:Reference) => void
// }


interface Reference {
	message:string;
	redirecturl:string;
	reference:string
	status:string;
	trans:string;
	transaction:string;
	trxref:string;
}



interface Config {
	reference: string;
	email: string;
	amount: number;
	publicKey: string;
}
	const userEmail = getEmail() ?? "";
	const userId = getUserId() ?? "";
	const publicKey = getPaystackPublicKey();
	const config: Config = {
		reference: `${Date.now()}`,
		email: userEmail,
		amount: miniPrice, //Amount is in the country's lowest currency. E.g Kobo, so 20000 kobo = N200
		publicKey,
	};

	const initializePayment = usePaystackPayment(config);

	// const loader = useSelector((state) => state.user.loading)
	// const status = useSelector((state:any) => state.user.payStatus)
	// const { products } = useContext(ProductContext);
	const { cartId } = useParams();

	const [carts, setCarts] = React.useState<Art[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		fetchCart()
			.then((items) => {
				setCarts(items);
				const foundProduct = items.find((p: Art) => p.id === cartId);
				if (foundProduct) {
					setMiniPrice(foundProduct.price * 100);
				}
			})
			.catch((error) => {
				console.error("Error fetching cart:", error);
			})
			.finally(() => setLoading(false));
	}, [cartId]);

	const product = carts.find((p) => p.id === cartId);

	if (loading && !product) {
		return <img src={loadingA} alt="loading" style={{ margin: "20px auto", display: "block" }} />;
	}

	if (!product) {
		return <p>Product not found</p>;
	}

	const { id, artName, price, artist, imageUrl, category, description, createdAt } = product;

		const onSuccess = (ref: Reference) => {
			const reference = ref
			// Implementation for whatever you want to do with reference and after success call.
			console.log("onSuccess...");
			const data: Data = { ...reference, userEmail, price, userId, artworkId: id, artwork:"" };
			try {
				paystackVerify(data, dispatch).then((res) => {
					if (!res) {
						toast.error("Unable to verify payment. Please try again.");
						return;
					}
					if (res.data.error) {
						toast.error(res.data.error);
					}
					if (res.status == 200) {
						void removeFromCart(id).catch(() => undefined);
						toast.success(res.data.message);
						navigate(`/dashboard/payment-info/${id}`);
					}
				});
			} catch (error) {
				console.log(error);
			}
		};

	// you can call this function anything
	const onClose = () => {
		// implementation for  whatever you want to do when the Paystack dialog closed.
		console.log("closed");
	};

	const completeLocalPayment = () => {
		onSuccess({
			message: "Approved",
			redirecturl: `/dashboard/payment-info/${id}`,
			reference: `local-${Date.now()}`,
			status: "success",
			trans: `local-${Date.now()}`,
			transaction: "local",
			trxref: `local-${Date.now()}`,
		});
	};

	const handlePayment = () => {
		if (!userEmail) {
			toast.error("Your account has no email. Log in again.");
			return;
		}
		if (miniPrice < 100) {
			toast.error("Invalid payment amount");
			return;
		}
		if (!publicKey) {
			toast.info("Paystack is not configured; completing a local test payment.");
			completeLocalPayment();
			return;
		}
		try {
			initializePayment(onSuccess as any, onClose);
		} catch (error) {
			console.error("Payment initialization error:", error);
			toast.info("Paystack could not open. Completing a local test payment.");
			completeLocalPayment();
		}
	};

	return (
		<div>
			<Link to="/dashboard/wishlist">
				<img src={arrowLeft} alt="" style={{ margin: "10px 20px", cursor: "pointer" }} />
			</Link>
			<DetailContainer>
				<DetailInfo>
					{/* <div> */}
					<h3>Popular Art</h3>
					<img src={imageUrl} alt="" id="photo" />
					<h4>{artName}</h4>
					{/* </div> */}

					<FlexIcon>
						<img src={timeIcon} alt="Time icon" />
						<span>{formatDate(createdAt)}</span>
					</FlexIcon>
					<h2><TbCurrencyNaira />{numberWithCommas(price)}</h2>
					<p>{editionLabel(product)}</p>
					{isSoldOut(product) ? (
						<button type="button" disabled style={{cursor:"not-allowed",fontSize:"22px",opacity: 0.6}}>Sold out</button>
					) : (
						<button onClick={handlePayment} style={{cursor:"pointer",fontSize:"22px"}}>Buy</button>
					)}
				</DetailInfo>

				<DetailInfo>
					<FlexIcon>
						<img src={loveIcon} alt="Love icon" />
						<span>0</span>
					</FlexIcon>
					<ProfileAvatar src={marisPic} alt="Profile" />
					<h3>{artist.firstname}</h3>
					<h4>Artist</h4>
					<div>
						<p>{description}</p>
					</div>
					<table>
						<tr>
							<TableHeader>Location</TableHeader>
							<TableHeader>Specialized in</TableHeader>
						</tr>
						<tr>
							<td>{artist.address || "Not specified"}</td>
							<td>{category || ""}</td>
						</tr>
					</table>
					<div>
						<h3>More Art</h3>
						{/* <div></div> */}
					</div>
				</DetailInfo>
			</DetailContainer>
		</div>
	);
};

export default CartDetails;

const DetailContainer = styled.div`
	display: flex;
	justify-content: space-between;
	margin: 20px;
	gap: 30px;

	/* display: flex;
 flex-direction: column;
 align-items: center;
 margin: 0 auto;
 width: 80%;
 height: 80vh; */

	@media screen and (max-width: 768px) {
		width: 90%;
	}
`;

const DetailInfo = styled.div`
	display: flex;
	flex-direction: column;
	gap: 20px;
	flex: 1;
	width: 0px;

	/* display: flex;
 justify-content: space-between;
 width: 100%;
 padding: 1rem;
 border-bottom: 1px solid #ddd; */
	button {
		background-color: blue;
		color: white;
		width: Fill (500px);
		height: 46px;
		padding: 13px, 50px;
		border-radius: 16px;
		border: 2px;
		gap: 10px;
	}
	@media (max-width: 768px) {
		/* display: flex; */
		/* flex-direction: column; */
		/* #photo{
            height: 100px;
            width: 500%;
        } */
	}
`;

const TableHeader = styled.th`
	text-align: left;
	padding: 5px 0;
`;
