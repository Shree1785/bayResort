import "./Amenities.css";

import pool from "../../assets/images/infinity-pool.jpg";
import beach from "../../assets/images/private-beach.jpg";
import spa from "../../assets/images/spa.jpg";
import yoga from "../../assets/images/yoga.jpg";
import gym from "../../assets/images/gym.jpg";
import kids from "../../assets/images/kids-zone.jpg";

const amenities = [
  {
    image: pool,
    title: "Infinity Pool",
    description:
      "Relax in our stunning infinity pool overlooking the endless ocean horizon.",
  },
  {
    image: beach,
    title: "Private Beach",
    description:
      "Enjoy exclusive access to our pristine white-sand beach and crystal-clear waters.",
  },
  {
    image: spa,
    title: "Luxury Spa",
    description:
      "Rejuvenate your body and mind with premium wellness and spa therapies.",
  },
  {
    image: yoga,
    title: "Yoga Deck",
    description:
      "Start your day with peaceful sunrise yoga sessions beside the sea.",
  },
  {
    image: gym,
    title: "Fitness Center",
    description:
      "Stay active with our fully equipped modern gym and personal trainers.",
  },
  {
    image: kids,
    title: "Kids Zone",
    description:
      "A fun-filled play area designed to keep children entertained throughout the stay.",
  },
];

const Amenities = () => {

  const handleExploreAmenities = () => {
    window.location.href = "/amenities";
  };

  return (
    <section
      id="amenities"
      className="amenities"
      data-aos="fade-up"
      data-aos-duration="1000"
    >

      <div
        className="section-title"
        data-aos="fade-up"
        data-aos-delay="100"
      >

        <span>
          LUXURY AMENITIES
        </span>

        <div className="section-divider"></div>

        <h2>
          Everything You Need for a Perfect Stay
        </h2>

        <p>
          Discover thoughtfully designed facilities that combine luxury,
          comfort and unforgettable experiences for every guest.
        </p>

      </div>


      <div className="amenities-grid">

        {amenities.map((item, index) => (

          <div
            className="amenity-card"
            key={index}
            data-aos="zoom-in-up"
            data-aos-delay={index * 150}
          >

            <div className="amenity-image">

              <img
                src={item.image}
                alt={item.title}
              />

            </div>

            <div className="amenity-content">

              <h3>
                {item.title}
              </h3>

              <p>
                {item.description}
              </p>

            </div>

          </div>

        ))}

      </div>


      {/* EXPLORE AMENITIES */}

      <div className="amenities-explore">

        <button onClick={handleExploreAmenities}>
          EXPLORE ALL AMENITIES
        </button>

      </div>

    </section>
  );
};

export default Amenities;