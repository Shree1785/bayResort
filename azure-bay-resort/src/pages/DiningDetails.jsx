import "./DiningDetails.css";

import { useState } from "react";

import Navbar from "../components/Navbar/Navbar";
import BookingModal from "../components/BookingModal/BookingModal";

import restaurant from "../assets/images/restaurant.jpg";
import rooftopBar from "../assets/images/rooftop-bar.jpg";
import breakfast from "../assets/images/breakfast.jpg";


const DiningDetails = () => {

  const [isBookingOpen, setIsBookingOpen] = useState(false);


  const handleReserveTable = () => {
    setIsBookingOpen(true);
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

      <section className="dining-details-hero">

        <div className="dining-hero-image">

          <img
            src={restaurant}
            alt="Azure Bay Fine Dining"
          />

        </div>


        <div className="dining-hero-overlay">

          <div className="dining-hero-content">

            <span>
              AZURE BAY CULINARY EXPERIENCES
            </span>

            <h1>
              A Culinary Journey
              <br />
              Like No Other
            </h1>

            <p>
              Discover exceptional cuisine, beautiful surroundings
              and unforgettable dining experiences at Azure Bay Resort.
            </p>

          </div>

        </div>

      </section>


      {/* =========================================
          INTRODUCTION
      ========================================= */}

      <section className="dining-introduction">

        <div className="dining-intro-content">

          <span className="dining-section-label">
            FINE DINING EXPERIENCE
          </span>

          <h2>
            Where Every Meal
            <br />
            Becomes a Memory
          </h2>

          <p>
            At Azure Bay Resort, dining is more than simply enjoying
            a meal. It is an experience created through exceptional
            cuisine, beautiful surroundings and thoughtful hospitality.
          </p>

          <p>
            From carefully prepared international dishes to authentic
            local flavours, every plate is crafted using fresh,
            high-quality ingredients.
          </p>

          <p>
            Whether you are enjoying breakfast with an ocean view,
            an elegant dinner or a relaxed evening at our rooftop bar,
            every moment is designed to be memorable.
          </p>

        </div>


        <div className="dining-intro-highlight">

          <div>
            <strong>01</strong>
            <span>Fresh Ingredients</span>
          </div>

          <div>
            <strong>02</strong>
            <span>Expert Chefs</span>
          </div>

          <div>
            <strong>03</strong>
            <span>Ocean Views</span>
          </div>

          <div>
            <strong>04</strong>
            <span>Premium Hospitality</span>
          </div>

        </div>

      </section>


      {/* =========================================
          SIGNATURE RESTAURANT
      ========================================= */}

      <section className="dining-experience">

        <div className="dining-experience-image">

          <img
            src={restaurant}
            alt="Signature Restaurant"
          />

        </div>


        <div className="dining-experience-content">

          <span className="dining-section-label">
            SIGNATURE RESTAURANT
          </span>

          <h2>
            Flavours Crafted
            <br />
            With Passion
          </h2>

          <p>
            Step into our signature multi-cuisine restaurant and
            discover a carefully curated menu inspired by flavours
            from around the world.
          </p>

          <p>
            Our culinary team combines traditional techniques with
            contemporary presentation to create dishes that are
            elegant, flavourful and unforgettable.
          </p>


          <div className="dining-feature-list">

            <div>
              <span>✓</span>
              International Cuisine
            </div>

            <div>
              <span>✓</span>
              Authentic Local Flavours
            </div>

            <div>
              <span>✓</span>
              Fresh Seasonal Ingredients
            </div>

            <div>
              <span>✓</span>
              Elegant Dining Atmosphere
            </div>

          </div>

        </div>

      </section>


      {/* =========================================
          ROOFTOP BAR
      ========================================= */}

      <section className="dining-experience dining-reverse">

        <div className="dining-experience-image">

          <img
            src={rooftopBar}
            alt="Rooftop Bar"
          />

        </div>


        <div className="dining-experience-content">

          <span className="dining-section-label">
            ROOFTOP BAR
          </span>

          <h2>
            Evenings Above
            <br />
            the Ocean
          </h2>

          <p>
            Unwind as the sun sets over the horizon at our
            sophisticated rooftop bar, offering panoramic views
            and a relaxed atmosphere.
          </p>

          <p>
            Enjoy carefully crafted beverages, refreshing
            cocktails and light bites while taking in the
            beauty of the coastline.
          </p>


          <div className="dining-feature-list">

            <div>
              <span>✓</span>
              Panoramic Ocean Views
            </div>

            <div>
              <span>✓</span>
              Sunset Experience
            </div>

            <div>
              <span>✓</span>
              Signature Beverages
            </div>

            <div>
              <span>✓</span>
              Evening Lounge
            </div>

          </div>

        </div>

      </section>


      {/* =========================================
          BREAKFAST
      ========================================= */}

      <section className="breakfast-section">

        <div className="breakfast-image">

          <img
            src={breakfast}
            alt="Breakfast Buffet"
          />

        </div>


        <div className="breakfast-content">

          <span className="dining-section-label">
            MORNING EXPERIENCE
          </span>

          <h2>
            Start Your Day
            <br />
            Beautifully
          </h2>

          <p>
            Begin every morning with a delicious breakfast experience
            featuring fresh ingredients, comforting favourites and
            carefully prepared specialities.
          </p>


          <div className="breakfast-details">

            <div>
              <strong>Fresh Buffet</strong>
              <span>
                A variety of breakfast favourites
              </span>
            </div>

            <div>
              <strong>Local Specialities</strong>
              <span>
                Authentic regional flavours
              </span>
            </div>

            <div>
              <strong>Fresh Beverages</strong>
              <span>
                Tea, coffee and refreshing juices
              </span>
            </div>

          </div>

        </div>

      </section>


      {/* =========================================
          PRIVATE DINING
      ========================================= */}

      <section className="private-dining">

        <div className="private-dining-content">

          <span>
            A MOMENT MADE FOR TWO
          </span>

          <h2>
            Private Candlelight
            <br />
            Dining
          </h2>

          <p>
            Celebrate a special occasion with an intimate dining
            experience designed exclusively for you and your loved one.
          </p>

          <button
            onClick={handleReserveTable}
          >
            RESERVE A TABLE
          </button>

        </div>

      </section>


      {/* =========================================
          CHEF EXPERIENCE
      ========================================= */}

      <section className="chef-experience">

        <div className="chef-content">

          <span className="dining-section-label">
            OUR CULINARY PHILOSOPHY
          </span>

          <h2>
            Created With
            <br />
            Passion & Precision
          </h2>

          <p>
            Every dish served at Azure Bay reflects our commitment
            to quality, creativity and exceptional hospitality.
          </p>

          <p>
            Our culinary team carefully selects ingredients,
            balances flavours and presents every creation with
            attention to detail.
          </p>

        </div>


        <div className="chef-highlight">

          <div>
            <strong>01</strong>
            <span>Quality</span>
          </div>

          <div>
            <strong>02</strong>
            <span>Creativity</span>
          </div>

          <div>
            <strong>03</strong>
            <span>Passion</span>
          </div>

        </div>

      </section>


      {/* =========================================
          FINAL CTA
      ========================================= */}

      <section className="dining-final-cta">

        <span>
          EXPERIENCE AZURE BAY DINING
        </span>

        <h2>
          Your Table
          <br />
          Awaits
        </h2>

        <p>
          Discover exceptional flavours, beautiful surroundings
          and unforgettable moments.
        </p>

        <button
          onClick={handleReserveTable}
        >
          RESERVE YOUR TABLE
        </button>

      </section>


      {/* =========================================
          BOOKING / TABLE RESERVATION MODAL
      ========================================= */}

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        roomType="Dining Reservation"
      />

    </>
  );
};


export default DiningDetails;