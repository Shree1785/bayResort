import "./Footer.css";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
  FaPhone,
  FaEnvelope,
  FaLocationDot,
} from "react-icons/fa6";

const Footer = () => {
  return (
    <footer
      className="footer"
      data-aos="fade-up"
      data-aos-duration="1000"
    >

      <div className="footer-container">

        {/* ================= Logo ================= */}

        <div
          className="footer-column"
          data-aos="fade-up"
          data-aos-delay="100"
        >

          <h2 className="footer-logo">
            Azure <span>Bay</span>
          </h2>

          <p className="footer-tagline">
            LUXURY RESORT
          </p>

          <p className="footer-text">
            Experience timeless luxury, breathtaking ocean views,
            world-class hospitality, and unforgettable memories
            at Azure Bay Resort.
          </p>

          <div
            className="social-icons"
            data-aos="zoom-in"
            data-aos-delay="300"
          >

            <a href="#">
              <FaFacebookF />
            </a>

            <a href="#">
              <FaInstagram />
            </a>

            <a href="#">
              <FaXTwitter />
            </a>

            <a href="#">
              <FaLinkedinIn />
            </a>

          </div>

        </div>

        {/* ================= Quick Links ================= */}

        <div
          className="footer-column"
          data-aos="fade-up"
          data-aos-delay="200"
        >

          <h3>Quick Links</h3>

          <ul>

            <li><a href="#home">Home</a></li>

            <li><a href="#about">About</a></li>

            <li><a href="#rooms">Rooms</a></li>

            <li><a href="#dining">Dining</a></li>

            <li><a href="#gallery">Gallery</a></li>

            <li><a href="#contact">Contact</a></li>

          </ul>

        </div>

        {/* ================= Contact ================= */}

        <div
          className="footer-column"
          data-aos="fade-up"
          data-aos-delay="300"
        >

          <h3>Contact</h3>

          <p>
            <FaPhone className="footer-icon" />
            +91 98765 43210
          </p>

          <p>
            <FaEnvelope className="footer-icon" />
            info@azurebayresort.com
          </p>

          <p>
            <FaLocationDot className="footer-icon" />
            Goa, India
          </p>

        </div>

        {/* ================= Newsletter ================= */}

        <div
          className="footer-column"
          data-aos="fade-up"
          data-aos-delay="400"
        >

          <h3>Newsletter</h3>

          <p className="newsletter-text">
            Subscribe to receive exclusive offers and resort updates.
          </p>

          <form
            className="newsletter"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you for subscribing!");
            }}
          >

            <input
              type="email"
              placeholder="Enter your email"
              required
              data-aos="fade-left"
              data-aos-delay="500"
            />

            <button
              type="submit"
              data-aos="zoom-in"
              data-aos-delay="600"
            >
              Subscribe
            </button>

          </form>

        </div>

      </div>

      {/* ================= Bottom ================= */}

      <div
        className="footer-bottom"
        data-aos="fade-up"
        data-aos-delay="700"
      >

        <p>
          © 2026 Azure Bay Resort | All Rights Reserved.
        </p>

      </div>

    </footer>
  );
};

export default Footer;