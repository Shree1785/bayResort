import "./BookingsTable.css";
import { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

import { FaBed, FaUtensils } from "react-icons/fa";

import { formatPhoneNumberIntl } from "react-phone-number-input";


// ===============================
// BOOKINGS TABLE
// ===============================

const BookingsTable = () => {

  const [bookings, setBookings] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [updatingId, setUpdatingId] = useState(null);

  const [activeTab, setActiveTab] = useState(() => {

    const params = new URLSearchParams(
      window.location.search
    );

    return params.get("tab") === "dining"
      ? "dining"
      : "room";

  });


  useEffect(() => {
    fetchBookings();
  }, []);


  // ===============================
  // GET ADMIN TOKEN
  // ===============================

  const getToken = () => {
    return localStorage.getItem("adminToken");
  };


  // ===============================
  // FETCH ALL BOOKINGS
  // ===============================

  const fetchBookings = async () => {

    try {

      const token = getToken();

      const res = await axios.get(
        "http://localhost:5000/api/booking",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setBookings(res.data.bookings || []);

      setError("");

    } catch (error) {

      console.error(
        "Error fetching bookings:",
        error
      );

      setError("Unable to load bookings.");

    } finally {

      setLoading(false);

    }

  };


  // ===============================
  // UPDATE BOOKING STATUS
  // ===============================

  const updateStatus = async (id, status) => {

    try {

      setUpdatingId(id);

      const token = getToken();

      await axios.put(
        `http://localhost:5000/api/booking/${id}`,
        {
          bookingStatus: status,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      await fetchBookings();

    } catch (error) {

      console.error(
        "Error updating booking:",
        error
      );

      await fetchBookings();

      Swal.fire({

        icon:
          error.response?.status === 409
            ? "warning"
            : "error",

        title:
          error.response?.status === 409
            ? "Booking Conflict!"
            : "Unable to Update Booking",

        text:
          error.response?.data?.message ||
          "Unable to update booking status.",

        confirmButtonColor: "#D4AF37",

      });

    } finally {

      setUpdatingId(null);

    }

  };


  // ===============================
  // DELETE BOOKING
  // ===============================

  const deleteBooking = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this booking?"
    );

    if (!confirmDelete) return;

    try {

      const token = getToken();

      await axios.delete(
        `http://localhost:5000/api/booking/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      await fetchBookings();

    } catch (error) {

      console.error(
        "Error deleting booking:",
        error
      );

      alert("Unable to delete booking.");

    }

  };


  // ===============================
  // STATUS CLASS
  // ===============================

  const getStatusClass = (status) => {

    if (!status) return "pending";

    return status
      .toLowerCase()
      .replace(/\s+/g, "-");

  };


  // ===============================
  // CHECK DINING RESERVATION
  // ===============================

  const isDiningBooking = (booking) => {

    return booking.roomType === "Dining Reservation";

  };


  // ===============================
  // SEPARATE BOOKINGS
  // ===============================

  const roomBookings = bookings.filter(
    (booking) => !isDiningBooking(booking)
  );

  const diningBookings = bookings.filter(
    (booking) => isDiningBooking(booking)
  );

  const filteredBookings =
    activeTab === "room"
      ? roomBookings
      : diningBookings;


  // ===============================
  // SWITCH BOOKING TAB
  // ===============================

  const handleTabChange = (tab) => {

    setActiveTab(tab);

    const url = new URL(window.location.href);

    url.searchParams.set("tab", tab);

    window.history.replaceState(
      window.history.state,
      "",
      url
    );

  };


  // ===============================
  // FORMAT PHONE NUMBER
  // ===============================

  const formatPhone = (phone) => {

    if (!phone) return "Not recorded";

    const phoneNumber = String(phone).trim();

    if (!phoneNumber) return "Not recorded";

    if (phoneNumber.startsWith("+")) {

      try {

        return (
          formatPhoneNumberIntl(phoneNumber) ||
          phoneNumber
        );

      } catch {

        return phoneNumber;

      }

    }

    return phoneNumber;

  };


  // ===============================
  // FORMAT DATE
  // ===============================

  const formatDate = (date) => {

    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "—";
    }

    return parsedDate.toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
        timeZone: "Asia/Kolkata",
      }
    );

  };


  // ===============================
  // FORMAT RESERVATION TIME
  // ===============================

  const formatTime = (time) => {

    if (
      !time ||
      !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)
    ) {

      return "Not recorded";

    }

    const [hours, minutes] = time
      .split(":")
      .map(Number);

    const period = hours >= 12 ? "PM" : "AM";

    const formattedHours = String(
      hours % 12 || 12
    ).padStart(2, "0");

    const formattedMinutes = String(
      minutes
    ).padStart(2, "0");

    return `${formattedHours}:${formattedMinutes} ${period}`;

  };


  return (

    <div className="booking-table-container">

      {/* ===============================
          HEADER
      =============================== */}

      <div className="booking-header">

        <div>

          <span className="booking-label">
            RESERVATION MANAGEMENT
          </span>

          <h2>All Bookings</h2>

          <p>
            Manage guest reservations and booking status.
          </p>

        </div>

        <div className="booking-count">
          {bookings.length} Total Bookings
        </div>

      </div>


      {/* ===============================
          BOOKING TABS
      =============================== */}

      <div className="all-booking-tabs">

        <button

          type="button"

          aria-pressed={activeTab === "room"}

          className={`all-booking-tab-btn ${
            activeTab === "room" ? "active" : ""
          }`}

          onClick={() => handleTabChange("room")}

        >

          <FaBed />

          <span>Room Bookings</span>

          <span className="all-booking-tab-count">
            {roomBookings.length}
          </span>

        </button>


        <button

          type="button"

          aria-pressed={activeTab === "dining"}

          className={`all-booking-tab-btn ${
            activeTab === "dining" ? "active" : ""
          }`}

          onClick={() => handleTabChange("dining")}

        >

          <FaUtensils />

          <span>Dining Reservations</span>

          <span className="all-booking-tab-count">
            {diningBookings.length}
          </span>

        </button>

      </div>


      {/* ===============================
          LOADING / ERROR / EMPTY STATE
      =============================== */}

      {loading ? (

        <div className="no-bookings">
          Loading bookings...
        </div>

      ) : error ? (

        <div className="no-bookings">
          {error}
        </div>

      ) : filteredBookings.length === 0 ? (

        <div className="no-bookings">

          {activeTab === "room"
            ? "No room bookings found."
            : "No dining reservations found."}

        </div>

      ) : (

        <div className="booking-table-wrapper">

          <table className="booking-table">

            {/* ===============================
                TABLE HEADER
            =============================== */}

            <thead>

              <tr>

                <th>Guest</th>

                <th>
                  {activeTab === "room"
                    ? "Room"
                    : "Reservation Type"}
                </th>

                <th>Guests</th>

                {activeTab === "room" ? (

                  <>

                    <th>Check In</th>

                    <th>Check Out</th>

                  </>

                ) : (

                  <>

                    <th>Dining Date</th>

                    <th>Dining Time</th>

                  </>

                )}

                <th>Status</th>

                <th>Update Status</th>

                <th>Action</th>

              </tr>

            </thead>


            {/* ===============================
                TABLE BODY
            =============================== */}

            <tbody>

              {filteredBookings.map((booking) => (

                <tr key={booking._id}>

                  {/* GUEST */}

                  <td>

                    <div className="guest-cell">

                      <div className="guest-avatar">

                        {booking.name
                          ? booking.name
                              .charAt(0)
                              .toUpperCase()
                          : "G"}

                      </div>

                      <div className="guest-info">

                        {/* GUEST NAME */}

                        <strong>
                          {booking.name}
                        </strong>


                        {/* GUEST EMAIL */}

                        <small>
                          {booking.email}
                        </small>


                        {/* GUEST PHONE NUMBER */}

                        <small className="guest-phone">

                          <span
                            className="guest-phone-icon"
                            aria-hidden="true"
                          >
                            ☎
                          </span>

                          {formatPhone(booking.phone)}

                        </small>

                      </div>

                    </div>

                  </td>


                  {/* BOOKING TYPE */}

                  <td>

                    <strong className="room-text">

                      {booking.roomType}

                    </strong>

                  </td>


                  {/* GUESTS */}

                  <td>

                    {booking.guests}

                  </td>


                  {/* ROOM OR DINING DETAILS */}

                  {activeTab === "room" ? (

                    <>

                      {/* ROOM CHECK IN */}

                      <td>

                        {formatDate(
                          booking.checkIn
                        )}

                      </td>


                      {/* ROOM CHECK OUT */}

                      <td>

                        {formatDate(
                          booking.checkOut
                        )}

                      </td>

                    </>

                  ) : (

                    <>

                      {/* DINING DATE */}

                      <td>

                        {formatDate(
                          booking.reservationDate ||
                          booking.checkIn
                        )}

                      </td>


                      {/* DINING TIME */}

                      <td>

                        <strong className="room-text">

                          {formatTime(
                            booking.reservationTime
                          )}

                        </strong>

                      </td>

                    </>

                  )}


                  {/* BOOKING STATUS */}

                  <td>

                    <span
                      className={`status ${getStatusClass(
                        booking.bookingStatus
                      )}`}
                    >

                      {booking.bookingStatus ||
                        "Pending"}

                    </span>

                  </td>


                  {/* UPDATE STATUS */}

                  <td>

                    <select

                      className="status-select"

                      value={
                        booking.bookingStatus ||
                        "Pending"
                      }

                      disabled={
                        updatingId === booking._id
                      }

                      onChange={(e) =>
                        updateStatus(
                          booking._id,
                          e.target.value
                        )
                      }

                    >

                      <option value="Pending">
                        Pending
                      </option>

                      <option value="Confirmed">
                        Confirmed
                      </option>

                      <option value="Checked In">
                        Checked In
                      </option>

                      <option value="Checked Out">
                        Checked Out
                      </option>

                      <option value="Cancelled">
                        Cancelled
                      </option>

                    </select>

                  </td>


                  {/* DELETE BOOKING */}

                  <td>

                    <button

                      className="delete-btn"

                      onClick={() =>
                        deleteBooking(
                          booking._id
                        )
                      }

                    >

                      Delete

                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

    </div>

  );

};

export default BookingsTable;