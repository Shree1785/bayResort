import "./BookingModal.css";
import { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";

const roomDetails = {
  "Deluxe Ocean Room": {
    price: "₹12,999 / Night",
    guests: "2 Guests",
    feature1: "Free WiFi",
    feature2: "Breakfast Included",
  },

  "Executive Suite": {
    price: "₹18,999 / Night",
    guests: "4 Guests",
    feature1: "Sea View",
    feature2: "Breakfast Included",
  },

  "Presidential Villa": {
    price: "₹34,999 / Night",
    guests: "6 Guests",
    feature1: "Private Pool",
    feature2: "Butler Service",
  },

  "Dining Reservation": {
    price: "Table Reservation",
    guests: "Dining Guest",
    feature1: "Fine Dining",
    feature2: "Ocean View Experience",
  },
};


const BookingModal = ({ isOpen, onClose, roomType }) => {

  const initialState = {
    name: "",
    email: "",
    phone: "",
    roomType: roomType || "Deluxe Ocean Room",
    checkIn: "",
    checkOut: "",
    guests: 1,
    specialRequest: "",
  };


  const [booking, setBooking] = useState(initialState);


  useEffect(() => {

    if (roomType) {

      setBooking((prev) => ({
        ...prev,
        roomType,
      }));

    }

  }, [roomType]);


  const handleChange = (e) => {

    setBooking({
      ...booking,
      [e.target.name]: e.target.value,
    });

  };


  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:5000/api/booking",
        booking
      );


      await Swal.fire({

        icon: "success",

        title: "Booking Confirmed!",

        html: `
          <p>Thank you for choosing <b>Azure Bay Resort</b>.</p>
          <p>Your booking request has been received successfully.</p>
          <p>📧 A confirmation email has been sent.</p>
          <p>We look forward to welcoming you!</p>
        `,

        confirmButtonText: "Done",

        confirmButtonColor: "#D4AF37",

      });


      setBooking({

        ...initialState,

        roomType:
          roomType || "Deluxe Ocean Room",

      });


      onClose();


    } catch (error) {

      console.error(error);


      Swal.fire({

        icon: "error",

        title: "Booking Failed",

        text: "Something went wrong. Please try again.",

        confirmButtonColor: "#D4AF37",

      });

    }

  };


  if (!isOpen) return null;


  const isDiningReservation =
    booking.roomType === "Dining Reservation";


  return (

    <div className="booking-overlay">

      <div className="booking-modal">


        {/* CLOSE BUTTON */}

        <button
          className="close-btn"
          onClick={onClose}
        >
          ×
        </button>


        {/* TITLE */}

        <h2>
          {isDiningReservation
            ? "Reserve Your Table"
            : "Book Your Stay"}
        </h2>


        <p>
          {isDiningReservation
            ? "Reserve your dining experience at Azure Bay Resort."
            : "Reserve your luxury experience at Azure Bay Resort."}
        </p>


        {/* BOOKING SUMMARY */}

        <div className="booking-summary">

          <h3>
            {isDiningReservation
              ? "Dining Reservation"
              : "Booking Summary"}
          </h3>


          <div className="summary-card">

            <h4>
              {booking.roomType}
            </h4>


            <p>
              💰 {roomDetails[booking.roomType]?.price}
            </p>


            <p>
              👥 {roomDetails[booking.roomType]?.guests}
            </p>


            <p>
              ⭐ {roomDetails[booking.roomType]?.feature1}
            </p>


            <p>
              🍽 {roomDetails[booking.roomType]?.feature2}
            </p>

          </div>

        </div>


        {/* FORM */}

        <form
          className="booking-form"
          onSubmit={handleSubmit}
        >

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={booking.name}
            onChange={handleChange}
            required
          />


          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={booking.email}
            onChange={handleChange}
            required
          />


          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={booking.phone}
            onChange={handleChange}
            required
          />


          <input
            type="text"
            value={booking.roomType}
            readOnly
          />


          {/* DATE / TIME */}

          <div className="date-row">

            <input
              type="date"
              name="checkIn"
              value={booking.checkIn}
              onChange={handleChange}
              required
            />

            <input
              type="date"
              name="checkOut"
              value={booking.checkOut}
              onChange={handleChange}
              required
            />

          </div>


          {/* GUESTS */}

          <input
            type="number"
            name="guests"
            min="1"
            value={booking.guests}
            onChange={handleChange}
            required
          />


          {/* SPECIAL REQUEST */}

          <textarea
            rows="4"
            name="specialRequest"
            placeholder="Special Requests"
            value={booking.specialRequest}
            onChange={handleChange}
          />


          {/* SUBMIT */}

          <button
            type="submit"
            className="confirm-btn"
          >
            {isDiningReservation
              ? "Confirm Table Reservation"
              : "Confirm Booking"}
          </button>

        </form>

      </div>

    </div>

  );

};


export default BookingModal;