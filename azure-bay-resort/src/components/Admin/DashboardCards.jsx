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
    totalBookings: null,
    totalContacts: null,
    totalRooms: null,
    availableRooms: null,
  });

  // =================================
  // FETCH DASHBOARD STATISTICS
  // =================================

  const fetchStats = async () => {
    try {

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

  // =================================
  // AUTOMATIC REFRESH
  // =================================

  useEffect(() => {

    // Fetch immediately
    fetchStats();

    // Refresh every 5 seconds
    const interval = setInterval(() => {
      fetchStats();
    }, 5000);

    // Refresh when returning to dashboard window
    window.addEventListener("focus", fetchStats);

    // Cleanup
    return () => {
      clearInterval(interval);
      window.removeEventListener("focus", fetchStats);
    };

  }, []);

  // =================================
  // DASHBOARD CARDS
  // =================================

  return (
    <div className="cards-container">

      {/* Total Bookings */}

      <div className="card">

        <FaCalendarCheck className="card-icon" />

        <h1>{stats.totalBookings ?? "—"}</h1>

        <p>Total Bookings</p>

      </div>


      {/* Contact Messages */}

      <div className="card">

        <FaEnvelope className="card-icon" />

        <h1>{stats.totalContacts ?? "—"}</h1>

        <p>Contact Messages</p>

      </div>


      {/* Total Rooms */}

      <div className="card">

        <FaHotel className="card-icon" />

        <h1>{stats.totalRooms ?? "—"}</h1>

        <p>Total Rooms</p>

      </div>


      {/* Available Rooms Today */}

      <div className="card">

        <FaBed className="card-icon" />

        <h1>{stats.availableRooms ?? "—"}</h1>

       <p>Unconfirmed / Free Rooms Today</p>
      </div>

    </div>
  );
};

export default DashboardCards;