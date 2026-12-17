import "./Sidebar.css";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaTachometerAlt,
  FaBook,
  FaEnvelope,
  FaBed,
  FaSignOutAlt,
} from "react-icons/fa";

const Sidebar = () => {
  const navigate = useNavigate();

  // ===============================
  // ADMIN LOGOUT
  // ===============================
  const handleLogout = () => {
    // Remove admin authentication data
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminInfo");

    // Redirect to admin login
    navigate("/admin/login", { replace: true });
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h2>Azure Bay Resort</h2>
        <span>Admin Panel</span>
      </div>

      <ul className="sidebar-menu">
        <li>
          <NavLink
            to="/admin/dashboard"
            className={({ isActive }) =>
              isActive ? "menu-link active-link" : "menu-link"
            }
          >
            <FaTachometerAlt />
            <span>Dashboard</span>
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/admin/bookings"
            className={({ isActive }) =>
              isActive ? "menu-link active-link" : "menu-link"
            }
          >
            <FaBook />
            <span>Bookings</span>
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/admin/contacts"
            className={({ isActive }) =>
              isActive ? "menu-link active-link" : "menu-link"
            }
          >
            <FaEnvelope />
            <span>Contacts</span>
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/admin/rooms"
            className={({ isActive }) =>
              isActive ? "menu-link active-link" : "menu-link"
            }
          >
            <FaBed />
            <span>Rooms</span>
          </NavLink>
        </li>
      </ul>

      {/* ===============================
          LOGOUT BUTTON
      =============================== */}

      <button
        type="button"
        className="logout-btn"
        onClick={handleLogout}
      >
        <FaSignOutAlt />
        <span>Logout</span>
      </button>
    </aside>
  );
};

export default Sidebar;