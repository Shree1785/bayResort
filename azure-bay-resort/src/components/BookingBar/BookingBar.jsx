import { useState, useEffect, useRef } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import DatePicker from "react-datepicker";
import Select from "react-select";

import "react-datepicker/dist/react-datepicker.css";
import "./BookingBar.css";

/* ===========================
      ORIGINAL ROOM IMAGES
=========================== */

import deluxeRoom from "../../assets/images/deluxe-room.jpg";
import executiveSuite from "../../assets/images/executive-suite.jpg";
import presidentialVilla from "../../assets/images/presidential-villa.jpg";

const roomImages = {
  "Deluxe Ocean Room": deluxeRoom,
  "Executive Suite": executiveSuite,
  "Presidential Villa": presidentialVilla,
};

/* ===========================
      HELPER FUNCTIONS
=========================== */

const getLocalDate = (date) => {
  const year = date.getFullYear();

  const month = String(
    date.getMonth() + 1
  ).padStart(2, "0");

  const day = String(
    date.getDate()
  ).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const getNextDate = (selectedDate) => {
  const date = new Date(selectedDate);

  date.setDate(date.getDate() + 1);

  return date;
};

const formatDisplayDate = (date) => {
  if (!date) return "";

  const [year, month, day] = date
    .slice(0, 10)
    .split("-")
    .map(Number);

  return new Date(
    year,
    month - 1,
    day
  ).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatPrice = (price) => {
  return Number(price).toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });
};

/* ===========================
      DROPDOWN OPTIONS
=========================== */

const adultOptions = Array.from(
  { length: 30 },
  (_, i) => ({
    value: i + 1,
    label: `${i + 1} ${i === 0 ? "Adult" : "Adults"}`,
  })
);

const childrenOptions = Array.from(
  { length: 26 },
  (_, i) => ({
    value: i,
    label: `${i} ${i === 1 ? "Child" : "Children"}`,
  })
);

const roomOptions = [1, 2, 3, 4, 5].map(
  (number) => ({
    value: number,
    label: `${number} ${number === 1 ? "Room" : "Rooms"}`,
  })
);

/* ===========================
      BOOKING BAR COMPONENT
=========================== */

