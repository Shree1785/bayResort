import "./Hero.css";
import heroImage from "../../assets/images/hero.jpg";

function Hero() {
  return (
    <section
      id="home"
      className="hero"
      style={{
        backgroundImage: `url(${heroImage})`,
      }}
    >
      {/* Dark Overlay */}
      <div className="overlay"></div>

      {/* Hero Content */}
      <div className="hero-content">

        <span className="hero-subtitle">
          EXPERIENCE LUXURY
        </span>

        <h1>
          Beyond
          <br />
          The Horizon
        </h1>

        <p>
          Escape to Goa's finest beachfront resort and
          experience unmatched luxury and tranquility.
        </p>

        <div className="hero-buttons">

          <button className="primary-btn">
            Book Your Stay
          </button>

          <button className="secondary-btn">
            Explore Rooms
          </button>

        </div>

      </div>

    </section>
  );
}

export default Hero;