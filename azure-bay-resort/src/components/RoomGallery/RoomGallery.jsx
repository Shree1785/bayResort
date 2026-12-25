import { useState, useEffect } from "react";
import { createPortal } from "react-dom";

import "./RoomGallery.css";

/* =========================================
   DELUXE OCEAN ROOM IMAGES
========================================= */

import deluxeRoom from "../../assets/images/deluxe-room.jpg";
import deluxeBedroom from "../../assets/images/deluxe-bedroom.jpg";
import deluxeBathroom from "../../assets/images/deluxe-bathroom.jpg";
import deluxeBalcony from "../../assets/images/deluxe-balcony.jpg";
import deluxeOceanView from "../../assets/images/deluxe-ocean-view.jpg";

/* =========================================
   EXECUTIVE SUITE IMAGES
========================================= */

import executiveSuite from "../../assets/images/executive-suite.jpg";
import executiveLivingArea from "../../assets/images/executive-living-area.jpg";
import executiveBedroom from "../../assets/images/executive-bedroom.jpg";
import executiveBathroom from "../../assets/images/executive-bathroom.jpg";
import executiveBalcony from "../../assets/images/executive-balcony.jpg";

/* =========================================
   PRESIDENTIAL VILLA IMAGES
========================================= */

import presidentialVilla from "../../assets/images/presidential-villa.jpg";
import presidentialBedroom from "../../assets/images/presidential-bedroom.jpg";
import presidentialLivingRoom from "../../assets/images/presidential-living-room.jpg";
import presidentialBathroom from "../../assets/images/presidential-bathroom.jpg";
import presidentialPrivatePool from "../../assets/images/presidential-private-pool.jpg";
import presidentialDiningArea from "../../assets/images/presidential-dining-area.jpg";

/* =========================================
   ROOM GALLERY DATA
========================================= */

const roomGalleries = {

  "Deluxe Ocean Room": [
    {
      src: deluxeRoom,
      title: "Room Overview",
    },
    {
      src: deluxeBedroom,
      title: "Luxury Bedroom",
    },
    {
      src: deluxeBathroom,
      title: "Premium Bathroom",
    },
    {
      src: deluxeBalcony,
      title: "Private Balcony",
    },
    {
      src: deluxeOceanView,
      title: "Beautiful Ocean View",
    },
  ],

  "Executive Suite": [
    {
      src: executiveSuite,
      title: "Suite Overview",
    },
    {
      src: executiveLivingArea,
      title: "Luxury Living Area",
    },
    {
      src: executiveBedroom,
      title: "Executive Bedroom",
    },
    {
      src: executiveBathroom,
      title: "Premium Bathroom",
    },
    {
      src: executiveBalcony,
      title: "Private Sea-View Balcony",
    },
  ],

  "Presidential Villa": [
    {
      src: presidentialVilla,
      title: "Villa Overview",
    },
    {
      src: presidentialBedroom,
      title: "Luxury Master Bedroom",
    },
    {
      src: presidentialLivingRoom,
      title: "Luxury Living Room",
    },
    {
      src: presidentialBathroom,
      title: "Premium Bathroom",
    },
    {
      src: presidentialPrivatePool,
      title: "Private Infinity Pool",
    },
    {
      src: presidentialDiningArea,
      title: "Private Dining Area",
    },
  ],

};

/* =========================================
   ROOM GALLERY COMPONENT
========================================= */

