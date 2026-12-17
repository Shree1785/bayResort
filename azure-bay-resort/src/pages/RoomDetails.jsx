import "./RoomDetails.css";

import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Navbar from "../components/Navbar/Navbar";
import BookingModal from "../components/BookingModal/BookingModal";

import deluxeRoom from "../assets/images/deluxe-room.jpg";
import executiveSuite from "../assets/images/executive-suite.jpg";
import presidentialVilla from "../assets/images/presidential-villa.jpg";


const roomData = {
  1: {
    roomName: "Deluxe Ocean Room",
    roomType: "DELUXE ACCOMMODATION",
    price: 12999,
    image: deluxeRoom,
    capacity: "2 Guests",

    description:
      "Experience refined comfort in our Deluxe Ocean Room, thoughtfully designed for guests who appreciate elegant interiors, peaceful surroundings and beautiful ocean views. The room combines modern luxury with a relaxing coastal atmosphere.",

    longDescription:
      "Wake up to breathtaking views and unwind in a beautifully designed space created for comfort. The Deluxe Ocean Room features a luxurious king-size bed, private balcony and carefully selected amenities that make every moment of your stay relaxing and memorable.",

    amenities: [
      "King Size Bed",
      "Ocean View",
      "Private Balcony",
      "Free WiFi",
      "Breakfast Included",
      "Air Conditioning",
      "Smart TV",
      "Mini Bar",
      "24/7 Room Service",
      "Luxury Bathroom",
    ],

    highlights: [
      "Ocean View",
      "King Bed",
      "Private Balcony",
      "2 Guests",
    ],
  },

  2: {
    roomName: "Executive Suite",
    roomType: "PREMIUM SUITE",
    price: 18999,
    image: executiveSuite,
    capacity: "4 Guests",

    description:
      "Elegant and spacious, the Executive Suite offers a sophisticated retreat with a separate living area, premium amenities and stunning sea views.",

    longDescription:
      "Designed for guests who desire additional space and comfort, the Executive Suite features a beautifully appointed bedroom, separate living area and premium facilities. Whether you are travelling with family or enjoying a longer stay, the suite provides the perfect combination of luxury and convenience.",

    amenities: [
      "King Size Bed",
      "Separate Living Area",
      "Sea View",
      "Free WiFi",
      "Breakfast Included",
      "Air Conditioning",
      "Smart TV",
      "Mini Bar",
      "24/7 Room Service",
      "Luxury Bathroom",
    ],

    highlights: [
      "Sea View",
      "Separate Living Room",
      "Premium Suite",
      "4 Guests",
    ],
  },

  3: {
    roomName: "Presidential Villa",
    roomType: "ULTIMATE LUXURY VILLA",
    price: 34999,
    image: presidentialVilla,
    capacity: "6 Guests",

    description:
      "Discover the ultimate Azure Bay experience in our Presidential Villa, featuring a private pool, luxurious interiors, dedicated butler service and breathtaking views.",

    longDescription:
      "The Presidential Villa is designed for an extraordinary stay. With expansive spaces, elegant interiors, a private pool and personalized butler service, this exclusive accommodation offers the highest level of comfort, privacy and luxury at Azure Bay Resort.",

    amenities: [
      "Private Pool",
      "King Size Bed",
      "Ocean View",
      "Private Terrace",
      "Free WiFi",
      "Breakfast Included",
      "Butler Service",
      "Air Conditioning",
      "Smart TV",
      "Luxury Bathroom",
      "Mini Bar",
      "24/7 Room Service",
    ],

    highlights: [
      "Private Pool",
      "Butler Service",
      "Private Terrace",
      "6 Guests",
    ],
  },
};


