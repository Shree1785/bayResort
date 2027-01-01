import "./RecentBookings.css";
import { useEffect, useState } from "react";
import axios from "axios";

import {
  FaBed,
  FaUtensils,
} from "react-icons/fa";

const RecentBookings = () => {

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [activeTab, setActiveTab] = useState("room");


  // ===============================
  // FETCH RECENT BOOKINGS
  // ===============================

  useEffect(() => {
    fetchRecentBookings();
  }, []);

  const fetchRecentBookings = async () => {
    try {

      const token = localStorage.getItem("adminToken");

      const res = await axios.get(
        "http://localhost:5000/api/admin/recent-bookings",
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
        "Error fetching recent bookings:",
        error
      );

      setError("Unable to load recent bookings.");

    } finally {

      setLoading(false);

    }
  };


  // ===============================
  // SEPARATE BOOKINGS
  // ===============================

  const roomBookings = bookings.filter(
    (booking) =>
      booking.roomType !== "Dining Reservation"
  );

  const diningBookings = bookings.filter(
    (booking) =>
      booking.roomType === "Dining Reservation"
  );

  const filteredBookings =
    activeTab === "room"
      ? roomBookings
      : diningBookings;


  // ===============================
  // FORMAT DATE
  // ===============================

  const formatDate = (date) => {

    if (!date) return "—";

    const parsedDate = new Date(date);

    if (isNaN(parsedDate.getTime())) return "—";

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      timeZone: "Asia/Kolkata",
    });
  };


  // ===============================
  // FORMAT DINING TIME
  // ===============================

  const formatTime = (time) => {

    if (!time) return "Not recorded";

    const match = String(time).match(
      /^(\d{1,2}):(\d{2})$/
    );

    if (!match) return time;

    const hours = Number(match[1]);
    const minutes = match[2];

    if (hours > 23 || Number(minutes) > 59) {
      return time;
    }

    const period = hours >= 12 ? "PM" : "AM";

    const formattedHours = String(
      hours % 12 || 12
    ).padStart(2, "0");

    return `${formattedHours}:${minutes} ${period}`;
  };


  // ===============================
  // VIEW ALL BOOKINGS
  // ===============================

  const handleViewAll = () => {
    window.location.href = "/admin/bookings";
  };


  return (
    <div className="recent-bookings">

      {/* ===============================
          HEADER
      =============================== */}

      <div className="recent-bookings-header">

        <div>

          <span>BOOKING MANAGEMENT</span>

          <h2>Recent Bookings</h2>

          <p>
            View the latest reservations made at
            Azure Bay Resort.
          </p>

        </div>

        <button
          className="view-all-btn"
          onClick={handleViewAll}
        >
          View All
        </button>

      </div>


      {/* ===============================
          BOOKING TABS
      =============================== */}

      <div className="recent-booking-tabs">

        <button
          type="button"
          aria-pressed={activeTab === "room"}
          className={`recent-tab-btn ${
            activeTab === "room" ? "active" : ""
          }`}
          onClick={() => setActiveTab("room")}
        >

          <FaBed />

          <span>Room Bookings</span>

          <span className="recent-tab-count">
            {roomBookings.length}
          </span>

        </button>


        <button
          type="button"
          aria-pressed={activeTab === "dining"}
          className={`recent-tab-btn ${
            activeTab === "dining" ? "active" : ""
          }`}
          onClick={() => setActiveTab("dining")}
        >

          <FaUtensils />

          <span>Dining Reservations</span>

          <span className="recent-tab-count">
            {diningBookings.length}
          </span>

        </button>

      </div>


      {/* ===============================
          LOADING AND EMPTY STATE
      =============================== */}

      {loading ? (

        <div className="booking-message">
          Loading bookings...
        </div>

      ) : error ? (

        <div className="booking-message">
          {error}
        </div>

      ) : filteredBookings.length === 0 ? (

        <div className="booking-message">

          {activeTab === "room"
            ? "No recent room bookings found."
            : "No recent dining reservations found."}

        </div>

      ) : (

        /* ===============================
            BOOKINGS TABLE
        =============================== */

        <div className="booking-table-wrapper">

          <table className="booking-table">

            <thead>

              <tr>

                <th>Guest</th>

                {activeTab === "room" ? (

                  <>
                    <th>Room</th>
                    <th>Check In</th>
                    <th>Check Out</th>
                  </>

                ) : (

                  <>
                    <th>Reservation Type</th>
                    <th>Dining Date</th>
                    <th>Dining Time</th>
                  </>

                )}

                <th>Guests</th>

                <th>Status</th>

              </tr>

            </thead>


            <tbody>

              {filteredBookings.map((booking) => (

                <tr key={booking._id}>

                  {/* Guest */}

                  <td>

                    <div className="guest-info">

                      <div className="guest-avatar">

                        {booking.name
                          ? booking.name
                              .charAt(0)
                              .toUpperCase()
                          : "G"}

                      </div>

                      <div>

                        <strong>
                          {booking.name}
                        </strong>

                        <small>
                          {booking.email}
                        </small>

                      </div>

                    </div>

                  </td>


                  {/* Booking Type */}

                  <td>

                    <span className="room-name">
                      {booking.roomType}
                    </span>

                  </td>


                  {/* ROOM OR DINING DETAILS */}

                  {activeTab === "room" ? (

                    <>

                      <td>
                        {formatDate(booking.checkIn)}
                      </td>

                      <td>
                        {formatDate(booking.checkOut)}
                      </td>

                    </>

                  ) : (

                    <>

                      <td>

                        {formatDate(
                          booking.reservationDate ||
                          booking.checkIn
                        )}

                      </td>

                      <td>

                        <span className="room-name">

                          {formatTime(
                            booking.reservationTime
                          )}

                        </span>

                      </td>

                    </>

                  )}


                  {/* Guests */}

                  <td>
                    {booking.guests}
                  </td>


                  {/* Status */}

                  <td>

                    <span
                      className={`booking-status ${
                        booking.bookingStatus
                          ?.toLowerCase()
                          .replace(/\s+/g, "-") ||
                        "pending"
                      }`}
                    >

                      {booking.bookingStatus ||
                        "Pending"}

                    </span>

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

export default RecentBookings;