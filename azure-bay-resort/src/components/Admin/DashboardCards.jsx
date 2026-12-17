import "./DashboardCards.css";
import { useEffect, useState } from "react";
import axios from "axios";

import {
  FaCalendarCheck,
  FaEnvelope,
  FaHotel,
  FaBed,
} from "react-icons/fa";

const DashboardCards = () => {
  const [stats, setStats] = useState({
    totalBookings: 0,
    totalContacts: 0,
    totalRooms: 0,
    availableRooms: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      // Get admin JWT token
      const token = localStorage.getItem("adminToken");

      const res = await axios.get(
        "http://localhost:5000/api/admin/dashboard-stats",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setStats(res.data);

    } catch (error) {
      console.error(
        "Error fetching dashboard statistics:",
        error
      );
    }
  };

  return (
    <div className="cards-container">

      {/* Total Bookings */}
      <div className="card">
        <FaCalendarCheck className="card-icon" />

        <h1>{stats.totalBookings}</h1>

        <p>Total Bookings</p>
      </div>

      {/* Contact Messages */}
      <div className="card">
        <FaEnvelope className="card-icon" />

        <h1>{stats.totalContacts}</h1>

        <p>Contact Messages</p>
      </div>

      {/* Total Rooms */}
      <div className="card">
        <FaHotel className="card-icon" />

        <h1>{stats.totalRooms}</h1>

        <p>Total Rooms</p>
      </div>

      {/* Available Rooms */}
      <div className="card">
        <FaBed className="card-icon" />

        <h1>{stats.availableRooms}</h1>

        <p>Available Rooms</p>
      </div>

    </div>
  );
};

export default DashboardCards;