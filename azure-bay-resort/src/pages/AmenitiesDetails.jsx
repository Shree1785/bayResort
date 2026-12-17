import "./AmenitiesDetails.css";

import Navbar from "../components/Navbar/Navbar";

import pool from "../assets/images/infinity-pool.jpg";
import beach from "../assets/images/private-beach.jpg";
import spa from "../assets/images/spa.jpg";
import yoga from "../assets/images/yoga.jpg";
import gym from "../assets/images/gym.jpg";
import kids from "../assets/images/kids-zone.jpg";


const AmenitiesDetails = () => {

  const handleExploreRooms = () => {
    window.location.href = "/#rooms";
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

      <section className="amenities-details-hero">

        <div className="amenities-hero-image">

          <img
            src={pool}
            alt="Azure Bay Resort Amenities"
          />

        </div>


        <div className="amenities-hero-overlay">

          <div className="amenities-hero-content">

            <span>
              EXPERIENCE AZURE BAY
            </span>

            <h1>
              Everything You Need
              <br />
              for a Perfect Stay
            </h1>

            <p>
              Discover exceptional facilities, relaxing spaces and
              unforgettable experiences designed around your comfort.
            </p>

          </div>

        </div>

      </section>


      {/* =========================================
          INTRODUCTION
      ========================================= */}

      <section className="amenities-introduction">

        <div className="amenities-intro-content">

          <span className="amenities-section-label">
            LUXURY AMENITIES
          </span>

          <h2>
            Designed for
            <br />
            Every Moment
          </h2>

          <p>
            At Azure Bay Resort, every facility has been thoughtfully
            designed to make your stay comfortable, relaxing and
            memorable.
          </p>

          <p>
            Whether you want to relax beside the ocean, rejuvenate
            at the spa, stay active or spend quality time with your
            family, our resort offers something for everyone.
          </p>

        </div>


        <div className="amenities-intro-highlight">

          <div>
            <strong>01</strong>
            <span>Relaxation</span>
          </div>

          <div>
            <strong>02</strong>
            <span>Wellness</span>
          </div>

          <div>
            <strong>03</strong>
            <span>Recreation</span>
          </div>

          <div>
            <strong>04</strong>
            <span>Family Experiences</span>
          </div>

        </div>

      </section>


      {/* =========================================
          INFINITY POOL
      ========================================= */}

      <section className="amenity-experience">

        <div className="amenity-experience-image">

          <img
            src={pool}
            alt="Infinity Pool"
          />

        </div>


        <div className="amenity-experience-content">

          <span className="amenities-section-label">
            INFINITY POOL
          </span>

          <h2>
            Swim Into
            <br />
            Endless Views
          </h2>

          <p>
            Relax in our stunning infinity pool while enjoying
            breathtaking views of the ocean horizon.
          </p>

          <p>
            Whether you are enjoying a peaceful morning swim or
            unwinding beside the pool in the evening, this is the
            perfect place to slow down and enjoy the moment.
          </p>


          <div className="amenity-feature-list">

            <div>
              <span>✓</span>
              Ocean View
            </div>

            <div>
              <span>✓</span>
              Luxury Poolside Seating
            </div>

            <div>
              <span>✓</span>
              Poolside Service
            </div>

            <div>
              <span>✓</span>
              Relaxing Atmosphere
            </div>

          </div>

        </div>

      </section>


      {/* =========================================
          PRIVATE BEACH
      ========================================= */}

      <section className="amenity-experience amenity-reverse">

        <div className="amenity-experience-image">

          <img
            src={beach}
            alt="Private Beach"
          />

        </div>


        <div className="amenity-experience-content">

          <span className="amenities-section-label">
            PRIVATE BEACH
          </span>

          <h2>
            Your Own
            <br />
            Coastal Escape
          </h2>

          <p>
            Step onto our pristine private beach and experience
            peaceful coastal surroundings away from the crowds.
          </p>

          <p>
            Enjoy a relaxing walk along the shoreline, spend time
            beside the sea or simply sit back and listen to the waves.
          </p>


          <div className="amenity-feature-list">

            <div>
              <span>✓</span>
              Exclusive Beach Access
            </div>

            <div>
              <span>✓</span>
              Beach Loungers
            </div>

            <div>
              <span>✓</span>
              Coastal Views
            </div>

            <div>
              <span>✓</span>
              Peaceful Environment
            </div>

          </div>

        </div>

      </section>


      {/* =========================================
          SPA
      ========================================= */}

      <section className="amenity-experience">

        <div className="amenity-experience-image">

          <img
            src={spa}
            alt="Luxury Spa"
          />

        </div>


        <div className="amenity-experience-content">

          <span className="amenities-section-label">
            LUXURY SPA
          </span>

          <h2>
            Reconnect With
            <br />
            Yourself
          </h2>

          <p>
            Escape into a world of relaxation at our luxury spa,
            where calming surroundings meet thoughtfully designed
            wellness experiences.
          </p>

          <p>
            Enjoy rejuvenating treatments and peaceful moments
            created to refresh your body and mind.
          </p>


          <div className="amenity-feature-list">

            <div>
              <span>✓</span>
              Relaxation Treatments
            </div>

            <div>
              <span>✓</span>
              Wellness Experiences
            </div>

            <div>
              <span>✓</span>
              Peaceful Environment
            </div>

            <div>
              <span>✓</span>
              Professional Therapies
            </div>

          </div>

        </div>

      </section>


      {/* =========================================
          YOGA
      ========================================= */}

      <section className="amenity-experience amenity-reverse">

        <div className="amenity-experience-image">

          <img
            src={yoga}
            alt="Yoga Deck"
          />

        </div>


        <div className="amenity-experience-content">

          <span className="amenities-section-label">
            YOGA DECK
          </span>

          <h2>
            Begin Your Day
            <br />
            With Serenity
          </h2>

          <p>
            Start your morning with peaceful yoga sessions surrounded
            by fresh air, beautiful landscapes and the sound of the sea.
          </p>

          <p>
            Our dedicated yoga deck provides a tranquil environment
            for stretching, meditation and mindful movement.
          </p>


          <div className="amenity-feature-list">

            <div>
              <span>✓</span>
              Sunrise Sessions
            </div>

            <div>
              <span>✓</span>
              Ocean Surroundings
            </div>

            <div>
              <span>✓</span>
              Meditation Space
            </div>

            <div>
              <span>✓</span>
              Peaceful Atmosphere
            </div>

          </div>

        </div>

      </section>


      {/* =========================================
          FITNESS CENTER
      ========================================= */}

      <section className="amenity-experience">

        <div className="amenity-experience-image">

          <img
            src={gym}
            alt="Fitness Center"
          />

        </div>


        <div className="amenity-experience-content">

          <span className="amenities-section-label">
            FITNESS CENTER
          </span>

          <h2>
            Stay Active
            <br />
            While You Stay
          </h2>

          <p>
            Maintain your fitness routine in our modern fitness center
            equipped for a comfortable and effective workout.
          </p>

          <p>
            Guests can enjoy a dedicated workout environment while
            making the most of their holiday.
          </p>


          <div className="amenity-feature-list">

            <div>
              <span>✓</span>
              Modern Equipment
            </div>

            <div>
              <span>✓</span>
              Cardio Area
            </div>

            <div>
              <span>✓</span>
              Strength Training
            </div>

            <div>
              <span>✓</span>
              Personal Training
            </div>

          </div>

        </div>

      </section>


      {/* =========================================
          KIDS ZONE
      ========================================= */}

      <section className="amenity-experience amenity-reverse">

        <div className="amenity-experience-image">

          <img
            src={kids}
            alt="Kids Zone"
          />

        </div>


        <div className="amenity-experience-content">

          <span className="amenities-section-label">
            KIDS ZONE
          </span>

          <h2>
            Fun For Our
            <br />
            Youngest Guests
          </h2>

          <p>
            Our dedicated Kids Zone gives younger guests a fun,
            comfortable and engaging space to enjoy during their stay.
          </p>

          <p>
            Families can relax knowing that children have their own
            space for play, creativity and entertainment.
          </p>


          <div className="amenity-feature-list">

            <div>
              <span>✓</span>
              Indoor Play Area
            </div>

            <div>
              <span>✓</span>
              Fun Activities
            </div>

            <div>
              <span>✓</span>
              Family Friendly
            </div>

            <div>
              <span>✓</span>
              Safe Environment
            </div>

          </div>

        </div>

      </section>


      {/* =========================================
          FINAL CTA
      ========================================= */}

      <section className="amenities-final-cta">

        <span>
          EXPERIENCE AZURE BAY
        </span>

        <h2>
          Everything You Need
          <br />
          Is Here
        </h2>

        <p>
          From relaxation and wellness to recreation and family
          experiences, discover a stay designed around you.
        </p>

        <button
          className="amenities-cta-button"
          onClick={handleExploreRooms}
        >
          EXPLORE OUR ROOMS
        </button>

      </section>

    </>
  );
};

export default AmenitiesDetails;