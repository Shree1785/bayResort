
import { useState } from "react";
import Swal from "sweetalert2";
import DatePicker from "react-datepicker";
import Select from "react-select";
import "react-datepicker/dist/react-datepicker.css";
import "./BookingBar.css";

const getLocalDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const getNextDate = (selectedDate) => {
  const date = new Date(selectedDate);
  date.setDate(date.getDate() + 1);

  return date;
};

/* ===========================
      DROPDOWN OPTIONS
=========================== */

const adultOptions = Array.from(
  { length: 30 },
  (_, i) => ({
    value: i + 1,
    label: `${i + 1} ${i === 0 ? "Adult" : "Adults"}`
  })
);

const childrenOptions = Array.from(
  { length: 26 },
  (_, i) => ({
    value: i,
    label: `${i} ${i === 1 ? "Child" : "Children"}`
  })
);

const roomOptions = [1, 2, 3, 4, 5].map(
  (number) => ({
    value: number,
    label: `${number} ${number === 1 ? "Room" : "Rooms"}`
  })
);

const BookingBar = () => {

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(getNextDate(today));

  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);

  const handleCheckInChange = (date) => {

    if (!date) return;

    setCheckIn(date);

    if (!checkOut || checkOut <= date) {
      setCheckOut(getNextDate(date));
    }
  };

  const handleCheckAvailability = () => {

    if (!checkIn || !checkOut) {

      Swal.fire({
        icon: "warning",
        title: "Select Your Dates",
        text: "Please select check-in and check-out dates.",
        confirmButtonColor: "#d4af37"
      });

      return;
    }

    if (checkIn < today || checkOut <= checkIn) {

      Swal.fire({
        icon: "warning",
        title: "Invalid Dates",
        text: "Please select valid check-in and check-out dates.",
        confirmButtonColor: "#d4af37"
      });

      return;
    }

    if (adults + children > rooms * 6 || adults < rooms) {

      Swal.fire({
        icon: "warning",
        title: "Invalid Guest Selection",
        text: "Please select a suitable number of guests and rooms.",
        confirmButtonColor: "#d4af37"
      });

      return;
    }

    Swal.fire({
      icon: "info",
      title: "Booking Details",
      text: `Check-in: ${getLocalDate(checkIn)} | Check-out: ${getLocalDate(checkOut)} | Adults: ${adults} | Children: ${children} | Rooms: ${rooms}`,
      confirmButtonText: "OK",
      confirmButtonColor: "#d4af37"
    });
  };

  return (
    <div className="booking-wrapper">

      <div className="booking-bar">

        {/* CHECK IN */}

        <div className="booking-item">

          <span id="check-in-label">CHECK IN</span>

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
          />

        </div>

        {/* CHECK OUT */}

        <div className="booking-item">

          <span id="check-out-label">CHECK OUT</span>

          <DatePicker
            selected={checkOut}
            onChange={(date) => {
              if (date) setCheckOut(date);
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
          />

        </div>

        {/* GUESTS */}

        <div className="booking-item">

          <span>GUESTS</span>

          <div className="booking-guests">

            {/* Adults Dropdown */}

            <Select
              options={adultOptions}
              value={adultOptions.find(
                (option) => option.value === adults
              )}
              onChange={(option) => {
                if (option) setAdults(option.value);
              }}
              className="resort-select"
              classNamePrefix="resort-select"
              aria-label="Number of adults"
              isSearchable={false}
              isClearable={false}
              menuPlacement="auto"
              maxMenuHeight={220}
            />

            {/* Children Dropdown */}

            <Select
              options={childrenOptions}
              value={childrenOptions.find(
                (option) => option.value === children
              )}
              onChange={(option) => {
                if (option) setChildren(option.value);
              }}
              className="resort-select"
              classNamePrefix="resort-select"
              aria-label="Number of children"
              isSearchable={false}
              isClearable={false}
              menuPlacement="auto"
              maxMenuHeight={220}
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
              if (option) setRooms(option.value);
            }}
            className="resort-select"
            classNamePrefix="resort-select"
            aria-label="Number of rooms"
            isSearchable={false}
            isClearable={false}
            menuPlacement="auto"
            maxMenuHeight={220}
          />

        </div>

        {/* CHECK AVAILABILITY BUTTON */}

        <button
          type="button"
          className="booking-btn"
          onClick={handleCheckAvailability}
        >
          CHECK AVAILABILITY
        </button>

      </div>

    </div>
  );
};

export default BookingBar;
