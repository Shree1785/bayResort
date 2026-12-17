import "./BookingsTable.css";
import { useEffect, useState } from "react";
import axios from "axios";

const BookingsTable = () => {
  const [bookings, setBookings] = useState([]);
  const [updatingId, setUpdatingId] = useState(null);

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

    } catch (error) {
      console.error(
        "Error fetching bookings:",
        error
      );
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

      alert("Unable to update booking status.");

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
          {bookings.length} Bookings
        </div>

      </div>


      {/* ===============================
          EMPTY STATE
      =============================== */}

      {bookings.length === 0 ? (

        <div className="no-bookings">
          No bookings found.
        </div>

      ) : (

        <div className="booking-table-wrapper">

          <table className="booking-table">

            <thead>

              <tr>
                <th>Guest</th>
                <th>Room</th>
                <th>Guests</th>
                <th>Check In</th>
                <th>Check Out</th>
                <th>Status</th>
                <th>Update Status</th>
                <th>Action</th>
              </tr>

            </thead>

            <tbody>

              {bookings.map((booking) => (

                <tr key={booking._id}>

                  {/* Guest */}

                  <td>

                    <div className="guest-cell">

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

                    <strong className="room-text">
                      {booking.roomType}
                    </strong>

                  </td>


                  {/* Guests */}

                  <td>
                    {booking.guests}
                  </td>


                  {/* Check In */}

                  <td>

                    {booking.checkIn
                      ? new Date(
                          booking.checkIn
                        ).toLocaleDateString(
                          "en-IN",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          }
                        )
                      : "—"}

                  </td>


                  {/* Check Out */}

                  <td>

                    {booking.checkOut
                      ? new Date(
                          booking.checkOut
                        ).toLocaleDateString(
                          "en-IN",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          }
                        )
                      : "—"}

                  </td>


                  {/* Status */}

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


                  {/* Update Status */}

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


                  {/* Delete */}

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