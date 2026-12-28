import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "./AdminLogin.css";

// =================================
// ADMIN TOASTER
// =================================

const AdminToast = Swal.mixin({
  toast: true,
  position: "top",
  showConfirmButton: false,
  showCloseButton: true,
  timer: 3000,
  timerProgressBar: true,
  background: "#081C3A",
  color: "#ffffff",

  customClass: {
    popup: "admin-toast-popup",
    title: "admin-toast-title",
    htmlContainer: "admin-toast-message",
    timerProgressBar: "admin-toast-progress",
    closeButton: "admin-toast-close",
  },
});

// =================================
// ADMIN LOGIN
// =================================

const AdminLogin = () => {
  const navigate = useNavigate();

  const [admin, setAdmin] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setAdmin({
      ...admin,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:5000/api/admin/login",
        admin
      );

      // Save JWT token

      localStorage.setItem(
        "adminToken",
        res.data.token
      );

      // Save admin information

      localStorage.setItem(
        "adminInfo",
        JSON.stringify(res.data.admin)
      );

      // Success toaster

      await AdminToast.fire({
        icon: "success",
        iconColor: "#D4AF37",
        title: "Welcome Back, Admin!",
        text: "Login Successful!",
      });

      // Redirect to Admin Dashboard

      navigate("/admin/dashboard");

    } catch (error) {

      console.error("Admin Login Error:", error);

      // Display original backend error

      await AdminToast.fire({
        icon: "error",
        iconColor: "#F87171",
        title: "Login Failed",
        text:
          error.response?.data?.message ||
          "Login Failed",
      });

    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        width: "400px",
        margin: "160px auto 80px",
        padding: "30px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        background: "#fff",
        boxShadow:
          "0 10px 30px rgba(0,0,0,0.08)",
      }}
    >

      <h2
        style={{
          color: "#0d2346",
          marginBottom: "25px",
        }}
      >
        Admin Login
      </h2>

      <form onSubmit={handleSubmit}>

        {/* Email */}

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={admin.email}
          onChange={handleChange}
          required
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
            boxSizing: "border-box",
            border: "1px solid #ddd",
            borderRadius: "6px",
          }}
        />

        {/* Password */}

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={admin.password}
          onChange={handleChange}
          required
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "20px",
            boxSizing: "border-box",
            border: "1px solid #ddd",
            borderRadius: "6px",
          }}
        />

        {/* Login Button */}

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: "12px",
            background: loading
              ? "#999"
              : "#0d2346",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: loading
              ? "not-allowed"
              : "pointer",
            fontWeight: "600",
          }}
        >
          {loading
            ? "Logging in..."
            : "Login"}
        </button>

      </form>

    </div>
  );
};

export default AdminLogin;