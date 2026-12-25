import "./BookingModal.css";
import "../BookingBar/BookingBar.css";

import { useState, useEffect, useRef } from "react";
import axios from "axios";
import Swal from "sweetalert2";

import DatePicker from "react-datepicker";
import Select from "react-select";
import "react-datepicker/dist/react-datepicker.css";

import PhoneInput, {
  isValidPhoneNumber,
} from "react-phone-number-input/max";

import "react-phone-number-input/style.css";

// =========================
// ROOM DETAILS
// =========================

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

// =========================
// DATE HELPERS
// =========================

const formatDate = (date) => {
  if (!date) return "";

  const year = date.getFullYear();

  const month = String(
    date.getMonth() + 1
  ).padStart(2, "0");

  const day = String(
    date.getDate()
  ).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const parseDate = (date) => {
  if (!date) return null;

  const [year, month, day] = date
    .split("-")
    .map(Number);

  return new Date(year, month - 1, day);
};

const getNextDate = (date) => {
  const nextDate = new Date(date);

  nextDate.setDate(nextDate.getDate() + 1);

  return nextDate;
};

const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(amount));
};

const displayDate = (date) => {
  if (!date) return "";

  return parseDate(date).toLocaleDateString(
    "en-GB",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }
  );
};

// =========================
// DINING TIME SLOTS
// =========================

const timeOptions = [
  {
    label: "BREAKFAST",
    options: [
      { value: "07:00", label: "07:00 AM" },
      { value: "08:00", label: "08:00 AM" },
      { value: "09:00", label: "09:00 AM" },
      { value: "10:00", label: "10:00 AM" },
    ],
  },

  {
    label: "LUNCH",
    options: [
      { value: "12:00", label: "12:00 PM" },
      { value: "13:00", label: "01:00 PM" },
      { value: "14:00", label: "02:00 PM" },
    ],
  },

  {
    label: "DINNER",
    options: [
      { value: "19:00", label: "07:00 PM" },
      { value: "20:00", label: "08:00 PM" },
      { value: "21:00", label: "09:00 PM" },
      { value: "22:00", label: "10:00 PM" },
    ],
  },
];

// =========================
// INITIAL BOOKING STATE
// =========================

const createInitialState = (
  roomType,
  bookingDetails
) => {
  return {
    name: "",
    email: "",
    phone: "",

    roomType:
      bookingDetails?.roomType ||
      roomType ||
      "Deluxe Ocean Room",

    checkIn: bookingDetails?.checkIn || "",

    checkOut: bookingDetails?.checkOut || "",

    reservationDate: "",

    reservationTime: "",

    guests: Number(
      bookingDetails?.guests ?? 1
    ),

    specialRequest: "",
  };
};

// =========================
// BOOKING MODAL
// =========================

