import "./RoomsTable.css";
import { useEffect, useState } from "react";
import axios from "axios";

import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaBed,
  FaUsers,
  FaRupeeSign,
  FaCheckCircle,
  FaTimesCircle,
  FaTimes,
} from "react-icons/fa";

const initialRoom = {
  roomName: "",
  roomType: "",
  price: "",
  capacity: "",
  description: "",
  image: "",
  amenities: "",
  status: "Available",
};

const API_URL = "http://localhost:5000/api/rooms";

const RoomsTable = () => {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState(initialRoom);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);

  // ==========================================
  // GET ADMIN TOKEN
  // ==========================================

  const getAuthConfig = () => {
    const token = localStorage.getItem("adminToken");

    return {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
  };

  // ==========================================
  // FETCH ROOMS
  // ==========================================

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        API_URL,
        getAuthConfig()
      );

      setRooms(res.data.rooms || []);
    } catch (error) {
      console.error("Error fetching rooms:", error);

      if (error.response?.status === 401) {
        alert("Session expired. Please login again.");
        localStorage.removeItem("adminToken");
        localStorage.removeItem("adminInfo");
        window.location.href = "/admin/login";
      }
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // HANDLE INPUT
  // ==========================================

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // ==========================================
  // ADD / UPDATE ROOM
  // ==========================================

  const saveRoom = async (e) => {
    e.preventDefault();

    const payload = {
      roomName: form.roomName.trim(),
      roomType: form.roomType.trim(),
      price: Number(form.price),
      capacity: Number(form.capacity),
      description: form.description.trim(),
      image: form.image.trim(),

      amenities: form.amenities
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),

      status: form.status,
    };

    try {
      if (editingId) {
        await axios.put(
          `${API_URL}/${editingId}`,
          payload,
          getAuthConfig()
        );

        alert("Room updated successfully!");
      } else {
        await axios.post(
          API_URL,
          payload,
          getAuthConfig()
        );

        alert("Room added successfully!");
      }

      resetForm();
      fetchRooms();

    } catch (error) {
      console.error("Error saving room:", error);

      if (error.response?.status === 401) {
        alert("Session expired. Please login again.");

        localStorage.removeItem("adminToken");
        localStorage.removeItem("adminInfo");

        window.location.href = "/admin/login";
        return;
      }

      alert(
        error.response?.data?.message ||
          "Unable to save room."
      );
    }
  };

  // ==========================================
  // EDIT ROOM
  // ==========================================

  const editRoom = (room) => {
    setEditingId(room._id);

    setForm({
      roomName: room.roomName || "",
      roomType: room.roomType || "",
      price: room.price || "",
      capacity: room.capacity || "",
      description: room.description || "",
      image: room.image || "",

      amenities: Array.isArray(room.amenities)
        ? room.amenities.join(", ")
        : "",

      status: room.status || "Available",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ==========================================
  // DELETE ROOM
  // ==========================================

  const deleteRoom = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this room?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `${API_URL}/${id}`,
        getAuthConfig()
      );

      alert("Room deleted successfully!");

      fetchRooms();

    } catch (error) {
      console.error("Error deleting room:", error);

      if (error.response?.status === 401) {
        alert("Session expired. Please login again.");

        localStorage.removeItem("adminToken");
        localStorage.removeItem("adminInfo");

        window.location.href = "/admin/login";
        return;
      }

      alert(
        error.response?.data?.message ||
          "Unable to delete room."
      );
    }
  };

  // ==========================================
  // RESET FORM
  // ==========================================

  const resetForm = () => {
    setForm(initialRoom);
    setEditingId(null);
  };

  // ==========================================
  // COUNTS
  // ==========================================

  const availableRooms = rooms.filter(
    (room) => room.status === "Available"
  ).length;

  const unavailableRooms = rooms.filter(
    (room) => room.status !== "Available"
  ).length;

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="admin-rooms-container">

      {/* =====================================
          PAGE HEADER
      ===================================== */}

      <div className="rooms-page-header">

        <div>
          <span className="rooms-label">
            ROOM MANAGEMENT
          </span>

          <h2>Manage Rooms</h2>

          <p>
            Add, update and manage all rooms available
            at Azure Bay Resort.
          </p>
        </div>

        <div className="room-count-badge">
          <FaBed />
          <span>{rooms.length} Rooms</span>
        </div>

      </div>


      {/* =====================================
          ROOM STATISTICS
      ===================================== */}

      <div className="room-stats">

        <div className="room-stat-card">

          <div className="room-stat-icon">
            <FaBed />
          </div>

          <div>
            <h3>{rooms.length}</h3>
            <p>Total Rooms</p>
          </div>

        </div>


        <div className="room-stat-card">

          <div className="room-stat-icon">
            <FaCheckCircle />
          </div>

          <div>
            <h3>{availableRooms}</h3>
            <p>Available Rooms</p>
          </div>

        </div>


        <div className="room-stat-card">

          <div className="room-stat-icon">
            <FaTimesCircle />
          </div>

          <div>
            <h3>{unavailableRooms}</h3>
            <p>Unavailable Rooms</p>
          </div>

        </div>

      </div>


      {/* =====================================
          ADD / EDIT ROOM FORM
      ===================================== */}

      <div className="room-form-card">

        <div className="form-card-header">

          <div>
            <span className="rooms-label">
              {editingId
                ? "UPDATE ROOM"
                : "ROOM DETAILS"}
            </span>

            <h3>
              {editingId
                ? "Edit Room"
                : "Add New Room"}
            </h3>
          </div>

          {editingId && (
            <button
              type="button"
              className="cancel-edit-btn"
              onClick={resetForm}
            >
              <FaTimes />
              Cancel Edit
            </button>
          )}

        </div>


        <form
          className="room-form"
          onSubmit={saveRoom}
        >

          <div className="form-group">

            <label>Room Name</label>

            <input
              type="text"
              name="roomName"
              placeholder="e.g. Deluxe Ocean Room"
              value={form.roomName}
              onChange={handleChange}
              required
            />

          </div>


          <div className="form-group">

            <label>Room Type</label>

            <input
              type="text"
              name="roomType"
              placeholder="e.g. Deluxe"
              value={form.roomType}
              onChange={handleChange}
              required
            />

          </div>


          <div className="form-group">

            <label>Price Per Night</label>

            <div className="input-with-icon">

              <FaRupeeSign />

              <input
                type="number"
                name="price"
                placeholder="12999"
                min="0"
                value={form.price}
                onChange={handleChange}
                required
              />

            </div>

          </div>


          <div className="form-group">

            <label>Guest Capacity</label>

            <div className="input-with-icon">

              <FaUsers />

              <input
                type="number"
                name="capacity"
                placeholder="2"
                min="1"
                value={form.capacity}
                onChange={handleChange}
                required
              />

            </div>

          </div>


          <div className="form-group full-width">

            <label>Image URL</label>

            <input
              type="text"
              name="image"
              placeholder="Enter room image URL"
              value={form.image}
              onChange={handleChange}
            />

          </div>


          <div className="form-group full-width">

            <label>Amenities</label>

            <input
              type="text"
              name="amenities"
              placeholder="WiFi, Breakfast, Balcony"
              value={form.amenities}
              onChange={handleChange}
            />

            <small>
              Separate amenities using commas.
            </small>

          </div>


          <div className="form-group full-width">

            <label>Room Description</label>

            <textarea
              rows="4"
              name="description"
              placeholder="Enter a description of the room..."
              value={form.description}
              onChange={handleChange}
              required
            />

          </div>


          <div className="form-group">

            <label>Room Status</label>

            <select
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option value="Available">
                Available
              </option>

              <option value="Unavailable">
                Unavailable
              </option>
            </select>

          </div>


          <div className="form-actions">

            <button
              type="submit"
              className="save-room-btn"
            >

              {editingId ? (
                <>
                  <FaEdit />
                  Update Room
                </>
              ) : (
                <>
                  <FaPlus />
                  Add Room
                </>
              )}

            </button>

            {editingId && (
              <button
                type="button"
                className="reset-room-btn"
                onClick={resetForm}
              >
                Clear
              </button>
            )}

          </div>

        </form>

      </div>


      {/* =====================================
          ALL ROOMS TABLE
      ===================================== */}

      <div className="rooms-table-card">

        <div className="table-header">

          <div>

            <span className="rooms-label">
              ROOM INVENTORY
            </span>

            <h3>All Rooms</h3>

            <p>
              View and manage all rooms in the resort.
            </p>

          </div>

          <div className="table-count">
            {rooms.length} Rooms
          </div>

        </div>


        <div className="table-wrapper">

          <table>

            <thead>

              <tr>
                <th>Room</th>
                <th>Type</th>
                <th>Price</th>
                <th>Capacity</th>
                <th>Amenities</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>

            </thead>


            <tbody>

              {loading ? (

                <tr>

                  <td
                    colSpan="7"
                    className="empty-row"
                  >
                    Loading rooms...
                  </td>

                </tr>

              ) : rooms.length === 0 ? (

                <tr>

                  <td
                    colSpan="7"
                    className="empty-row"
                  >
                    No rooms found.
                  </td>

                </tr>

              ) : (

                rooms.map((room) => (

                  <tr key={room._id}>

                    {/* ROOM */}

                    <td>

                      <div className="room-info">

                        <img
                          src={
                            room.image ||
                            "https://via.placeholder.com/100x70?text=Room"
                          }
                          alt={room.roomName}
                          className="room-thumb"
                        />

                        <div>

                          <strong>
                            {room.roomName}
                          </strong>

                          <span>
                            {room.description
                              ? room.description.length > 45
                                ? `${room.description.substring(
                                    0,
                                    45
                                  )}...`
                                : room.description
                              : "No description"}
                          </span>

                        </div>

                      </div>

                    </td>


                    {/* TYPE */}

                    <td>

                      <span className="room-type">
                        {room.roomType}
                      </span>

                    </td>


                    {/* PRICE */}

                    <td>

                      <div className="price-cell">

                        <FaRupeeSign />

                        {Number(room.price).toLocaleString(
                          "en-IN"
                        )}

                        <small>/ night</small>

                      </div>

                    </td>


                    {/* CAPACITY */}

                    <td>

                      <div className="capacity-cell">

                        <FaUsers />

                        {room.capacity}

                      </div>

                    </td>


                    {/* AMENITIES */}

                    <td>

                      <div className="amenities-list">

                        {room.amenities &&
                        room.amenities.length > 0 ? (

                          room.amenities
                            .slice(0, 3)
                            .map((amenity, index) => (
                              <span key={index}>
                                {amenity}
                              </span>
                            ))

                        ) : (

                          <span className="no-data">
                            No amenities
                          </span>

                        )}

                      </div>

                    </td>


                    {/* STATUS */}

                    <td>

                      <span
                        className={
                          room.status === "Available"
                            ? "status available"
                            : "status unavailable"
                        }
                      >

                        {room.status ===
                        "Available" ? (
                          <FaCheckCircle />
                        ) : (
                          <FaTimesCircle />
                        )}

                        {room.status}

                      </span>

                    </td>


                    {/* ACTIONS */}

                    <td>

                      <div className="room-actions">

                        <button
                          className="edit-btn"
                          onClick={() =>
                            editRoom(room)
                          }
                          title="Edit Room"
                        >
                          <FaEdit />
                        </button>


                        <button
                          className="delete-btn"
                          onClick={() =>
                            deleteRoom(room._id)
                          }
                          title="Delete Room"
                        >
                          <FaTrash />
                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default RoomsTable;