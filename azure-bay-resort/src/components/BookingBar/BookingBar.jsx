import "./BookingBar.css";

const BookingBar = () => {
  return (
    <div className="booking-wrapper">

      <div className="booking-bar">

        <div className="booking-item">
          <span>CHECK IN</span>
          <h4>24 May 2025</h4>
        </div>

        <div className="booking-item">
          <span>CHECK OUT</span>
          <h4>26 May 2025</h4>
        </div>

        <div className="booking-item">
          <span>GUESTS</span>
          <h4>2 Adults, 0 Children</h4>
        </div>

        <div className="booking-item">
          <span>ROOMS</span>
          <h4>1 Room</h4>
        </div>

        <button className="booking-btn">
          CHECK AVAILABILITY
        </button>

      </div>

    </div>
  );
};

export default BookingBar;