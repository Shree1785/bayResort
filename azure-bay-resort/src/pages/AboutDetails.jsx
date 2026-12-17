import "./AboutDetails.css";

import leftImage from "../assets/images/gallery2.jpg";
import Navbar from "../components/Navbar/Navbar";

const AboutDetails = () => {
  return (
    <>
      <Navbar />

      <div className="about-details-page">

        {/* =========================================
            HERO
        ========================================= */}

        <section className="about-details-hero">

          <div className="about-details-overlay">

            <span>
              DISCOVER AZURE BAY RESORT
            </span>

            <h1>
              A Destination Designed
              <br />
              for Unforgettable Moments
            </h1>

            <p>
              Experience refined luxury, breathtaking surroundings and
              exceptional hospitality at Azure Bay Resort.
            </p>

          </div>

        </section>


        {/* =========================================
            INTRODUCTION
        ========================================= */}

        <section className="about-introduction">

          <div className="about-intro-image">

            <img
              src={leftImage}
              alt="Azure Bay Resort"
            />

          </div>


          <div className="about-intro-content">

            <span className="about-section-label">
              WELCOME TO AZURE BAY
            </span>

            <h2>
              Where Luxury Meets
              <br />
              the Beauty of Nature
            </h2>

            <p>
              Azure Bay Resort is a premium coastal destination created
              for guests who appreciate comfort, elegance and meaningful
              experiences.
            </p>

            <p>
              Surrounded by tropical landscapes and beautiful ocean views,
              our resort combines sophisticated accommodation, exceptional
              dining and thoughtful hospitality to create a memorable stay.
            </p>

            <p>
              Whether you are looking for a peaceful getaway, a romantic
              escape, a family holiday or a destination for your special
              celebration, Azure Bay Resort offers an experience designed
              around you.
            </p>

          </div>

        </section>


        {/* =========================================
            RESORT STORY
        ========================================= */}

        <section className="resort-story">

          <div className="story-content">

            <span className="about-section-label">
              OUR STORY
            </span>

            <h2>
              More Than a Stay,
              <br />
              It's an Experience
            </h2>

            <p>
              Azure Bay Resort was created with a simple vision — to bring
              together natural beauty, modern luxury and warm hospitality
              in one unforgettable destination.
            </p>

            <p>
              Every part of the resort has been thoughtfully designed,
              from our elegant rooms and villas to our dining spaces,
              wellness facilities and recreational experiences.
            </p>

            <p>
              Our team is committed to making every guest feel welcomed,
              relaxed and cared for throughout their stay.
            </p>

          </div>


          <div className="story-highlight">

            <div className="story-card">

              <h3>
                Luxury
              </h3>

              <p>
                Elegant spaces and thoughtfully designed accommodation.
              </p>

            </div>


            <div className="story-card">

              <h3>
                Comfort
              </h3>

              <p>
                Everything you need for a relaxing and memorable stay.
              </p>

            </div>


            <div className="story-card">

              <h3>
                Hospitality
              </h3>

              <p>
                Personalized service designed around every guest.
              </p>

            </div>

          </div>

        </section>


        {/* =========================================
            EXPERIENCES
        ========================================= */}

        <section className="about-experiences">

          <div className="about-experiences-heading">

            <span className="about-section-label">
              EXPERIENCE AZURE BAY
            </span>

            <h2>
              Everything You Need
              <br />
              for the Perfect Escape
            </h2>

            <p>
              From peaceful mornings by the sea to unforgettable evenings,
              discover experiences created to make your stay extraordinary.
            </p>

          </div>


          <div className="experience-grid">

            <div className="experience-card">

              <div className="experience-number">
                01
              </div>

              <h3>
                Luxury Accommodation
              </h3>

              <p>
                Relax in beautifully designed rooms, suites and villas
                featuring elegant interiors, modern facilities and
                stunning surroundings.
              </p>

            </div>


            <div className="experience-card">

              <div className="experience-number">
                02
              </div>

              <h3>
                Fine Dining
              </h3>

              <p>
                Enjoy carefully crafted cuisine, refreshing beverages and
                memorable dining experiences prepared by our culinary team.
              </p>

            </div>


            <div className="experience-card">

              <div className="experience-number">
                03
              </div>

              <h3>
                Wellness & Spa
              </h3>

              <p>
                Reconnect with yourself through relaxing spa treatments,
                wellness experiences and peaceful surroundings.
              </p>

            </div>


            <div className="experience-card">

              <div className="experience-number">
                04
              </div>

              <h3>
                Pool & Recreation
              </h3>

              <p>
                Spend your day relaxing by the pool or enjoying exciting
                recreational activities with family and friends.
              </p>

            </div>


            <div className="experience-card">

              <div className="experience-number">
                05
              </div>

              <h3>
                Special Events
              </h3>

              <p>
                Celebrate weddings, parties, corporate gatherings and
                special occasions in beautiful resort spaces.
              </p>

            </div>


            <div className="experience-card">

              <div className="experience-number">
                06
              </div>

              <h3>
                Local Experiences
              </h3>

              <p>
                Discover the beauty, culture and attractions surrounding
                Azure Bay Resort through memorable local experiences.
              </p>

            </div>

          </div>

        </section>


        {/* =========================================
            WHY CHOOSE US
        ========================================= */}

        <section className="why-choose-us">

          <div className="why-image">

            <img
              src={leftImage}
              alt="Luxury resort experience"
            />

          </div>


          <div className="why-content">

            <span className="about-section-label">
              WHY AZURE BAY
            </span>

            <h2>
              Designed Around
              <br />
              Your Experience
            </h2>


            <div className="why-item">

              <h3>
                Exceptional Hospitality
              </h3>

              <p>
                Our team focuses on delivering warm, attentive and
                personalized service.
              </p>

            </div>


            <div className="why-item">

              <h3>
                Beautiful Surroundings
              </h3>

              <p>
                Enjoy tropical landscapes, peaceful spaces and beautiful
                coastal views throughout the resort.
              </p>

            </div>


            <div className="why-item">

              <h3>
                Complete Resort Experience
              </h3>

              <p>
                Accommodation, dining, wellness, recreation and events
                come together in one destination.
              </p>

            </div>

          </div>

        </section>


        {/* =========================================
            CALL TO ACTION
        ========================================= */}

        <section className="about-details-cta">

          <span>
            YOUR NEXT ESCAPE AWAITS
          </span>

          <h2>
            Make Your Stay
            <br />
            Truly Unforgettable
          </h2>

          <p>
            Discover the Azure Bay experience and create memories that
            stay with you long after your holiday ends.
          </p>

          <a
            href="/#rooms"
            className="about-book-btn"
          >
            Explore Our Rooms
          </a>

        </section>

      </div>
    </>
  );
};

export default AboutDetails;