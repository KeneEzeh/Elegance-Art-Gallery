import React, { useContext } from "react";
import styled from "styled-components";
import { loveIcon, marisPic, arrowLeft } from "../../assets/dashboard";
import artist1 from "../../assets/dashboard/pics/artist1.png";

import { Link, useParams } from "react-router-dom";
import { ProfileAvatar, FlexIcon } from "./helper/styles";
import BidForm from "./BidForm";
import { ProductContext } from "../../Service/contextApi/ProductProvider";
import { toast } from "react-toastify";

const Bid = () => {
	const { liveArtwork } = useContext(ProductContext);
	const { productId } = useParams();

	console.log("bid live", liveArtwork);
	console.log("bid id", productId);

	const data = liveArtwork.find((p) => p.id === productId);

	if (!data) {
		toast.error("Artwork not found");
	}

	console.log("clickedAuction", data);

	const { startingPrice, currentPrice, startDate, endDate, bidders, artwork } = data;
	const { artName, price, imageUrl, artist, likes, description, category } = artwork;
	const { address, firstname, surname } = artist;

	return (
		<div>
			<Link to="/dashboard/auction">
				<img src={arrowLeft} alt="" style={{ margin: "10px 20px", cursor: "pointer" }} />
			</Link>
			<DetailContainer>
				<DetailInfo>
					<img src={imageUrl} alt="" />
					<BidForm price={price} />
				</DetailInfo>
				<DetailInfo>
					<FlexIcon>
						<img src={loveIcon} alt="Love icon" />
						<span>{likes}</span>
					</FlexIcon>
					<h3>{artName}</h3>
					<p>{description}</p>
					<Table>
						<tr>
							<TableHeader>Artist</TableHeader>
							<TableHeader>Location</TableHeader>
							<TableHeader>Category</TableHeader>
						</tr>
						<tr>
							<td style={{ display: "flex", alignItems: "center", gap: "5px" }}>
								<ProfileAvatar src={marisPic} alt="Profile" />
								<span>{firstname}</span>
							</td>
							<td>{address}</td>
							<td>{category}</td>
						</tr>
					</Table>
					<div>
						<h3 style={{ color: "#888888" }}>Bids</h3>
						<BidsDiv>
							<EachBid>
								<ProfileAvatar src={artist1} alt="Profile" />
								<div style={{ display: "flex", alignItems: "end", gap: "10px" }}>
									<span style={{ color: "#888888" }}>
										Bid <br /> by
									</span>
									<span>
										N6,000 <br /> Idy
									</span>
									<span style={{ color: "#888888" }}>13:25</span>
								</div>
							</EachBid>
						</BidsDiv>
					</div>
				</DetailInfo>
			</DetailContainer>
		</div>
	);
};

export default Bid;

const DetailContainer = styled.div`
	display: flex;
	justify-content: space-between;
	margin: 20px;
	gap: 30px;

	@media (max-width: 768px) {
		flex-direction: column;
	}
`;

const DetailInfo = styled.div`
	display: flex;
	flex-direction: column;
	gap: 20px;
	/* flex: 1; */
	width: 50%;

	p {
		color: #4f4f4f;
	}
`;

const Table = styled.table`
	margin: 20px 0;
`;

const TableHeader = styled.th`
	text-align: left;
	padding: 5px 0;
	color: #888888;
`;

const BidsDiv = styled.div`
	margin: 20px 0;
`;

const EachBid = styled.div`
	display: flex;
	gap: 5px;
	align-items: center;
	text-align: center;
`;