const BookingModal = ({
  isOpen,
  onClose,
  roomType,
  bookingDetails = null,
}) => {
  const [booking, setBooking] = useState(() =>
    createInitialState(roomType, bookingDetails)
  );

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [bookedTimes, setBookedTimes] =
    useState([]);

  const [isLoadingSlots, setIsLoadingSlots] =
    useState(false);

  const [slotsError, setSlotsError] =
    useState("");

  const [loadedDate, setLoadedDate] =
    useState("");

  // Calendar and dropdown controls

  const [isTimeMenuOpen, setIsTimeMenuOpen] = useState(false);

  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const reservationCalendarRef = useRef(null);

  const slotRequestRef = useRef(0);

  const isDiningReservation =
    booking.roomType === "Dining Reservation";

  const isAvailabilityBooking =
    Boolean(bookingDetails?.roomId) &&
    !isDiningReservation;

  const today = new Date();

  today.setHours(0, 0, 0, 0);

  const diningToday = parseDate(
    new Date(Date.now() + 330 * 60 * 1000)
      .toISOString()
      .slice(0, 10)
  );

  // =========================
  // RESET AND PREFILL FORM
  // =========================

  useEffect(() => {
    if (isOpen) {
      setBooking(
        createInitialState(
          roomType,
          bookingDetails
        )
      );

      setBookedTimes([]);

      setLoadedDate("");

      setSlotsError("");

      setIsLoadingSlots(false);
    }

    return () => {
      slotRequestRef.current += 1;
    };
  }, [isOpen, roomType, bookingDetails]);

  // =========================
  // PREVENT BACKGROUND SCROLL
  // =========================

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;
    };
  }, [isOpen]);

  // =========================
  // CLOSE CALENDAR
  // =========================

  const closeCalendar = () => {
    setIsCalendarOpen(false);

    reservationCalendarRef.current?.setOpen(false);
  };

  // =========================
  // CLOSE MODAL
  // =========================

  const handleClose = () => {
    if (isSubmitting) return;

    closeCalendar();

    setIsTimeMenuOpen(false);

    onClose();
  };

  // =========================
  // FETCH BOOKED DINING SLOTS
  // =========================

  const fetchBookedSlots = async (date) => {
    if (!date) return;

    const requestId =
      ++slotRequestRef.current;

    setIsLoadingSlots(true);

    setSlotsError("");

    try {
      const response = await axios.get(
        "http://localhost:5000/api/booking/dining-slots",
        {
          params: {
            date: date,
          },

          timeout: 10000,
        }
      );

      if (
        requestId !== slotRequestRef.current
      ) {
        return;
      }

      if (
        !response.data.success ||
        !Array.isArray(
          response.data.bookedTimes
        )
      ) {
        throw new Error(
          "Invalid availability response"
        );
      }

      const reservedTimes =
        response.data.bookedTimes;

      setBookedTimes(reservedTimes);

      setLoadedDate(date);

      setBooking((prev) => {
        if (
          prev.reservationDate === date &&
          reservedTimes.includes(
            prev.reservationTime
          )
        ) {
          return {
            ...prev,
            reservationTime: "",
          };
        }

        return prev;
      });
    } catch (error) {
      if (
        requestId !== slotRequestRef.current
      ) {
        return;
      }

      console.error(
        "Error fetching dining slots:",
        error
      );

      setLoadedDate("");

      setSlotsError(
        "Unable to check availability. Please try again."
      );
    } finally {
      if (
        requestId === slotRequestRef.current
      ) {
        setIsLoadingSlots(false);
      }
    }
  };

  // =========================
  // LOAD SLOTS ON DATE CHANGE
  // =========================

  useEffect(() => {
    if (
      !isOpen ||
      !isDiningReservation ||
      !booking.reservationDate
    ) {
      return;
    }

    fetchBookedSlots(
      booking.reservationDate
    );

    return () => {
      slotRequestRef.current += 1;
    };
  }, [
    isOpen,
    isDiningReservation,
    booking.reservationDate,
  ]);

  // =========================
  // HANDLE INPUTS
  // =========================

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (
      isAvailabilityBooking &&
      [
        "roomType",
        "checkIn",
        "checkOut",
        "guests",
        "adults",
        "children",
        "rooms",
      ].includes(name)
    ) {
      return;
    }

    setBooking((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =========================
  // INTERNATIONAL PHONE INPUT
  // =========================

  const handlePhoneChange = (value) => {
    setBooking((prev) => ({
      ...prev,
      phone: value || "",
    }));
  };

  // =========================
  // HANDLE DINING DATE
  // =========================

  const handleReservationDate = (date) => {
    const selectedDate = formatDate(date);

    if (
      selectedDate === booking.reservationDate
    ) {
      return;
    }

    slotRequestRef.current += 1;

    setBookedTimes([]);

    setLoadedDate("");

    setSlotsError("");

    setIsLoadingSlots(
      Boolean(selectedDate)
    );

    setBooking((prev) => ({
      ...prev,

      reservationDate: selectedDate,

      reservationTime: "",

      checkIn: selectedDate,

      checkOut: selectedDate,
    }));
  };

  // =========================
  // ROOM CHECK-IN
  // =========================

  const handleCheckIn = (date) => {
    if (isAvailabilityBooking) return;

    const selectedDate = formatDate(date);

    setBooking((prev) => ({
      ...prev,

      checkIn: selectedDate,

      checkOut:
        selectedDate &&
        (
          !prev.checkOut ||
          prev.checkOut <= selectedDate
        )
          ? formatDate(getNextDate(date))
          : selectedDate
            ? prev.checkOut
            : "",
    }));
  };

  // =========================
  // DISABLE PAST TIME SLOTS
  // =========================

  const isPastTime = (time) => {
    if (!booking.reservationDate) {
      return true;
    }

    const selectedDateTime = new Date(
      `${booking.reservationDate}T${time}:00+05:30`
    );

    return selectedDateTime <= new Date();
  };

  // =========================
  // GROUPED DINING TIMINGS
  // =========================

  const availableTimeOptions =
    timeOptions.map((group) => ({
      ...group,

      options: group.options.map((option) => {
        const alreadyBooked =
          bookedTimes.includes(option.value);

        const pastTime =
          isPastTime(option.value);

        return {
          ...option,

          alreadyBooked,

          isDisabled:
            alreadyBooked ||
            pastTime ||
            isLoadingSlots ||
            Boolean(slotsError) ||
            loadedDate !==
              booking.reservationDate,

          label: alreadyBooked
            ? `${option.label} - Already Booked`
            : pastTime
              ? `${option.label} - Unavailable`
              : option.label,
        };
      }),
    }));

  // =========================
  // HANDLE SUBMIT
  // =========================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    // =========================
    // INTERNATIONAL PHONE VALIDATION
    // =========================

    if (
      !booking.phone ||
      !isValidPhoneNumber(booking.phone)
    ) {
      Swal.fire({
        icon: "warning",
        title: "Invalid Phone Number",
        text: "Please select your country and enter a valid phone number.",
        confirmButtonColor: "#D4AF37",
      });

      return;
    }

    // =========================
    // GUEST VALIDATION
    // =========================

    const guestCount = Number(booking.guests);

    if (
      !Number.isInteger(guestCount) ||
      guestCount < 1
    ) {
      Swal.fire({
        icon: "warning",
        title: "Invalid Guest Selection",
        text: "Please enter a valid number of guests.",
        confirmButtonColor: "#D4AF37",
      });

      return;
    }

    // =========================
    // DINING VALIDATION
    // =========================

    if (isDiningReservation) {
      if (
        !booking.reservationDate ||
        !booking.reservationTime
      ) {
        Swal.fire({
          icon: "warning",
          title: "Select Date and Time",
          text: "Please select your reservation date and time.",
          confirmButtonColor: "#D4AF37",
        });

        return;
      }

      if (
        isPastTime(booking.reservationTime)
      ) {
        Swal.fire({
          icon: "warning",
          title: "Invalid Reservation Time",
          text: "Please select a future reservation time.",
          confirmButtonColor: "#D4AF37",
        });

        return;
      }

      if (
        isLoadingSlots ||
        slotsError ||
        loadedDate !==
          booking.reservationDate
      ) {
        Swal.fire({
          icon: "warning",
          title: "Availability Not Verified",
          text: "Please check the available timings again.",
          confirmButtonColor: "#D4AF37",
        });

        return;
      }

      if (
        bookedTimes.includes(
          booking.reservationTime
        )
      ) {
        Swal.fire({
          icon: "warning",
          title: "Time Slot Already Booked!",
          text: "Please select another reservation time.",
          confirmButtonColor: "#D4AF37",
        });

        return;
      }
    } else {
      // =========================
      // ROOM BOOKING VALIDATION
      // =========================

      if (
        !booking.checkIn ||
        !booking.checkOut ||
        booking.checkIn < formatDate(today) ||
        booking.checkOut <= booking.checkIn
      ) {
        Swal.fire({
          icon: "warning",
          title: "Invalid Dates",
          text: "Please select valid check-in and check-out dates.",
          confirmButtonColor: "#D4AF37",
        });

        return;
      }
    }

    setIsSubmitting(true);

    try {
      // =========================
      // PREPARE BOOKING DATA
      // =========================

      let bookingData = {
        ...booking,

        phone: booking.phone,

        guests: guestCount,
      };

      // Booking from availability results

      if (isAvailabilityBooking) {
        bookingData = {
          ...bookingData,

          roomId: bookingDetails.roomId,

          roomType: bookingDetails.roomType,

          checkIn: bookingDetails.checkIn,

          checkOut: bookingDetails.checkOut,

          adults: Number(
            bookingDetails.adults
          ),

          children: Number(
            bookingDetails.children
          ),

          rooms: Number(
            bookingDetails.rooms
          ),

          guests: Number(
            bookingDetails.guests
          ),
        };
      } else if (!isDiningReservation) {
        // Normal booking from navbar

        bookingData = {
          ...bookingData,

          adults: guestCount,

          children: 0,

          rooms: 1,
        };
      }

      // =========================
      // SEND BOOKING TO BACKEND
      // =========================

      const response = await axios.post(
        "http://localhost:5000/api/booking",
        bookingData
      );

      // =========================
      // SUCCESS MESSAGE
      // =========================

      await Swal.fire({
        icon: "success",

        title: isDiningReservation
          ? "Reservation Request Received!"
          : "Booking Request Received!",

        html: `
          <p>
            Thank you for choosing
            <b>Azure Bay Resort</b>.
          </p>

          <p>
            Your request has been received
            successfully.
          </p>

          ${
            response.data.emailsSent === true
              ? "<p>📧 An email notification has been sent.</p>"
              : ""
          }

          <p>
            We look forward to welcoming you!
          </p>
        `,

        confirmButtonText: "Done",

        confirmButtonColor: "#D4AF37",
      });

      setBooking(
        createInitialState(
          roomType,
          bookingDetails
        )
      );

      setBookedTimes([]);

      setLoadedDate("");
      setIsTimeMenuOpen(false);
      setIsCalendarOpen(false);

      onClose();
    } catch (error) {
      console.error(error);

      // =========================
      // DINING BOOKING CONFLICT
      // =========================

      if (
        isDiningReservation &&
        error.response?.status === 409
      ) {
        setBooking((prev) => ({
          ...prev,
          reservationTime: "",
        }));

        await fetchBookedSlots(
          booking.reservationDate
        );

        await Swal.fire({
          icon: "warning",

          title: "Time Slot Already Booked!",

          text:
            error.response?.data?.message ||
            "Another customer has reserved this timing. Please select another time.",

          confirmButtonColor: "#D4AF37",
        });
      } else if (
        !isDiningReservation &&
        error.response?.status === 409
      ) {
        // =========================
        // ROOM BOOKING CONFLICT
        // =========================

        await Swal.fire({
          icon: "warning",

          title: "Room No Longer Available",

          text:
            error.response?.data?.message ||
            "The selected room is no longer available. Please check availability again.",

          confirmButtonColor: "#D4AF37",
        });

        if (isAvailabilityBooking) {
          onClose();
        }
      } else {
        await Swal.fire({
          icon: "error",

          title: "Booking Failed",

          text:
            error.response?.data?.message ||
            "Something went wrong. Please try again.",

          confirmButtonColor: "#D4AF37",
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // =========================
  // MODAL VISIBILITY
  // =========================

  if (!isOpen) return null;

  return (
    <div className="booking-overlay">
      <div
        className="booking-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-modal-title"
      >
        {/* CLOSE BUTTON */}

        <button
          type="button"
          className="close-btn"
          onClick={handleClose}
          disabled={isSubmitting}
          aria-label="Close booking form"
        >
          ×
        </button>

        {/* TITLE */}

        <h2 id="booking-modal-title">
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
            <h4>{booking.roomType}</h4>

            {isAvailabilityBooking ? (

              <>

                <p>
                  💰{" "}
                  {formatCurrency(
                    bookingDetails.pricePerNight
                  )}{" "}
                  / Night / Room
                </p>

                <p>
                  👥 {bookingDetails.guests} Guests
                </p>

                <p>
                  🛏 {bookingDetails.rooms}{" "}
                  {Number(bookingDetails.rooms) === 1
                    ? "Room"
                    : "Rooms"}
                </p>

                <p>
                  🌙 {bookingDetails.totalNights}{" "}
                  {Number(
                    bookingDetails.totalNights
                  ) === 1
                    ? "Night"
                    : "Nights"}
                </p>

                <p>
                  ⭐{" "}
                  {
                    roomDetails[booking.roomType]
                      ?.feature1
                  }
                </p>

                <p>
                  🍽{" "}
                  {
                    roomDetails[booking.roomType]
                      ?.feature2
                  }
                </p>

                <p
                  style={{
                    gridColumn: "1 / -1",
                    color: "#D4AF37",
                    fontSize: "18px",
                    fontWeight: "700",
                    paddingTop: "10px",
                    borderTop:
                      "1px solid rgba(212,175,55,0.3)",
                  }}
                >
                  Total Stay Amount:{" "}
                  {formatCurrency(
                    bookingDetails.totalAmount
                  )}
                </p>

              </>

            ) : (

              <>

                <p>
                  💰{" "}
                  {
                    roomDetails[booking.roomType]
                      ?.price
                  }
                </p>

                <p>
                  👥{" "}
                  {
                    roomDetails[booking.roomType]
                      ?.guests
                  }
                </p>

                <p>
                  ⭐{" "}
                  {
                    roomDetails[booking.roomType]
                      ?.feature1
                  }
                </p>

                <p>
                  🍽{" "}
                  {
                    roomDetails[booking.roomType]
                      ?.feature2
                  }
                </p>

              </>

            )}

          </div>
        </div>

        {/* BOOKING FORM */}

        <form
          className="booking-form"
          onSubmit={handleSubmit}
        >
          {/* FULL NAME */}

          {/* FULL NAME */}

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            aria-label="Full Name"
            value={booking.name}
            onChange={handleChange}
            disabled={isSubmitting}
            required
          />

          {/* EMAIL ADDRESS */}

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            aria-label="Email Address"
            value={booking.email}
            onChange={handleChange}
            disabled={isSubmitting}
            required
          />

          {/* INTERNATIONAL PHONE NUMBER */}

          <PhoneInput
            className="international-phone-input"
            defaultCountry="IN"
            international
            countryCallingCodeEditable={false}
            name="phone"
            placeholder="Phone Number"
            aria-label="Phone Number"
            value={booking.phone || undefined}
            onChange={handlePhoneChange}
            disabled={isSubmitting}
            autoComplete="tel"
            required
          />

          {/* RESERVATION TYPE */}

          <input
            type="text"
            aria-label="Reservation Type"
            value={booking.roomType}
            readOnly
          />

          {/* DINING DATE AND TIME */}

          {isDiningReservation ? (
            <div className="date-row">
              {/* RESERVATION DATE */}

              <div className="booking-field">
                <label htmlFor="reservation-date">
                  Reservation Date
                </label>

                <DatePicker
                  ref={reservationCalendarRef}
                  id="reservation-date"
                  selected={parseDate(
                    booking.reservationDate
                  )}
                  onChange={handleReservationDate}
                  minDate={diningToday}
                  dateFormat="dd MMM yyyy"
                  placeholderText="Select Date"
                  calendarClassName="resort-calendar"
                  popperClassName="resort-calendar-popper"
                  portalId="booking-calendar-portal"
                  popperPlacement="bottom-start"
                  open={isCalendarOpen}
                  onInputClick={handleCalendarOpen}
                  onFocus={handleCalendarOpen}
                  onCalendarOpen={() => {
                    setIsTimeMenuOpen(false);
                    setIsCalendarOpen(true);
                  }}
                  onCalendarClose={() => {
                    setIsCalendarOpen(false);
                  }}
                  onClickOutside={closeCalendar}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") {
                      closeCalendar();
                    }
                  }}
                  shouldCloseOnSelect={true}
                  showIcon
                  toggleCalendarOnIconClick
                  disabled={isSubmitting}
                  required
                />
              </div>

              {/* RESERVATION TIME */}

              <div className="booking-field">
                <label htmlFor="reservation-time">
                  Reservation Time
                </label>

                <Select
                  inputId="reservation-time"

                  options={availableTimeOptions}

                  value={
                    availableTimeOptions
                      .flatMap(
                        (group) => group.options
                      )
                      .find(
                        (option) =>
                          option.value ===
                          booking.reservationTime
                      ) || null
                  }

                  onChange={(option) =>
                    setBooking((prev) => ({
                      ...prev,

                      reservationTime:
                        option?.value || "",
                    }))
                  }

                  onMenuOpen={() => {
                    if (booking.reservationDate) {
                      fetchBookedSlots(
                        booking.reservationDate
                      );
                    }
                  }}

                  className="booking-time-select"

                  classNamePrefix="booking-time-select"

                  placeholder={
                    isLoadingSlots
                      ? "Checking Availability..."
                      : "Select Time"
                  }

                  isSearchable={false}

                  isClearable={false}

                  isLoading={isLoadingSlots}

                  isDisabled={
                    !booking.reservationDate ||
                    isSubmitting
                  }

                  isOptionDisabled={(option) =>
                    option.isDisabled
                  }

                  closeMenuOnSelect={true}

                  menuPlacement="auto"

                  menuPosition="fixed"

                  menuShouldScrollIntoView={false}

                  menuShouldBlockScroll={true}

                  minMenuHeight={100}

                  maxMenuHeight={220}

                  menuPortalTarget={document.body}

                  styles={{
                    groupHeading: (base) => ({
                      ...base,
                      color: "#D4AF37",
                      fontWeight: 700,
                      fontSize: "12px",
                      letterSpacing: "1px",
                      textTransform: "uppercase",
                      marginBottom: "5px",
                    }),

                    group: (base) => ({
                      ...base,
                      paddingTop: "7px",
                      paddingBottom: "7px",
                      borderBottom:
                        "1px solid rgba(212,175,55,.2)",
                    }),

                    menu: (base) => ({
                      ...base,
                      backgroundColor: "#081C3A",
                      border: "1px solid #D4AF37",
                      borderRadius: "10px",
                      overflow: "hidden",
                    }),

                    option: (base, state) => ({
                      ...base,

                      backgroundColor:
                        state.isSelected
                          ? "#D4AF37"
                          : state.isFocused &&
                              !state.isDisabled
                            ? "rgba(212,175,55,.2)"
                            : "#081C3A",

                      color: state.data.alreadyBooked
                        ? "#FCA5A5"
                        : state.isDisabled
                          ? "#66758A"
                          : state.isSelected
                            ? "#081C3A"
                            : state.isFocused
                              ? "#D4AF37"
                              : "#FFFFFF",

                      cursor: state.isDisabled
                        ? "not-allowed"
                        : "pointer",

                      textDecoration:
                        state.data.alreadyBooked
                          ? "line-through"
                          : "none",

                      borderRadius: "6px",

                      padding: "9px 10px",

                      fontSize: "12px",
                    }),

                    menuList: (base) => ({
                      ...base,
                      padding: "5px",
                      scrollbarWidth: "thin",
                      scrollbarColor:
                        "#D4AF37 #081C3A",
                    }),

                    menuPortal: (base) => ({
                      ...base,
                      zIndex: 10002,
                    }),
                  }}
                />

                {/* AVAILABILITY ERROR */}

                {slotsError && (
                  <div
                    role="alert"
                    className="slot-message unavailable"
                  >
                    {slotsError}

                    <button
                      type="button"

                      onClick={() =>
                        fetchBookedSlots(
                          booking.reservationDate
                        )
                      }

                      disabled={
                        isLoadingSlots ||
                        isSubmitting
                      }

                      style={{
                        background: "transparent",
                        border: "none",
                        color: "#B89628",
                        cursor: "pointer",
                        textDecoration: "underline",
                        marginLeft: "5px",
                      }}
                    >
                      Retry
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* ROOM CHECK-IN AND CHECK-OUT */

            <div className="date-row">
              {/* CHECK IN */}

              <div className="booking-field">
                <label htmlFor="room-check-in">
                  Check In
                </label>

                {isAvailabilityBooking ? (

                  <input
                    id="room-check-in"
                    type="text"
                    value={displayDate(
                      booking.checkIn
                    )}
                    readOnly
                  />

                ) : (

                  <DatePicker
                    id="room-check-in"
                    selected={parseDate(
                      booking.checkIn
                    )}
                    onChange={handleCheckIn}
                    minDate={today}
                    dateFormat="dd MMM yyyy"
                    placeholderText="Check In"
                    calendarClassName="resort-calendar"
                    popperClassName="resort-calendar-popper"
                    portalId="booking-calendar-portal"
                    showIcon
                    toggleCalendarOnIconClick
                    disabled={isSubmitting}
                    required
                  />

                )}

              </div>

              {/* CHECK OUT */}

              <div className="booking-field">
                <label htmlFor="room-check-out">
                  Check Out
                </label>

                {isAvailabilityBooking ? (

                  <input
                    id="room-check-out"
                    type="text"
                    value={displayDate(
                      booking.checkOut
                    )}
                    readOnly
                  />

                ) : (

                  <DatePicker
                    id="room-check-out"

                    selected={parseDate(
                      booking.checkOut
                    )}

                    onChange={(date) =>
                      setBooking((prev) => ({
                        ...prev,

                        checkOut: formatDate(date),
                      }))
                    }

                    minDate={getNextDate(
                      parseDate(booking.checkIn) ||
                        today
                    )}

                    dateFormat="dd MMM yyyy"

                    placeholderText="Check Out"

                    calendarClassName="resort-calendar"

                    popperClassName="resort-calendar-popper"

                    portalId="booking-calendar-portal"

                    showIcon

                    toggleCalendarOnIconClick

                    disabled={isSubmitting}

                    required
                  />

                )}

              </div>
            </div>
          )}

          {/* GUESTS AND ROOMS */}

          {isAvailabilityBooking ? (

            <>

              <div className="date-row">

                <div className="booking-field">

                  <label htmlFor="booking-adults">
                    Adults
                  </label>

                  <input
                    id="booking-adults"
                    type="text"
                    value={`${bookingDetails.adults} ${
                      Number(bookingDetails.adults) === 1
                        ? "Adult"
                        : "Adults"
                    }`}
                    readOnly
                  />

                </div>

                <div className="booking-field">

                  <label htmlFor="booking-children">
                    Children
                  </label>

                  <input
                    id="booking-children"
                    type="text"
                    value={`${bookingDetails.children} ${
                      Number(bookingDetails.children) === 1
                        ? "Child"
                        : "Children"
                    }`}
                    readOnly
                  />

                </div>

              </div>

              <div className="date-row">

                <div className="booking-field">

                  <label htmlFor="booking-rooms">
                    Number of Rooms
                  </label>

                  <input
                    id="booking-rooms"
                    type="text"
                    value={`${bookingDetails.rooms} ${
                      Number(bookingDetails.rooms) === 1
                        ? "Room"
                        : "Rooms"
                    }`}
                    readOnly
                  />

                </div>

                <div className="booking-field">

                  <label htmlFor="booking-total-guests">
                    Total Guests
                  </label>

                  <input
                    id="booking-total-guests"
                    type="number"
                    value={booking.guests}
                    readOnly
                  />

                </div>

              </div>

              <p
                style={{
                  color: "#B89628",
                  fontSize: "12px",
                  textAlign: "center",
                  margin: "0",
                }}
              >
                Your booking details are automatically
                selected from the availability search.
                To change them, please close this form
                and search again.
              </p>

            </>

          ) : (

            <div className="booking-field">

              <label htmlFor="booking-guests">
                Number of Guests
              </label>

              <input
                id="booking-guests"
                type="number"
                name="guests"
                min="1"
                value={booking.guests}
                onChange={handleChange}
                disabled={isSubmitting}
                required
              />

            </div>

          )}

          {/* SPECIAL REQUESTS */}

          <textarea
            rows="3"
            name="specialRequest"
            placeholder="Special Requests"
            aria-label="Special Requests"
            value={booking.specialRequest}
            onChange={handleChange}
            disabled={isSubmitting}
          />

          {/* CONFIRM BUTTON */}

          <button

            type="submit"

            className="confirm-btn"

            disabled={
              isSubmitting ||
              (
                isDiningReservation &&
                (
                  isLoadingSlots ||
                  Boolean(slotsError) ||
                  !booking.reservationDate ||
                  !booking.reservationTime ||
                  loadedDate !==
                    booking.reservationDate ||
                  bookedTimes.includes(
                    booking.reservationTime
                  ) ||
                  isPastTime(
                    booking.reservationTime
                  )
                )
              )
            }

          >
            {isSubmitting
              ? "Submitting..."
              : isDiningReservation
                ? "Confirm Table Reservation"
                : "Confirm Booking"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookingModal;