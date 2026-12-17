const express = require("express");

const router = express.Router();

const {
  addRoom,
  getAllRooms,
  getAvailableRooms,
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
// Used by Admin Rooms page.

router.get(
  "/",
  protect,
  getAllRooms
);


// =====================================================
// GET AVAILABLE ROOMS
// =====================================================
// PUBLIC ROUTE
// Used by the main website.

router.get(
  "/available",
  getAvailableRooms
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