const RoomDetails = () => {

  const { id } = useParams();

  const navigate = useNavigate();

  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const room = roomData[id];


  if (!room) {
    return (
      <>
        <Navbar />

        <div className="room-not-found">

          <h1>
            Room Not Found
          </h1>

          <p>
            The room you are looking for does not exist.
          </p>

          <button
            onClick={() => navigate("/#rooms")}
          >
            Back to Rooms
          </button>

        </div>
      </>
    );
  }


  const handleBookNow = () => {
    setIsBookingOpen(true);
  };


  return (
    <>

      {/* =========================================
          NAVBAR
      ========================================= */}

      <Navbar />


      {/* =========================================
          ROOM HERO
      ========================================= */}

      <section className="room-details-hero">

        <div className="room-details-hero-image">

          <img
            src={room.image}
            alt={room.roomName}
          />

        </div>


        <div className="room-details-hero-overlay">

          <div className="room-details-hero-content">

            <span>
              {room.roomType}
            </span>

            <h1>
              {room.roomName}
            </h1>

            <p>
              Experience exceptional comfort, elegance and
              unforgettable moments at Azure Bay Resort.
            </p>

          </div>

        </div>

      </section>


      {/* =========================================
          ROOM INFORMATION
      ========================================= */}

      <section className="room-details-main">

        <div className="room-details-content">

          <span className="room-details-label">
            YOUR PRIVATE RETREAT
          </span>

          <h2>
            {room.roomName}
          </h2>

          <p className="room-details-description">
            {room.description}
          </p>

          <p>
            {room.longDescription}
          </p>


          {/* HIGHLIGHTS */}

          <div className="room-highlights">

            {room.highlights.map((highlight, index) => (

              <div
                className="room-highlight"
                key={index}
              >

                <span className="highlight-number">
                  0{index + 1}
                </span>

                <strong>
                  {highlight}
                </strong>

              </div>

            ))}

          </div>

        </div>


        {/* BOOKING CARD */}

        <div className="room-booking-card">

          <span>
            STARTING FROM
          </span>

          <h3>
            ₹{room.price.toLocaleString("en-IN")}
          </h3>

          <small>
            per night
          </small>


          <div className="booking-card-divider"></div>


          <div className="booking-info">

            <div>

              <span>
                GUESTS
              </span>

              <strong>
                {room.capacity}
              </strong>

            </div>


            <div>

              <span>
                STATUS
              </span>

              <strong className="available-text">
                Available
              </strong>

            </div>

          </div>


          <button
            onClick={handleBookNow}
            className="room-book-button"
          >
            BOOK YOUR STAY
          </button>


          <button
            onClick={() => navigate("/#rooms")}
            className="back-rooms-button"
          >
            ← Back to Rooms
          </button>

        </div>

      </section>


      {/* =========================================
          AMENITIES
      ========================================= */}

      <section className="room-amenities-section">

        <div className="room-section-heading">

          <span>
            EVERYTHING YOU NEED
          </span>

          <h2>
            Room Amenities
          </h2>

          <p>
            Every detail has been thoughtfully selected to make
            your stay comfortable, relaxing and memorable.
          </p>

        </div>


        <div className="room-amenities-grid">

          {room.amenities.map((amenity, index) => (

            <div
              className="room-amenity-card"
              key={index}
            >

              <span>
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3>
                {amenity}
              </h3>

            </div>

          ))}

        </div>

      </section>


      {/* =========================================
          EXPERIENCE BANNER
      ========================================= */}

      <section className="room-experience-banner">

        <div className="room-experience-overlay">

          <span>
            AZURE BAY RESORT
          </span>

          <h2>
            Your Perfect Stay
            <br />
            Begins Here
          </h2>

          <p>
            Experience luxury, comfort and exceptional hospitality
            in one unforgettable destination.
          </p>

          <button
            onClick={handleBookNow}
          >
            RESERVE YOUR ROOM
          </button>

        </div>

      </section>


      {/* =========================================
          BOOKING MODAL
      ========================================= */}

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        roomType={room.roomName}
      />

    </>
  );
};


export default RoomDetails;