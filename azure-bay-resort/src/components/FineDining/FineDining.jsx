import "./FineDining.css";

import restaurant from "../../assets/images/restaurant.jpg";
import rooftopBar from "../../assets/images/rooftop-bar.jpg";
import breakfast from "../../assets/images/breakfast.jpg";

const FineDining = () => {

  const handleReserveTable = () => {
    window.location.href = "/dining";
  };

  return (
    <section
      id="dining"
      className="fine-dining"
      data-aos="fade-up"
      data-aos-duration="1000"
    >

      <div
        className="fine-image"
        data-aos="fade-right"
        data-aos-delay="200"
      >

        <img
          src={restaurant}
          alt="Azure Bay Restaurant"
        />

        <div
          className="floating-card"
          data-aos="zoom-in"
          data-aos-delay="500"
        >

          <img
            src={rooftopBar}
            alt="Rooftop Bar"
          />

          <div>

            <h4>
              Rooftop Bar
            </h4>

            <span>
              Ocean View Experience
            </span>

          </div>

        </div>

      </div>


      <div
        className="fine-content"
        data-aos="fade-left"
        data-aos-delay="300"
      >

        <span>
          FINE DINING EXPERIENCE
        </span>

        <div className="fine-divider"></div>

        <h2>
          A Culinary Journey Like No Other
        </h2>

        <p>
          Experience world-class dining prepared by award-winning chefs using
          the freshest ingredients. From international cuisine to authentic
          local flavors, every meal is crafted to delight your senses.
        </p>


        <div className="fine-list">

          <div
            data-aos="fade-left"
            data-aos-delay="400"
          >
            ✓ Signature Multi-Cuisine Restaurant
          </div>

          <div
            data-aos="fade-left"
            data-aos-delay="500"
          >
            ✓ Rooftop Bar with Ocean View
          </div>

          <div
            data-aos="fade-left"
            data-aos-delay="600"
          >
            ✓ Complimentary Breakfast Buffet
          </div>

          <div
            data-aos="fade-left"
            data-aos-delay="700"
          >
            ✓ Private Candlelight Dining
          </div>

        </div>


        <button
          onClick={handleReserveTable}
          data-aos="zoom-in"
          data-aos-delay="800"
        >
          Reserve a Table
        </button>

      </div>

    </section>
  );
};

export default FineDining;