import React from "react";
import { marisPic } from "../../assets/dashboard";
import styled from "styled-components";
import { numberWithCommas } from "./utils";

const BidForm = ({ price }: { price: number }) => {
	return (
		<BidContainer>
			<BidSummary>
				<div>
					<h3>Last Bid</h3>
					<h4>
						N <span style={{ fontSize: "24px", color: "#EB5757" }}>{numberWithCommas(price)}</span> <Avatar src={marisPic} alt="Profile" />
					</h4>
				</div>
				<div>
					<h3>Next Bid</h3>
					<h4>
						N <span style={{ fontSize: "24px", color: "#27AE60" }}>12,000</span>
					</h4>
				</div>
			</BidSummary>
			<div>
				<BidArea>
					<CalBtn>-</CalBtn>
					<div>
						<h3>Your Bid</h3>
						<h4>
							N <span style={{ fontSize: "24px" }}>12,000</span>
						</h4>
					</div>
					<CalBtn>+</CalBtn>
				</BidArea>
				<p style={{ fontSize: "12px", color: "#98A2B3" }}>Each increase in N1,000</p>
			</div>
			<BidBtn>
				<span style={{ fontSize: "18px" }}>Take bid</span> <span style={{ fontSize: "12px" }}>N</span>12,000
			</BidBtn>
		</BidContainer>
	);
};

export default BidForm;

const BidContainer = styled.div`
	text-align: center;
	font-family: "Montserrat";
	display: flex;
	flex-direction: column;
	gap: 20px;
`;

const Avatar = styled.img`
	width: 15px;
	height: 15px;
	border-radius: 50%;
`;

const BidSummary = styled.div`
	display: flex;
	font-family: "Montserrat";
	justify-content: center;
	gap: 150px;

	h3 {
		font-size: 16px;
		color: #4f4f4f;
	}
	h4 {
		font-weight: 500;
		font-size: 12px;
	}

	@media (max-width: 768px) {
		gap: 100px;
	}
`;

const BidArea = styled.div`
	display: flex;
	justify-content: center;
	align-items: center;
	gap: 20px;
	margin-bottom: 10px;

	h3 {
		font-size: 16px;
		color: #4f4f4f;
	}
`;

const CalBtn = styled.button`
	width: 30px;
	height: 30px;
	padding: 5px;
	border-radius: 6px;
	border: 0.5px solid #000000;
	cursor: pointer;
`;

const BidBtn = styled.button`
	width: 100%;
	padding: 15px 50px;
	border-radius: 16px;
	background-color: #0000cd;
	border: 2px solid #9fc7fd;
	color: #ffffff;
	font-weight: 500;
	font-size: 24px;
	letter-spacing: 2px;
	cursor: pointer;
`;