const RoomGallery = ({
  roomName,
  fallbackImage,
  availableRooms,
}) => {

  const [currentIndex, setCurrentIndex] =
    useState(0);

  const [isGalleryOpen, setIsGalleryOpen] =
    useState(false);

  const images =
    roomGalleries[roomName] ||
    (fallbackImage
      ? [
          {
            src: fallbackImage,
            title: roomName || "Room Overview",
          },
        ]
      : []);

  const totalImages = images.length;

  const activeIndex =
    currentIndex < totalImages ? currentIndex : 0;

  const currentImage = images[activeIndex];

  /* =========================================
     RESET WHEN ROOM CHANGES
  ========================================= */

  useEffect(() => {

    setCurrentIndex(0);
    setIsGalleryOpen(false);

  }, [roomName]);

  /* =========================================
     IMAGE NAVIGATION
  ========================================= */

  const nextImage = () => {

    if (totalImages < 2) return;

    setCurrentIndex((previous) =>
      (previous + 1) % totalImages
    );

  };

  const previousImage = () => {

    if (totalImages < 2) return;

    setCurrentIndex((previous) =>
      (previous - 1 + totalImages) % totalImages
    );

  };

  /* =========================================
     OPEN AND CLOSE GALLERY
  ========================================= */

  const openGallery = () => {

    setIsGalleryOpen(true);

  };

  const closeGallery = () => {

    setIsGalleryOpen(false);

  };

  /* =========================================
     KEYBOARD NAVIGATION
     AND BODY SCROLL LOCK
  ========================================= */

  useEffect(() => {

    if (!isGalleryOpen) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {

      if (event.key === "Escape") {
        setIsGalleryOpen(false);
      }

      if (event.key === "ArrowRight") {

        setCurrentIndex((previous) =>
          (previous + 1) % totalImages
        );

      }

      if (event.key === "ArrowLeft") {

        setCurrentIndex((previous) =>
          (previous - 1 + totalImages) %
          totalImages
        );

      }

    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {

      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );

    };

  }, [isGalleryOpen, totalImages]);

  if (!currentImage) return null;

  return (

    <>

      {/* =====================================
          ROOM CARD IMAGE SLIDER
      ===================================== */}

      <div className="room-gallery">

        <img
          className="room-gallery-main-image"
          src={currentImage.src}
          alt={`${roomName} - ${currentImage.title}`}
          onClick={openGallery}
          loading="lazy"
        />

        {/* Availability Badge */}

        {availableRooms !== undefined && (

          <span className="room-gallery-availability">

            {availableRooms} Available

          </span>

        )}

        {/* Previous and Next Buttons */}

        {totalImages > 1 && (

          <>

            <button
              type="button"
              className="room-gallery-arrow room-gallery-prev"
              onClick={previousImage}
              aria-label="Previous image"
            >
              &#10094;
            </button>

            <button
              type="button"
              className="room-gallery-arrow room-gallery-next"
              onClick={nextImage}
              aria-label="Next image"
            >
              &#10095;
            </button>

          </>

        )}

        {/* Image Counter */}

        <div className="room-gallery-counter">

          {activeIndex + 1} / {totalImages}

        </div>

        {/* View All Photos Button */}

        <button
          type="button"
          className="room-gallery-view-btn"
          onClick={openGallery}
        >

          <span>▧</span>

          View All Photos

        </button>

        {/* Image Navigation Dots */}

        {totalImages > 1 && (

          <div className="room-gallery-dots">

            {images.map((image, index) => (

              <button
                type="button"
                key={index}
                className={
                  `room-gallery-dot ${
                    activeIndex === index
                      ? "active"
                      : ""
                  }`
                }
                onClick={() =>
                  setCurrentIndex(index)
                }
                aria-label={`View ${image.title}`}
                aria-current={
                  activeIndex === index
                    ? "true"
                    : undefined
                }
              />

            ))}

          </div>

        )}

      </div>

      {/* =====================================
          FULL SCREEN PHOTO GALLERY
      ===================================== */}

      {isGalleryOpen && createPortal(

        <div
          className="room-lightbox-overlay"
          onClick={closeGallery}
        >

          <div
            className="room-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${roomName} photo gallery`}
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            {/* Gallery Header */}

            <div className="room-lightbox-header">

              <div>

                <span className="room-lightbox-subtitle">

                  EXPLORE YOUR STAY

                </span>

                <h2>{roomName}</h2>

                <p>
                  Discover every detail of your
                  luxury experience.
                </p>

              </div>

              <button
                type="button"
                className="room-lightbox-close"
                onClick={closeGallery}
                aria-label="Close photo gallery"
                autoFocus
              >

                &times;

              </button>

            </div>

            {/* Main Gallery Image */}

            <div className="room-lightbox-image-wrapper">

              <img
                className="room-lightbox-image"
                src={currentImage.src}
                alt={currentImage.title}
              />

              {totalImages > 1 && (

                <>

                  <button
                    type="button"
                    className="room-lightbox-arrow room-lightbox-prev"
                    onClick={previousImage}
                    aria-label="Previous image"
                  >

                    &#10094;

                  </button>

                  <button
                    type="button"
                    className="room-lightbox-arrow room-lightbox-next"
                    onClick={nextImage}
                    aria-label="Next image"
                  >

                    &#10095;

                  </button>

                </>

              )}

              <div className="room-lightbox-counter">

                {activeIndex + 1} / {totalImages}

              </div>

            </div>

            {/* Image Title */}

            <div className="room-lightbox-caption">

              <h3>{currentImage.title}</h3>

              <span>

                {activeIndex + 1} of {totalImages} Photos

              </span>

            </div>

            {/* Clickable Thumbnails */}

            <div className="room-lightbox-thumbnails">

              {images.map((image, index) => (

                <button
                  type="button"
                  key={index}
                  className={
                    `room-lightbox-thumbnail ${
                      activeIndex === index
                        ? "active"
                        : ""
                    }`
                  }
                  onClick={() =>
                    setCurrentIndex(index)
                  }
                  aria-label={`View ${image.title}`}
                  aria-current={
                    activeIndex === index
                      ? "true"
                      : undefined
                  }
                >

                  <img
                    src={image.src}
                    alt={image.title}
                    loading="lazy"
                  />

                  <span>{image.title}</span>

                </button>

              ))}

            </div>

            <p className="room-lightbox-note">

              Illustrative room images for
              demonstration purposes.

            </p>

          </div>

        </div>,

        document.body

      )}

    </>

  );

};

export default RoomGallery;