const BookingBar = ({ onBookRoom }) => {

  const today = new Date();

  today.setHours(0, 0, 0, 0);

  const [checkIn, setCheckIn] = useState(today);

  const [checkOut, setCheckOut] = useState(
    getNextDate(today)
  );

  const [adults, setAdults] = useState(2);

  const [children, setChildren] = useState(0);

  const [rooms, setRooms] = useState(1);

  const [loading, setLoading] = useState(false);

  const [availableRooms, setAvailableRooms] =
    useState([]);

  const [searchDetails, setSearchDetails] =
    useState(null);

  const [hasSearched, setHasSearched] =
    useState(false);

  const resultsRef = useRef(null);

  /* ===========================
        RESET SEARCH RESULTS
  =========================== */

  const resetResults = () => {
    setAvailableRooms([]);
    setSearchDetails(null);
    setHasSearched(false);
  };

  /* ===========================
        SCROLL TO RESULTS
  =========================== */

  useEffect(() => {

    if (!hasSearched || !resultsRef.current) {
      return;
    }

    const timer = setTimeout(() => {

      if (!resultsRef.current) return;

      const navbarOffset = 110;

      const sectionPosition =
        resultsRef.current.getBoundingClientRect().top +
        window.scrollY -
        navbarOffset;

      window.scrollTo({
        top: Math.max(0, sectionPosition),
        behavior: "smooth",
      });

    }, 150);

    return () => clearTimeout(timer);

  }, [hasSearched]);

  /* ===========================
        CHECK IN CHANGE
  =========================== */

  const handleCheckInChange = (date) => {

    if (!date) return;

    setCheckIn(date);

    if (!checkOut || checkOut <= date) {
      setCheckOut(getNextDate(date));
    }

    resetResults();
  };

  /* ===========================
        CHECK AVAILABILITY
  =========================== */

  const handleCheckAvailability = async () => {

    if (loading) return;

    if (!checkIn || !checkOut) {

      Swal.fire({
        icon: "warning",
        title: "Select Your Dates",
        text: "Please select check-in and check-out dates.",
        confirmButtonColor: "#D4AF37",
      });

      return;
    }

    if (checkIn < today || checkOut <= checkIn) {

      Swal.fire({
        icon: "warning",
        title: "Invalid Dates",
        text: "Please select valid check-in and check-out dates.",
        confirmButtonColor: "#D4AF37",
      });

      return;
    }

    if (
      adults + children > rooms * 6 ||
      adults < rooms
    ) {

      Swal.fire({
        icon: "warning",
        title: "Invalid Guest Selection",
        text: "Please select a suitable number of guests and rooms.",
        confirmButtonColor: "#D4AF37",
      });

      return;
    }

    try {

      setLoading(true);

      resetResults();

      const response = await axios.get(
        "http://localhost:5000/api/rooms/check-availability",
        {
          params: {
            checkIn: getLocalDate(checkIn),
            checkOut: getLocalDate(checkOut),
            adults,
            children,
            rooms,
          },
          timeout: 10000,
        }
      );

      if (
        !response.data.success ||
        !Array.isArray(response.data.rooms) ||
        !response.data.searchDetails
      ) {
        throw new Error(
          response.data.message ||
          "Unable to check room availability."
        );
      }

      setAvailableRooms(response.data.rooms);

      setSearchDetails(
        response.data.searchDetails
      );

      setHasSearched(true);

    } catch (error) {

      console.error(
        "Availability error:",
        error
      );

      Swal.fire({
        icon: "error",
        title: "Unable to Check Availability",
        text:
          error.response?.data?.message ||
          error.message ||
          "Please try again later.",
        confirmButtonColor: "#D4AF37",
      });

    } finally {

      setLoading(false);

    }
  };

  /* ===========================
        BOOK AVAILABLE ROOM
  =========================== */

  const handleBookNow = (room) => {

    if (!room || !searchDetails) return;

    if (
      room.availableRooms <
      searchDetails.rooms
    ) {

      Swal.fire({
        icon: "warning",
        title: "Room Unavailable",
        text: "Please check room availability again.",
        confirmButtonColor: "#D4AF37",
      });

      return;
    }

    if (typeof onBookRoom === "function") {

      onBookRoom(room, searchDetails);

    } else {

      Swal.fire({
        icon: "error",
        title: "Booking Unavailable",
        text: "Unable to open the booking form.",
        confirmButtonColor: "#D4AF37",
      });

    }
  };

  /* ===========================
        RETURN JSX
  =========================== */

  return (

    <div className="booking-wrapper">

      <div className="booking-bar">

        {/* CHECK IN */}

        <div className="booking-item">

          <span id="check-in-label">
            CHECK IN
          </span>

          <DatePicker
            selected={checkIn}
            onChange={handleCheckInChange}
            minDate={today}
            dateFormat="dd MMM yyyy"
            className="booking-input"
            calendarClassName="resort-calendar"
            popperClassName="resort-calendar-popper"
            placeholderText="Select Check-in"
            ariaLabelledBy="check-in-label"
            showIcon
            toggleCalendarOnIconClick
            disabled={loading}
          />

        </div>

        {/* CHECK OUT */}

        <div className="booking-item">

          <span id="check-out-label">
            CHECK OUT
          </span>

          <DatePicker
            selected={checkOut}
            onChange={(date) => {

              if (date) {

                setCheckOut(date);

                resetResults();

              }

            }}
            minDate={getNextDate(checkIn || today)}
            dateFormat="dd MMM yyyy"
            className="booking-input"
            calendarClassName="resort-calendar"
            popperClassName="resort-calendar-popper"
            placeholderText="Select Check-out"
            ariaLabelledBy="check-out-label"
            showIcon
            toggleCalendarOnIconClick
            disabled={loading}
          />

        </div>

        {/* GUESTS */}

        <div className="booking-item">

          <span>GUESTS</span>

          <div className="booking-guests">

            {/* ADULTS */}

            <Select
              options={adultOptions}
              value={adultOptions.find(
                (option) => option.value === adults
              )}
              onChange={(option) => {

                if (option) {

                  setAdults(option.value);

                  resetResults();

                }

              }}
              className="resort-select"
              classNamePrefix="resort-select"
              aria-label="Number of adults"
              isSearchable={false}
              isClearable={false}
              menuPlacement="auto"
              maxMenuHeight={220}
              isDisabled={loading}
            />

            {/* CHILDREN */}

            <Select
              options={childrenOptions}
              value={childrenOptions.find(
                (option) => option.value === children
              )}
              onChange={(option) => {

                if (option) {

                  setChildren(option.value);

                  resetResults();

                }

              }}
              className="resort-select"
              classNamePrefix="resort-select"
              aria-label="Number of children"
              isSearchable={false}
              isClearable={false}
              menuPlacement="auto"
              maxMenuHeight={220}
              isDisabled={loading}
            />

          </div>

        </div>

        {/* ROOMS */}

        <div className="booking-item">

          <span>ROOMS</span>

          <Select
            options={roomOptions}
            value={roomOptions.find(
              (option) => option.value === rooms
            )}
            onChange={(option) => {

              if (option) {

                setRooms(option.value);

                resetResults();

              }

            }}
            className="resort-select"
            classNamePrefix="resort-select"
            aria-label="Number of rooms"
            isSearchable={false}
            isClearable={false}
            menuPlacement="auto"
            maxMenuHeight={220}
            isDisabled={loading}
          />

        </div>

        {/* CHECK AVAILABILITY BUTTON */}

        <button
          type="button"
          className="booking-btn"
          onClick={handleCheckAvailability}
          disabled={loading}
        >

          {loading
            ? "CHECKING..."
            : "CHECK AVAILABILITY"}

        </button>

      </div>

      {/* ===========================
          AVAILABLE ROOM RESULTS
      =========================== */}

      {hasSearched && (

        <section
          ref={resultsRef}
          className="availability-results"
          aria-live="polite"
        >

          <div className="availability-header">

            <span className="availability-subtitle">
              YOUR PERFECT STAY
            </span>

            <h2>Available Rooms</h2>

            {searchDetails && (

              <p className="availability-search-summary">

                {formatDisplayDate(
                  searchDetails.checkIn
                )}

                {" — "}

                {formatDisplayDate(
                  searchDetails.checkOut
                )}

                {" | "}

                {searchDetails.totalNights} Night(s)

                {" | "}

                {searchDetails.adults} Adult(s)

                {" | "}

                {searchDetails.children} Child(ren)

                {" | "}

                {searchDetails.rooms} Room(s)

              </p>

            )}

            <button
              type="button"
              className="availability-close"
              onClick={resetResults}
              aria-label="Close availability results"
            >
              ✕
            </button>

          </div>

          {/* NO AVAILABLE ROOMS */}

          {availableRooms.length === 0 ? (

            <div className="availability-empty">

              <h3>No Rooms Available</h3>

              <p>
                Please try different dates or
                change your guest and room selection.
              </p>

            </div>

          ) : (

            <div className="availability-grid">

              {availableRooms.map((room) => (

                <div
                  className="availability-card"
                  key={room._id}
                >

                  {/* ORIGINAL ROOM IMAGE */}

                  <div className="availability-image">

                    {(
                      roomImages[room.roomName] ||
                      room.image
                    ) && (

                      <img
                        src={
                          roomImages[room.roomName] ||
                          room.image
                        }
                        alt={room.roomName}
                      />

                    )}

                    <span className="availability-badge">

                      {room.availableRooms} Available

                    </span>

                  </div>

                  {/* ROOM INFORMATION */}

                  <div className="availability-card-content">

                    <h3>{room.roomName}</h3>

                    <p className="availability-description">
                      {room.description}
                    </p>

                    {/* ROOM DETAILS */}

                    <div className="availability-room-details">

                      <span>
                        👥 {room.capacity} Guests per room
                      </span>

                      <span>
                        🛏️ {room.requestedRooms} Room(s)
                      </span>

                      <span>
                        🌙 {room.totalNights} Night(s)
                      </span>

                    </div>

                    {/* AMENITIES */}

                    <div className="availability-amenities">

                      {(room.amenities || []).map(
                        (amenity, index) => (

                          <span key={index}>
                            ✓ {amenity}
                          </span>

                        )
                      )}

                    </div>

                    {/* PRICE DETAILS */}

                    <div className="availability-price">

                      <div>

                        <small>
                          Price per night / room
                        </small>

                        <h4>
                          {formatPrice(room.pricePerNight)}
                        </h4>

                      </div>

                      <div>

                        <small>Total stay amount</small>

                        <h3>
                          {formatPrice(room.totalAmount)}
                        </h3>

                      </div>

                    </div>

                    {/* BOOK NOW BUTTON */}

                    <button
                      type="button"
                      className="availability-book-btn"
                      onClick={() => handleBookNow(room)}
                      disabled={
                        loading ||
                        room.availableRooms <
                          room.requestedRooms
                      }
                    >
                      BOOK NOW
                      <span aria-hidden="true"> →</span>
                    </button>

                  </div>

                </div>

              ))}

            </div>

          )}

        </section>

      )}

    </div>

  );
};

export default BookingBar;