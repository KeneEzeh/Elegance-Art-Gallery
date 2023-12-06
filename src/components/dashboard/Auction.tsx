import React, { useState, useContext, useEffect } from "react";
import { ContentSection, FeaturedSection } from "./helper/styles";
import { Art, AuctionCard, LiveAuctionCard, UpcomingAuctionCard } from "./helper/Card";
import { calendar, time } from "../../assets/dashboard";
import { timeDiff } from "./utils";
import { ProductContext } from "../../Service/contextApi/ProductProvider";
import { useNavigate } from "react-router-dom";
import loadingA from "../../assets/dashboard/loadingA.svg";


const Auction = () => {
  const { liveArtwork, upcomingArtwork, fetchLiveArtworks,fetchUpcomingArtworks, loadAuction } = useContext(ProductContext);
  const navigate = useNavigate();

useEffect(() => {
  let isMounted = true;
		if (isMounted) {
      fetchLiveArtworks();
      fetchUpcomingArtworks();
		}

		return () => {
			isMounted = false;
		};
},[])

  const bidArtwork = (artId: number) => {
    navigate(`/dashboard/bid/${artId}`);
  };

  return (
    <>
      <ContentSection>
        <h3>Live Auction</h3>
        {loadAuction && <img src={loadingA} alt="loading" style={{ margin: "20px auto", display: "block" }} />}
				{!loadAuction && liveArtwork.length === 0 && <p style={{ margin: "20px 0", textAlign: "center" }}>No record found</p>}
        <FeaturedSection>
          {liveArtwork.length > 0 && liveArtwork.map((artwork:any, index: number) => (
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



      <ContentSection>
        <h3>Upcoming Auction</h3>
        <FeaturedSection>
					{upcomingArtwork.length > 0 && upcomingArtwork.map((art: any, index: any) => (
						<AuctionCard key={index} data={art} />
					))}
				</FeaturedSection>
      </ContentSection> 
    </>
  );
};

export default Auction;
