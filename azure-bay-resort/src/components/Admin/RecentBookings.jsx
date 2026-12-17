import "./RecentBookings.css";
import { useEffect, useState } from "react";
import axios from "axios";

const RecentBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecentBookings();
  }, []);

  // ===============================
  // FETCH RECENT BOOKINGS
  // ===============================

  const fetchRecentBookings = async () => {
    try {
      // Get admin JWT token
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

    } catch (error) {
      console.error(
        "Error fetching recent bookings:",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  // ===============================
  // FORMAT DATE
  // ===============================

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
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
          LOADING
      =============================== */}

      {loading ? (

        <div className="booking-message">
          Loading bookings...
        </div>

      ) : bookings.length === 0 ? (

        /* ===============================
            EMPTY STATE
        =============================== */

        <div className="booking-message">
          No bookings found.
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
                <th>Room</th>
                <th>Check In</th>
                <th>Check Out</th>
                <th>Guests</th>
                <th>Status</th>
              </tr>

            </thead>

            <tbody>

              {bookings.map((booking) => (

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


                  {/* Room */}

                  <td>

                    <span className="room-name">
                      {booking.roomType}
                    </span>

                  </td>


                  {/* Check In */}

                  <td>
                    {formatDate(
                      booking.checkIn
                    )}
                  </td>


                  {/* Check Out */}

                  <td>
                    {formatDate(
                      booking.checkOut
                    )}
                  </td>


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