
const express = require("express");

const router = express.Router();

const {
  addRoom,
  getAllRooms,
  getAvailableRooms,
  checkAvailability,
  updateRoom,
  deleteRoom,
} = require("../controllers/roomController");

const protect = require("../middleware/authMiddleware");


// =====================================================
// ADD ROOM
// =====================================================
// ADMIN ONLY

router.post(
  "/",
  protect,
  addRoom
);


// =====================================================
// GET ALL ROOMS
// =====================================================
// ADMIN ONLY

router.get(
  "/",
  protect,
  getAllRooms
);


// =====================================================
// GET AVAILABLE ROOMS
// =====================================================
// PUBLIC ROUTE

router.get(
  "/available",
  getAvailableRooms
);


// =====================================================
// CHECK DATE-WISE ROOM AVAILABILITY
// =====================================================
// PUBLIC ROUTE

router.get(
  "/check-availability",
  checkAvailability
);


// =====================================================
// UPDATE ROOM
// =====================================================
// ADMIN ONLY

router.put(
  "/:id",
  protect,
  updateRoom
);


// =====================================================
// DELETE ROOM
// =====================================================
// ADMIN ONLY

router.delete(
  "/:id",
  protect,
  deleteRoom
);


module.exports = router;
