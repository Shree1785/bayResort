import "./GalleryDetails.css";

import { useState } from "react";

import Navbar from "../components/Navbar/Navbar";
import Lightbox from "../components/Gallery/Lightbox";

import gallery1 from "../assets/images/gallery1.jpg";
import gallery2 from "../assets/images/gallery2.jpg";
import gallery3 from "../assets/images/gallery3.jpg";
import gallery4 from "../assets/images/gallery4.jpg";
import gallery5 from "../assets/images/gallery5.jpg";
import gallery6 from "../assets/images/gallery6.jpg";

const galleryImages = [
  {
    image: gallery1,
    title: "Azure Bay Resort",
    category: "RESORT",
  },
  {
    image: gallery2,
    title: "Luxury Accommodation",
    category: "ROOMS",
  },
  {
    image: gallery3,
    title: "Tropical Escape",
    category: "EXPERIENCE",
  },
  {
    image: gallery4,
    title: "Relax & Reconnect",
    category: "WELLNESS",
  },
  {
    image: gallery5,
    title: "Beautiful Moments",
    category: "LIFESTYLE",
  },
  {
    image: gallery6,
    title: "Unforgettable Evenings",
    category: "RESORT",
  },
];

const GalleryDetails = () => {

  const [currentIndex, setCurrentIndex] = useState(null);

  const openLightbox = (index) => {
    setCurrentIndex(index);
  };

  const closeLightbox = () => {
    setCurrentIndex(null);
  };

  const nextImage = () => {
    setCurrentIndex(
      (prev) => (prev + 1) % galleryImages.length
    );
  };

  const prevImage = () => {
    setCurrentIndex(
      (prev) =>
        prev === 0
          ? galleryImages.length - 1
          : prev - 1
    );
  };

  return (
    <>
      {/* =========================================
          NAVBAR
      ========================================= */}

      <Navbar />


      {/* =========================================
          HERO
      ========================================= */}

      <section className="gallery-details-hero">

        <div className="gallery-details-hero-image">

          <img
            src={gallery1}
            alt="Azure Bay Resort"
          />

        </div>


        <div className="gallery-details-overlay">

          <div className="gallery-details-hero-content">

            <span>
              AZURE BAY RESORT
            </span>

            <h1>
              Discover
              <br />
              Our World
            </h1>

            <p>
              Explore the beauty, elegance and unforgettable
              experiences that make Azure Bay truly special.
            </p>

          </div>

        </div>

      </section>


      {/* =========================================
          INTRODUCTION
      ========================================= */}

      <section className="gallery-introduction">

        <div className="gallery-intro-content">

          <span className="gallery-section-label">
            THE AZURE BAY COLLECTION
          </span>

          <h2>
            Moments Worth
            <br />
            Remembering
          </h2>

          <p>
            Every corner of Azure Bay Resort has been thoughtfully
            designed to create beautiful experiences and lasting memories.
          </p>

          <p>
            Explore our collection of photographs and discover
            luxurious spaces, breathtaking surroundings and moments
            created for you.
          </p>

        </div>


        <div className="gallery-intro-highlight">

          <div>
            <strong>01</strong>
            <span>Luxury</span>
          </div>

          <div>
            <strong>02</strong>
            <span>Nature</span>
          </div>

          <div>
            <strong>03</strong>
            <span>Experiences</span>
          </div>

          <div>
            <strong>04</strong>
            <span>Memories</span>
          </div>

        </div>

      </section>


      {/* =========================================
          GALLERY GRID
      ========================================= */}

      <section className="gallery-details-grid-section">

        <div className="gallery-details-heading">

          <span>
            EXPLORE AZURE BAY
          </span>

          <h2>
            A Glimpse Into
            <br />
            Your Next Escape
          </h2>

          <p>
            Click on any image to explore it in full view.
          </p>

        </div>


        <div className="gallery-details-grid">

          {galleryImages.map((item, index) => (

            <div
              className={`gallery-details-card gallery-card-${index + 1}`}
              key={index}
              onClick={() => openLightbox(index)}
            >

              <img
                src={item.image}
                alt={item.title}
              />


              <div className="gallery-details-card-overlay">

                <span>
                  {item.category}
                </span>

                <h3>
                  {item.title}
                </h3>

                <div className="gallery-view-icon">
                  +
                </div>

              </div>

            </div>

          ))}

        </div>

      </section>


      {/* =========================================
          EXPERIENCE CTA
      ========================================= */}

      <section className="gallery-experience-cta">

        <div className="gallery-experience-content">

          <span>
            EXPERIENCE AZURE BAY
          </span>

          <h2>
            Come Create
            <br />
            Your Own Memories
          </h2>

          <p>
            Beautiful places are meant to be experienced.
            Discover Azure Bay Resort and create moments
            worth remembering.
          </p>

          <button
            onClick={() => {
              window.location.href = "/#rooms";
            }}
          >
            EXPLORE OUR ROOMS
          </button>

        </div>

      </section>


      {/* =========================================
          LIGHTBOX
      ========================================= */}

      {currentIndex !== null && (

        <Lightbox
          image={galleryImages[currentIndex].image}
          onClose={closeLightbox}
          onNext={nextImage}
          onPrev={prevImage}
        />

      )}

    </>
  );
};

export default GalleryDetails;