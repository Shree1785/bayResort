import "./Testimonials.css";

import guest1 from "../../assets/images/guest1.jpg";
import guest2 from "../../assets/images/guest2.jpg";
import guest3 from "../../assets/images/guest3.jpg";

const testimonials = [
  {
    image: guest1,
    name: "Emily Johnson",
    location: "New York, USA",
    review:
      "Our stay at Azure Bay Resort was absolutely unforgettable. Every detail, from the luxurious room to the exceptional hospitality, exceeded our expectations.",
    active: false,
  },
  {
    image: guest2,
    name: "Michael Carter",
    location: "London, UK",
    review:
      "The private beach, infinity pool and fine dining created the perfect vacation. This is one of the finest resorts we have ever experienced.",
    active: true,
  },
  {
    image: guest3,
    name: "Sophia Williams",
    location: "Sydney, Australia",
    review:
      "Beautiful surroundings, attentive staff and breathtaking ocean views made our honeymoon truly magical. We can't wait to return.",
    active: false,
  },
];

const Testimonials = () => {

  const handleViewTestimonials = () => {
    window.location.href = "/testimonials";
  };


  return (
    <section
      id="testimonials"
      className="testimonials"
      data-aos="fade-up"
      data-aos-duration="1000"
    >

      {/* =========================================
          TITLE
      ========================================= */}

      <div
        className="testimonial-title"
        data-aos="fade-up"
        data-aos-delay="100"
      >

        <span>
          GUEST TESTIMONIALS
        </span>

        <div className="testimonial-divider"></div>

        <h2>
          What Our Guests Say
        </h2>

        <p>
          Discover why travelers from around the world choose Azure Bay Resort
          for unforgettable luxury vacations and exceptional hospitality.
        </p>

      </div>


      {/* =========================================
          TESTIMONIAL CARDS
      ========================================= */}

      <div className="testimonial-grid">

        {testimonials.map((item, index) => (

          <div
            className={`testimonial-card ${
              item.active ? "active-card" : ""
            }`}
            key={index}
            data-aos="fade-up"
            data-aos-delay={index * 200}
          >

            <div className="stars">
              ★★★★★
            </div>


            <p className="review">
              "{item.review}"
            </p>


            <div className="guest">

              <img
                src={item.image}
                alt={item.name}
                data-aos="zoom-in"
                data-aos-delay={index * 200 + 150}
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


      {/* =========================================
          VIEW ALL TESTIMONIALS
      ========================================= */}

      <div className="testimonials-explore">

        <button
          onClick={handleViewTestimonials}
        >
          VIEW ALL GUEST STORIES
        </button>

      </div>

    </section>
  );
};

export default Testimonials;