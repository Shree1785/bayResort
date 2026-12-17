const express = require("express");

const router = express.Router();

const {
  registerAdmin,
  loginAdmin,
  getDashboardStats,
  getRecentBookings,
} = require("../controllers/adminController");

const protect = require("../middleware/authMiddleware");

// =====================================================
// PUBLIC ADMIN ROUTES
// =====================================================

// Register Admin
router.post("/register", registerAdmin);

// Admin Login
router.post("/login", loginAdmin);


// =====================================================
// PROTECTED ADMIN ROUTES
// =====================================================

// Dashboard Statistics
router.get(
  "/dashboard-stats",
  protect,
  getDashboardStats
);

// Recent Bookings
router.get(
  "/recent-bookings",
  protect,
  getRecentBookings
);


module.exports = router;