
const express = require("express");

const router = express.Router();

const {
  createBooking,
  getAllBookings,
  updateBookingStatus,
  deleteBooking,
  getBookedDiningSlots,
} = require("../controllers/bookingController");

const protect = require("../middleware/authMiddleware");

// =====================================================
// CREATE BOOKING
// Public route
// Website guests must be able to make bookings
// =====================================================

router.post("/", createBooking);

// =====================================================
// GET BOOKED DINING TIME SLOTS
// Public route
// =====================================================

router.get(
  "/dining-slots",
  getBookedDiningSlots
);

// =====================================================
// ADMIN BOOKING ROUTES
// Protected with JWT
// =====================================================

// Get All Bookings

router.get(
  "/",
  protect,
  getAllBookings
);

// Update Booking Status

router.put(
  "/:id",
  protect,
  updateBookingStatus
);

// Delete Booking

router.delete(
  "/:id",
  protect,
  deleteBooking
);

module.exports = router;
