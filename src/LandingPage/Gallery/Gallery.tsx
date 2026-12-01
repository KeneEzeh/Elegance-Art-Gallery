import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { AGallery, GridCol, GridGap1, GridGap2 } from '../../App.styles';
import Art1 from '../../assets/GalleryImages/Art1.jpeg'
import Art2 from '../../assets/GalleryImages/Art2.jpeg'
import Art3 from '../../assets/GalleryImages/Art3.jpeg'
import Art4 from '../../assets/GalleryImages/Art4.jpeg'
import Art5 from '../../assets/GalleryImages/Art5.jpeg'
import Art6 from '../../assets/GalleryImages/Art6.jpeg'
import Art7 from '../../assets/GalleryImages/Art7.jpeg'
import Button from '../Button';
import { useProductContext } from '../../Service/contextApi/ProductProvider';
import { isAuthenticated } from '../../auth/session';

const fallbackImages = [Art1, Art2, Art3, Art4, Art5, Art6, Art7];

const Gallery = () => {
    const navigate = useNavigate();
    const { products, fetchArtworks } = useProductContext();

    useEffect(() => {
        void fetchArtworks();
    }, [fetchArtworks]);

    const liveImages = products.filter((art) => art.imageUrl).slice(0, 7);
    const slots = liveImages.length > 0
        ? liveImages.map((art) => ({ src: art.imageUrl, alt: art.artName }))
        : fallbackImages.map((src, index) => ({ src, alt: `Gallery artwork ${index + 1}` }));

    const imageAt = (index: number) => slots[index] ?? slots[0];

    const openGallery = () => {
        navigate(isAuthenticated() ? '/dashboard/main' : '/login');
    };

    return (
        <>
            <AGallery>
                <h2>Gallery</h2>
                <GridCol>
                    <GridGap1>
                        <div>
                            <img src={imageAt(0).src} alt={imageAt(0).alt} />
                        </div>
                        <div>
                            <img id="iid" src={imageAt(1).src} alt={imageAt(1).alt} />
                        </div>
                    </GridGap1>
                    <GridGap2>
                        <div>
                            <img src={imageAt(2).src} alt={imageAt(2).alt} />
                        </div>
                        <div>
                            <img src={imageAt(3).src} alt={imageAt(3).alt} />
                        </div>
                    </GridGap2>
                    <GridGap1>
                        <div>
                            <img src={imageAt(4).src} alt={imageAt(4).alt} />
                        </div>
                        <div>
                            <img src={imageAt(5).src} alt={imageAt(5).alt} />
                        </div>
                        <div>
                            <img src={imageAt(6).src} alt={imageAt(6).alt} />
                        </div>
                    </GridGap1>
                </GridCol>
                <Button title="View Full Gallery" onClick={openGallery} />
            </AGallery>
        </>
    )
}

export default Gallery
