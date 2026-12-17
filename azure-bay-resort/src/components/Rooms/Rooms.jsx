import "./Rooms.css";
import { useNavigate } from "react-router-dom";

import deluxeRoom from "../../assets/images/deluxe-room.jpg";
import executiveSuite from "../../assets/images/executive-suite.jpg";
import presidentialVilla from "../../assets/images/presidential-villa.jpg";

const rooms = [
  {
    id: 1,
    image: deluxeRoom,
    roomName: "Deluxe Ocean Room",
    roomType: "Deluxe",
    price: 12999,
    description:
      "Spacious luxury room with ocean views, king-size bed and private balcony.",
    amenities: ["2 Guests", "Free WiFi", "Breakfast"],
    capacity: 2,
    status: "Available",
  },
  {
    id: 2,
    image: executiveSuite,
    roomName: "Executive Suite",
    roomType: "Suite",
    price: 18999,
    description:
      "Elegant suite featuring a separate living area, premium amenities and sea view.",
    amenities: ["4 Guests", "Free WiFi", "Breakfast"],
    capacity: 4,
    status: "Available",
  },
  {
    id: 3,
    image: presidentialVilla,
    roomName: "Presidential Villa",
    roomType: "Villa",
    price: 34999,
    description:
      "Ultimate luxury villa with private pool, butler service and breathtaking views.",
    amenities: ["6 Guests", "Private Pool", "Breakfast"],
    capacity: 6,
    status: "Available",
  },
];

const Rooms = () => {

  const navigate = useNavigate();

  const handleViewDetails = (roomId) => {
    navigate(`/room-details/${roomId}`);
  };

  return (
    <section className="rooms" id="rooms">

      <div
        className="section-title"
        data-aos="fade-up"
        data-aos-delay="100"
      >

        <span>LUXURY ACCOMMODATIONS</span>

        <div className="section-divider"></div>

        <h2>Choose Your Perfect Stay</h2>

        <p>
          Discover beautifully designed rooms and villas crafted for comfort,
          elegance and unforgettable experiences.
        </p>

      </div>


      <div className="rooms-container">

        {rooms.map((room, index) => (

          <div
            className="room-card"
            key={room.id}
            data-aos="zoom-in"
            data-aos-delay={index * 200}
          >

            <div className="room-image">

              <img
                src={room.image}
                alt={room.roomName}
              />

            </div>


            <div className="room-content">

              <h3>{room.roomName}</h3>

              <p>{room.description}</p>


              <div className="room-features">

                {room.amenities.map((feature, i) => (
                  <span key={i}>
                    {feature}
                  </span>
                ))}

              </div>


              <div className="room-footer">

                <div>

                  <small>
                    Starting From
                  </small>

                  <h4>
                    ₹{room.price}
                  </h4>

                </div>


                <button
                  onClick={() => handleViewDetails(room.id)}
                >
                  View Details
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
};

export default Rooms;