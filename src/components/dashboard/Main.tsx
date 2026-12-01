import { useEffect } from "react";
import { Card } from "./helper/Card";
import { useNavigate } from "react-router-dom";
import { ArtistSection, ContentSection, FeaturedSection } from "./helper/styles";
import { landscape, portrait, ancient, modern, oilAndCanvas, penAndInk, nature, digitalPainting } from "../../assets/dashboard/category/index";
import { useProductContext } from "../../Service/contextApi/ProductProvider";

const categories = [
	{ name: "Landscape", img: landscape },
	{ name: "Portrait", img: portrait },
	{ name: "Ancient", img: ancient },
	{ name: "Modern", img: modern },
	{ name: "Oil on Canvas", img: oilAndCanvas },
	{ name: "Pen and Ink", img: penAndInk },
	{ name: "Nature", img: nature },
	{ name: "Digital Paint", img: digitalPainting },
];

const Main = () => {
	const { artists, fetchArtists } = useProductContext();
	const navigate = useNavigate();

	useEffect(() => {
		void fetchArtists();
	}, [fetchArtists]);

	const getArts = (name: string) => {
		navigate(`/dashboard/artList/${name}`);
	};

	return (
		<>
			<ContentSection>
				<h3>Art Categories</h3>
				<FeaturedSection>
					{categories.map((cat, index) => (
						<Card key={index} image={cat.img} title={cat.name} onClick={() => getArts(cat.name)} />
					))}
				</FeaturedSection>
			</ContentSection>

			<ContentSection>
				<h3>Popular Artists</h3>
				<ArtistSection>
					{artists.length > 0 &&
						artists.map((artist, index) => <Card key={index} image={artist.profilePic as string} title={artist.firstname as string} />)}
				</ArtistSection>
			</ContentSection>
		</>
	);
};

export default Main;
