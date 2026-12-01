import { useEffect } from "react";
import { Art, ArtCard, AuctionCard, IAuction } from "./helper/Card";
import { useNavigate, useParams } from "react-router-dom";
import { ContentSection, FeaturedSection } from "./helper/styles";
import { useProductContext } from "../../Service/contextApi/ProductProvider";
import { toast } from "react-toastify";
import styled from "styled-components";
import loadingA from "../../assets/dashboard/loadingA.svg";
import { addToCart } from "../../api/cart";
import { isSoldOut } from "./utils/edition";
import { isAxiosError } from "axios";

const ArtList = () => {
	const { products, allAuctions, fetchArtworks, fetchAllAuctions, catalogLoading } = useProductContext();
	const { name } = useParams();
	const navigate = useNavigate();

	useEffect(() => {
		void fetchArtworks();
		void fetchAllAuctions();
	}, [fetchArtworks, fetchAllAuctions]);

	const allproducts = products.filter((p) => p.category === name);
	const auctionBycategory = allAuctions.filter((p) => p.artwork?.category === name);

	const artworkOnSale = allproducts.filter((p: Art) => p.artClass === "Sale");
	console.log("artworkOnSale", artworkOnSale);
	// const artworkOnAuction = allproducts.filter((p: any) => p.artClass === "Auction");

	const getArtDetails = (artId: string) => {
		navigate(`/dashboard/detail/${artId}`);
	};

	const addToCartHandler = async (art: Art) => {
		if (isSoldOut(art)) {
			toast.error("This edition is sold out");
			return;
		}
		try {
			await addToCart(art.id);
			toast.success("Art added to cart");
		} catch (error) {
			if (isAxiosError(error) && error.response?.data?.error) {
				toast.error(error.response.data.error);
				return;
			}
			toast.error("Unable to add art to cart");
		}
	};

	if (catalogLoading && products.length === 0) {
		return <img src={loadingA} alt="loading" style={{ margin: "20px auto", display: "block" }} />;
	}

	return (
		<>
			<ContentSection>
				<Title>{name} Art on Sale</Title>
				{artworkOnSale.length === 0 && <p style={{ margin: "20px 0", textAlign: "center" }}>No record found</p>}
				<FeaturedSection>
					{artworkOnSale.map((art: Art, index) => (
						<ArtCard key={index} data={art} showCart={true} viewDetail={() => getArtDetails(art.id)} addToCart={() => addToCartHandler(art)} />
					))}
				</FeaturedSection>
			</ContentSection>

			<ContentSection>
				<Title>Auctions</Title>
				{auctionBycategory.length === 0 && <p style={{ margin: "20px 0", textAlign: "center" }}>No record found</p>}{" "}
				<FeaturedSection>
					{auctionBycategory.map((art: IAuction, index: number) => (
						<AuctionCard key={index} data={art} />
					))}
				</FeaturedSection>
			</ContentSection>

			{/* <ContentSection>
				<Title>Popular Abstract Artists</Title>
				<ArtistSection>
					{artists.map((cat, index) => (
						<Card key={index} image={cat.img} title={cat.name} />
					))}
				</ArtistSection>
			</ContentSection> */}
		</>
	);
};

export default ArtList;

const Title = styled.h3`
	padding-bottom: 20px;
	font-weight: bolder;
`;
