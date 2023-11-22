import { ContentSection, FeaturedSection } from "./helper/styles";
import { LiveAuctionCard } from "./helper/Card";
import { time } from "../../assets/dashboard";
import { timeDiff } from "./utils";
import { useContext } from "react";
import { ProductContext } from "../../Service/contextApi/ProductProvider";
import { useNavigate } from "react-router-dom";

const Auction = () => {
	const { liveArtwork } = useContext(ProductContext);
	const navigate = useNavigate();

	const bidArtwork = (artId: number) => {
		navigate(`/dashboard/bid/${artId}`);
	};
	return (
		<>
			<ContentSection>
				<h3>Live Auction</h3>
				<FeaturedSection>
					{liveArtwork.map((artwork, index) => (
						<LiveAuctionCard
							key={index}
							data={artwork}
							whichBid="Last Bid"
							textColor="red"
							icon={time}
							time={timeDiff(artwork.bidTime)}
							onClick={() => bidArtwork(artwork.id)}
						/>
					))}
				</FeaturedSection>
			</ContentSection>

			{/* <ContentSection>
				<h3>Upcoming Auction</h3>
				<FeaturedSection>
					{upcomingAuctions.map((artwork, index) => (
						<UpcomingAuctionCard key={index} data={artwork} whichBid="Starting Bid" icon={calendar} time={formatDate(artwork.bidTime)} />
					))}
				</FeaturedSection>
			</ContentSection> */}
		</>
	);
};

export default Auction;
