const Room = require("../models/Room");
const Booking = require("../models/Booking");


// =====================================================
// ADD ROOM
// =====================================================

const addRoom = async (req, res) => {
  try {
    const {
      roomName,
      roomType,
      price,
      capacity,
      totalRooms,
      description,
      image,
      amenities,
      status,
    } = req.body;

    const room = new Room({
      roomName,
      roomType,
      price,
      capacity,
      totalRooms,
      description,
      image,
      amenities,
      status,
    });

    await room.save();

    res.status(201).json({
      success: true,
      message: "Room added successfully",
      room,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to add room",
    });
  }
};


// =====================================================
// GET ALL ROOMS
// =====================================================

const getAllRooms = async (req, res) => {
  try {
    const rooms = await Room.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      rooms,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch rooms",
    });
  }
};


// =====================================================
// GET AVAILABLE ROOM CATEGORIES
// =====================================================

const getAvailableRooms = async (req, res) => {
  try {
    const rooms = await Room.find({
      status: "Available",
    }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      rooms,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch rooms",
    });
  }
};


// =====================================================
// CHECK DATE-WISE ROOM AVAILABILITY
// =====================================================

const checkAvailability = async (req, res) => {
  try {
    const {
      checkIn,
      checkOut,
      adults,
      children = 0,
      rooms = 1,
    } = req.query;

    const adultCount = Number(adults);
    const childCount = Number(children);
    const roomCount = Number(rooms);

    const totalGuests = adultCount + childCount;


    // =================================================
    // VALIDATE GUEST AND ROOM COUNTS
    // =================================================

    if (
      !Number.isInteger(adultCount) ||
      !Number.isInteger(childCount) ||
      !Number.isInteger(roomCount) ||
      adultCount < 1 ||
      adultCount > 30 ||
      childCount < 0 ||
      childCount > 25 ||
      roomCount < 1 ||
      roomCount > 5 ||
      adultCount < roomCount
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid guest or room selection",
      });
    }


    // =================================================
    // VALIDATE DATES
    // =================================================

    const datePattern = /^\d{4}-\d{2}-\d{2}$/;

    if (
      !datePattern.test(checkIn || "") ||
      !datePattern.test(checkOut || "")
    ) {
      return res.status(400).json({
        success: false,
        message: "Please select valid dates",
      });
    }

    const startDate = new Date(checkIn);
    const endDate = new Date(checkOut);

    if (
      isNaN(startDate.getTime()) ||
      isNaN(endDate.getTime()) ||
      startDate.toISOString().slice(0, 10) !== checkIn ||
      endDate.toISOString().slice(0, 10) !== checkOut ||
      endDate <= startDate
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid check-in or check-out date",
      });
    }


    // =================================================
    // CURRENT DATE IN INDIAN TIMEZONE
    // =================================================

    const today = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());

    if (checkIn < today) {
      return res.status(400).json({
        success: false,
        message: "Check-in cannot be in the past",
      });
    }


    // =================================================
    // CALCULATE TOTAL NIGHTS
    // =================================================

    const dayMs = 24 * 60 * 60 * 1000;

    const totalNights =
      (endDate - startDate) / dayMs;


    // =================================================
    // ACTIVE BOOKING STATUSES
    // =================================================

    // Pending bookings also reserve room inventory.
    // Admin confirmation is not required to block a room.

    const activeBookingStatuses = [
      "Pending",
      "Confirmed",
      "Checked In",
    ];


    // =================================================
    // FETCH AVAILABLE ROOM CATEGORIES
    // =================================================

    const availableCategories = await Room.find({
      status: "Available",
    }).sort({
      price: 1,
    });

    const results = [];


    // =================================================
    // CHECK EACH ROOM CATEGORY
    // =================================================

    for (const room of availableCategories) {

      const totalRooms = room.totalRooms ?? 1;


      // Skip categories with insufficient total rooms

      if (totalRooms < roomCount) {
        continue;
      }


      // Check guest capacity

      if (room.capacity * roomCount < totalGuests) {
        continue;
      }


      // ===============================================
      // FIND OVERLAPPING ACTIVE ROOM BOOKINGS
      // ===============================================

      const existingBookings = await Booking.find({

        // Exclude dining reservations

        roomType: {
          $ne: "Dining Reservation",
        },

        // Match current and older room bookings

        $or: [
          {
            roomId: room._id,
          },
          {
            roomId: null,
            roomType: room.roomName,
          },
        ],

        // Include Pending bookings

        bookingStatus: {
          $in: activeBookingStatuses,
        },

        // Check overlapping dates

        checkIn: {
          $lt: endDate,
        },

        checkOut: {
          $gt: startDate,
        },

      });


      // ===============================================
      // CALCULATE OCCUPIED ROOMS
      // ===============================================

      const events = [];

      for (const booking of existingBookings) {

        const quantity = booking.rooms || 1;

        const start = Math.max(
          booking.checkIn.getTime(),
          startDate.getTime()
        );

        const end = Math.min(
          booking.checkOut.getTime(),
          endDate.getTime()
        );

        events.push({
          time: start,
          change: quantity,
        });

        events.push({
          time: end,
          change: -quantity,
        });

      }


      // Sort booking events

      events.sort(
        (a, b) =>
          a.time - b.time || a.change - b.change
      );


      let occupied = 0;
      let peakOccupied = 0;


      for (const event of events) {

        occupied += event.change;

        peakOccupied = Math.max(
          peakOccupied,
          occupied
        );

      }


      // ===============================================
      // CALCULATE REMAINING AVAILABLE ROOMS
      // ===============================================

      const availableRooms = Math.max(
        0,
        totalRooms - peakOccupied
      );


      // ===============================================
      // HIDE UNAVAILABLE ROOM CARDS
      // ===============================================

      // If all room units are already reserved,
      // do not include this room in the response.

      if (availableRooms === 0) {
        continue;
      }


      // If available units are less than requested,
      // do not display this room category.

      if (availableRooms < roomCount) {
        continue;
      }


      // ===============================================
      // CALCULATE TOTAL BOOKING AMOUNT
      // ===============================================

      const totalAmount =
        room.price * roomCount * totalNights;


      // ===============================================
      // RETURN ONLY AVAILABLE ROOM CATEGORIES
      // ===============================================

      results.push({
        ...room.toObject(),
        totalRooms,
        availableRooms,
        requestedRooms: roomCount,
        totalGuests,
        totalNights,
        pricePerNight: room.price,
        totalAmount,
      });

    }


    // =================================================
    // SEND AVAILABILITY RESPONSE
    // =================================================

    res.status(200).json({
      success: true,

      message:
        results.length > 0
          ? "Available rooms found"
          : "No rooms available for your selection",

      searchDetails: {
        checkIn,
        checkOut,
        adults: adultCount,
        children: childCount,
        rooms: roomCount,
        totalGuests,
        totalNights,
      },

      rooms: results,
    });

  } catch (error) {

    console.error(
      "Room availability error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Failed to check room availability",
    });

  }
};


// =====================================================
// UPDATE ROOM
// =====================================================

const updateRoom = async (req, res) => {
  try {
    const { id } = req.params;

    const room = await Room.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!room) {
      return res.status(404).json({
        success: false,
        message: "Room not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Room updated successfully",
      room,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Update failed",
    });
  }
};


// =====================================================
// DELETE ROOM
// =====================================================

const deleteRoom = async (req, res) => {
  try {
    const { id } = req.params;

    await Room.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Room deleted successfully",
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Delete failed",
    });
  }
};


// =====================================================
// EXPORT CONTROLLERS
// =====================================================

module.exports = {
  addRoom,
  getAllRooms,
  getAvailableRooms,
  checkAvailability,
  updateRoom,
  deleteRoom,
};