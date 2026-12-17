import "./TestimonialsDetails.css";

import Navbar from "../components/Navbar/Navbar";

import guest1 from "../assets/images/guest1.jpg";
import guest2 from "../assets/images/guest2.jpg";
import guest3 from "../assets/images/guest3.jpg";


const testimonials = [
  {
    image: guest1,
    name: "Emily Johnson",
    location: "New York, USA",
    review:
      "Our stay at Azure Bay Resort was absolutely unforgettable. Every detail, from the luxurious room to the exceptional hospitality, exceeded our expectations.",
    rating: 5,
  },

  {
    image: guest2,
    name: "Michael Carter",
    location: "London, UK",
    review:
      "The private beach, infinity pool and fine dining created the perfect vacation. This is one of the finest resorts we have ever experienced.",
    rating: 5,
  },

  {
    image: guest3,
    name: "Sophia Williams",
    location: "Sydney, Australia",
    review:
      "Beautiful surroundings, attentive staff and breathtaking ocean views made our honeymoon truly magical. We can't wait to return.",
    rating: 5,
  },
];


const TestimonialsDetails = () => {

  return (
    <>

      {/* =========================================
          NAVBAR
      ========================================= */}

      <Navbar />


      {/* =========================================
          HERO
      ========================================= */}

      <section className="testimonials-details-hero">

        <div className="testimonials-details-hero-image">

          <img
            src={guest2}
            alt="Azure Bay Guest Experience"
          />

        </div>


        <div className="testimonials-details-overlay">

          <div className="testimonials-details-hero-content">

            <span>
              GUEST EXPERIENCES
            </span>

            <h1>
              Stories From
              <br />
              Our Guests
            </h1>

            <p>
              Discover what guests from around the world have experienced
              during their stay at Azure Bay Resort.
            </p>

          </div>

        </div>

      </section>


      {/* =========================================
          INTRODUCTION
      ========================================= */}

      <section className="testimonials-introduction">

        <div className="testimonials-intro-content">

          <span className="testimonials-section-label">
            WHY OUR GUESTS RETURN
          </span>

          <h2>
            Experiences That
            <br />
            Stay With You
          </h2>

          <p>
            At Azure Bay Resort, we believe that exceptional hospitality
            is about creating moments that guests remember long after
            they leave.
          </p>

          <p>
            From peaceful mornings beside the ocean to beautifully
            designed rooms, memorable dining and attentive service,
            every experience is thoughtfully created around our guests.
          </p>

        </div>


        <div className="testimonials-intro-highlight">

          <div>
            <strong>01</strong>
            <span>Exceptional Service</span>
          </div>

          <div>
            <strong>02</strong>
            <span>Beautiful Surroundings</span>
          </div>

          <div>
            <strong>03</strong>
            <span>Luxury Experiences</span>
          </div>

          <div>
            <strong>04</strong>
            <span>Unforgettable Memories</span>
          </div>

        </div>

      </section>


      {/* =========================================
          TESTIMONIAL STORIES
      ========================================= */}

      <section className="testimonials-stories">

        <div className="testimonials-stories-heading">

          <span>
            GUEST STORIES
          </span>

          <h2>
            What Our Guests
            <br />
            Have to Say
          </h2>

          <p>
            Real experiences from guests who discovered the Azure Bay
            difference.
          </p>

        </div>


        <div className="testimonials-details-grid">

          {testimonials.map((item, index) => (

            <div
              className={`testimonial-details-card ${
                index === 1
                  ? "testimonial-featured"
                  : ""
              }`}
              key={index}
            >

              <div className="testimonial-stars">
                ★★★★★
              </div>


              <p className="testimonial-details-review">
                "{item.review}"
              </p>


              <div className="testimonial-details-guest">

                <img
                  src={item.image}
                  alt={item.name}
                />


                <div>

                  <h3>
                    {item.name}
                  </h3>

                  <span>
                    {item.location}
                  </span>

                </div>

              </div>

            </div>

          ))}

        </div>

      </section>


      {/* =========================================
          GUEST EXPERIENCE
      ========================================= */}

      <section className="guest-experience">

        <div className="guest-experience-content">

          <span>
            THE AZURE BAY EXPERIENCE
          </span>

          <h2>
            More Than
            <br />
            Just a Stay
          </h2>

          <p>
            From the moment you arrive, every detail is designed to
            make you feel welcomed, relaxed and cared for.
          </p>

          <div className="guest-experience-points">

            <div>
              <strong>01</strong>
              <span>Warm Hospitality</span>
            </div>

            <div>
              <strong>02</strong>
              <span>Personalized Service</span>
            </div>

            <div>
              <strong>03</strong>
              <span>Memorable Moments</span>
            </div>

          </div>

        </div>

      </section>


      {/* =========================================
          FINAL CTA
      ========================================= */}

      <section className="testimonials-final-cta">

        <span>
          YOUR AZURE BAY STORY
        </span>

        <h2>
          Come Create
          <br />
          Your Own Story
        </h2>

        <p>
          Discover luxury, comfort and exceptional hospitality
          at Azure Bay Resort.
        </p>

        <button
          onClick={() => {
            window.location.href = "/#rooms";
          }}
        >
          EXPLORE OUR ROOMS
        </button>

      </section>

    </>
  );
};


export default TestimonialsDetails;