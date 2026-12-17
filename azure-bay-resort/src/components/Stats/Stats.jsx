import "./Stats.css";
import { useState, useEffect } from "react";
import { FaUsers, FaAward, FaBed, FaBell } from "react-icons/fa";

const stats = [
  {
    icon: <FaAward />,
    number: 15,
    suffix: "+",
    title: "Years of Excellence",
  },
  {
    icon: <FaUsers />,
    number: 5000,
    suffix: "+",
    title: "Happy Guests",
  },
  {
    icon: <FaBed />,
    number: 50,
    suffix: "+",
    title: "Luxury Suites",
  },
  {
    icon: <FaBell />,
    number: 24,
    suffix: "/7",
    title: "Concierge Service",
  },
];

const Counter = ({ end, suffix }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;

    const duration = 2000;
    const increment = end / (duration / 20);

    const timer = setInterval(() => {
      start += increment;

      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 20);

    return () => clearInterval(timer);
  }, [end]);

  return (
    <>
      {count}
      {suffix}
    </>
  );
};

const Stats = () => {
  return (
    <section
      className="stats"
      data-aos="fade-up"
    >
      <div className="stats-title">

        <span>OUR ACHIEVEMENTS</span>

        <div className="stats-divider"></div>

        <h2>Luxury Trusted Worldwide</h2>

        <p>
          Creating unforgettable luxury experiences for guests
          from around the world.
        </p>

      </div>

      <div className="stats-container">

        {stats.map((item, index) => (

          <div
            className="stat-card"
            key={index}
            data-aos="zoom-in"
            data-aos-delay={index * 150}
          >

            <div className="stat-icon">
              {item.icon}
            </div>

            <h2>
              <Counter
                end={item.number}
                suffix={item.suffix}
              />
            </h2>

            <p>{item.title}</p>

          </div>

        ))}

      </div>
    </section>
  );
};

export default Stats;