import "./About.css";

import leftImage from "../../assets/images/gallery2.jpg";
import rightImage from "../../assets/images/deluxe-room.jpg";

const About = () => {
  const handleLearnMore = () => {
    window.location.href = "/about";
  };

  return (
    <section
      id="about"
      className="about"
      data-aos="fade-up"
      data-aos-duration="1000"
    >

      <div
        className="about-image left"
        data-aos="fade-right"
        data-aos-delay="200"
      >
        <img src={leftImage} alt="Resort View" />
      </div>

      <div
        className="about-content"
        data-aos="fade-up"
        data-aos-delay="300"
      >

        <span className="about-subtitle">
          WELCOME TO AZURE BAY RESORT
        </span>

        <div className="divider"></div>

        <h2>
          A Paradise of Luxury and Comfort
        </h2>

        <p>
          Azure Bay Resort is more than a destination—it's an unforgettable
          experience. Nestled along pristine beaches and surrounded by lush
          tropical landscapes, every moment is thoughtfully designed to offer
          exceptional comfort, elegance, and relaxation.
        </p>

        <button onClick={handleLearnMore}>
          Learn More
        </button>

      </div>

      <div
        className="about-image right"
        data-aos="fade-left"
        data-aos-delay="400"
      >
        <img src={rightImage} alt="Luxury Room" />
      </div>

    </section>
  );
};

export default About;