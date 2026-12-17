import "./Gallery.css";
import { useState } from "react";
import Lightbox from "./Lightbox";

import gallery1 from "../../assets/images/gallery1.jpg";
import gallery2 from "../../assets/images/gallery2.jpg";
import gallery3 from "../../assets/images/gallery3.jpg";
import gallery4 from "../../assets/images/gallery4.jpg";
import gallery5 from "../../assets/images/gallery5.jpg";
import gallery6 from "../../assets/images/gallery6.jpg";

const images = [
  gallery1,
  gallery2,
  gallery3,
  gallery4,
  gallery5,
  gallery6,
];

const Gallery = () => {

  const [currentIndex, setCurrentIndex] = useState(null);


  const openLightbox = (index) => {
    setCurrentIndex(index);
  };


  const closeLightbox = () => {
    setCurrentIndex(null);
  };


  const nextImage = () => {
    setCurrentIndex(
      (prev) => (prev + 1) % images.length
    );
  };


  const prevImage = () => {
    setCurrentIndex(
      (prev) =>
        prev === 0
          ? images.length - 1
          : prev - 1
    );
  };


  const handleExploreGallery = () => {
    window.location.href = "/gallery";
  };


  return (
    <section
      id="gallery"
      className="gallery"
      data-aos="fade-up"
      data-aos-duration="1000"
    >

      {/* =========================================
          TITLE
      ========================================= */}

      <div
        className="gallery-title"
        data-aos="fade-up"
        data-aos-delay="100"
      >

        <span>
          LUXURY GALLERY
        </span>

        <div className="gallery-divider"></div>

        <h2>
          Discover Azure Bay Resort
        </h2>

        <p>
          Explore breathtaking spaces, luxurious interiors and unforgettable
          moments captured across our beautiful resort.
        </p>

      </div>


      {/* =========================================
          GALLERY GRID
      ========================================= */}

      <div className="gallery-grid">

        {images.map((image, index) => (

          <div
            className="gallery-card"
            key={index}
            data-aos="zoom-in"
            data-aos-delay={index * 120}
            onClick={() => openLightbox(index)}
          >

            <img
              src={image}
              alt={`Gallery ${index + 1}`}
            />


            <div className="gallery-overlay">

              <h3>
                Azure Bay Resort
              </h3>

              <span>
                View Gallery
              </span>

            </div>

          </div>

        ))}

      </div>


      {/* =========================================
          EXPLORE GALLERY BUTTON
      ========================================= */}

      <div className="gallery-explore">

        <button
          onClick={handleExploreGallery}
        >
          EXPLORE FULL GALLERY
        </button>

      </div>


      {/* =========================================
          LIGHTBOX
      ========================================= */}

      {currentIndex !== null && (

        <Lightbox
          image={images[currentIndex]}
          onClose={closeLightbox}
          onNext={nextImage}
          onPrev={prevImage}
        />

      )}

    </section>
  );
};


export default Gallery;