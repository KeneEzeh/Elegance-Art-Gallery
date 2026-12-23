import { useEffect, useState } from "react";
import { GalleryTile } from "./helper/Card";
import {
	ArtistGrid,
	CategoryGrid,
	EmptyHint,
	GalleryPage,
	GallerySection,
	GallerySectionTitle,
	LoadingFrame,
	LoadingGrid,
	PageIntro,
	VisuallyHidden,
	PageLead,
	PageTitle,
	StatusHint,
} from "./helper/styles";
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

const artistLabel = (artist: { [key: string]: string | number }): string => {
	const first = typeof artist.firstname === "string" ? artist.firstname.trim() : "";
	const last = typeof artist.surname === "string" ? artist.surname.trim() : "";
	return [first, last].filter(Boolean).join(" ");
};

const artistImage = (artist: { [key: string]: string | number }): string => {
	return typeof artist.profilePic === "string" ? artist.profilePic : "";
};

type ArtistStatus = "loading" | "ready" | "error";

const Main = () => {
	const { artists, fetchArtists } = useProductContext();
	const [artistStatus, setArtistStatus] = useState<ArtistStatus>("loading");

	useEffect(() => {
		let cancelled = false;
		setArtistStatus("loading");

		void fetchArtists()
			.then(() => {
				if (!cancelled) {
					setArtistStatus("ready");
				}
			})
			.catch(() => {
				if (!cancelled) {
					setArtistStatus("error");
				}
			});

		return () => {
			cancelled = true;
		};
	}, [fetchArtists]);

	return (
		<GalleryPage>
			<PageIntro>
				<PageTitle>The Gallery</PageTitle>
				<PageLead>Explore artworks by category and discover the artists behind them.</PageLead>
			</PageIntro>

			<GallerySection aria-labelledby="gallery-categories-heading">
				<GallerySectionTitle id="gallery-categories-heading">Art Categories</GallerySectionTitle>
				<CategoryGrid>
					{categories.map((cat) => (
						<GalleryTile
							key={cat.name}
							image={cat.img}
							title={cat.name}
							to={`/dashboard/artList/${cat.name}`}
							variant="category"
						/>
					))}
				</CategoryGrid>
			</GallerySection>

			<GallerySection aria-labelledby="gallery-artists-heading">
				<GallerySectionTitle id="gallery-artists-heading">Artists</GallerySectionTitle>
				{artistStatus === "loading" ? (
					<LoadingGrid aria-busy="true" aria-live="polite">
						<VisuallyHidden>Loading artists.</VisuallyHidden>
						<LoadingFrame aria-hidden="true" />
						<LoadingFrame aria-hidden="true" />
						<LoadingFrame aria-hidden="true" />
					</LoadingGrid>
				) : artistStatus === "error" ? (
					<StatusHint role="status">Unable to load artists.</StatusHint>
				) : artists.length === 0 ? (
					<EmptyHint>No artists to show yet.</EmptyHint>
				) : (
					<ArtistGrid>
						{artists.map((artist, index) => (
							<GalleryTile
								key={typeof artist.id === "string" ? artist.id : index}
								image={artistImage(artist)}
								title={artistLabel(artist)}
								variant="portrait"
							/>
						))}
					</ArtistGrid>
				)}
			</GallerySection>
		</GalleryPage>
	);
};

export default Main;
