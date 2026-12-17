import "./RoomModal.css";

import deluxeRoom from "../../assets/images/deluxe-room.jpg";
import executiveSuite from "../../assets/images/executive-suite.jpg";
import presidentialVilla from "../../assets/images/presidential-villa.jpg";

const roomImages = {
  "Deluxe Ocean Room": deluxeRoom,
  "Executive Suite": executiveSuite,
  "Presidential Villa": presidentialVilla,
};

const RoomModal = ({ room, onClose, openBooking }) => {
  if (!room) return null;

  return (
    <div className="room-modal-overlay" onClick={onClose}>
      <div className="room-modal" onClick={(e) => e.stopPropagation()}>

        <button className="close-btn" onClick={onClose}>
          ✕
        </button>

        <img
          src={roomImages[room.roomName] || room.image}
          alt={room.roomName}
          className="modal-image"
        />

        <div className="modal-content">

          <h2>{room.roomName}</h2>

          <h3>₹{room.price} / Night</h3>

          <p>
            <strong>Room Type :</strong> {room.roomType}
          </p>

          <p>
            <strong>Guests :</strong> {room.capacity}
          </p>

          <p>
            <strong>Status :</strong> {room.status}
          </p>

          <h4>Amenities</h4>

          <div className="modal-features">
            {room.amenities.map((item, index) => (
              <span key={index}>✓ {item}</span>
            ))}
          </div>

          <h4>Description</h4>

          <p>{room.description}</p>

          <button
            className="book-btn"
            onClick={() => {
              onClose();
              openBooking(room.roomName);
            }}
          >
            Book Now
          </button>

        </div>

      </div>
    </div>
  );
};

export default RoomModal;