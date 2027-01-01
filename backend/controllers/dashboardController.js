const Booking = require("../models/Booking");
const Contact = require("../models/Contact");
const Room = require("../models/Room");


// =====================================================
// GET DASHBOARD STATISTICS
// =====================================================

const getDashboardStats = async (req, res) => {
  try {

    // =================================================
    // BOOKING AND CONTACT COUNTS
    // =================================================

    const totalBookings = await Booking.countDocuments();

    const totalContacts = await Contact.countDocuments();

    const pendingBookings = await Booking.countDocuments({
      bookingStatus: "Pending",
    });

    const confirmedBookings = await Booking.countDocuments({
      bookingStatus: "Confirmed",
    });

    const cancelledBookings = await Booking.countDocuments({
      bookingStatus: "Cancelled",
    });


    // =================================================
    // SEPARATE BOOKING COUNTS
    // =================================================

    const totalRoomBookings = await Booking.countDocuments({
      roomType: {
        $ne: "Dining Reservation",
      },
    });

    const totalDiningBookings = await Booking.countDocuments({
      roomType: "Dining Reservation",
    });


    // =================================================
    // GET TODAY'S DATE (INDIAN TIME)
    // =================================================

    const dateParts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(new Date());

    const year = dateParts.find(
      (part) => part.type === "year"
    ).value;

    const month = dateParts.find(
      (part) => part.type === "month"
    ).value;

    const day = dateParts.find(
      (part) => part.type === "day"
    ).value;

    const today = `${year}-${month}-${day}`;

    const startDate = new Date(today);

    const endDate = new Date(
      startDate.getTime() + 24 * 60 * 60 * 1000
    );


    // =================================================
    // FETCH ALL ROOM CATEGORIES
    // =================================================

    const allRooms = await Room.find();

    let totalRooms = 0;
    let availableRooms = 0;
    let bookedRooms = 0;
    let unavailableRooms = 0;


    // =================================================
    // CALCULATE TODAY'S ROOM AVAILABILITY
    // =================================================

    for (const room of allRooms) {

      const roomQuantity = room.totalRooms ?? 1;

      totalRooms += roomQuantity;


      // Find active room bookings for today

      const existingBookings = await Booking.find({

        $or: [
          {
            roomId: room._id,
          },
          {
            roomId: null,
            roomType: room.roomName,
          },
        ],

        roomType: {
          $ne: "Dining Reservation",
        },

        bookingStatus: {
          $in: [
            "Confirmed",
            "Checked In",
          ],
        },

        checkIn: {
          $lt: endDate,
        },

        checkOut: {
          $gt: startDate,
        },

      });


      // Calculate peak occupied rooms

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

      const occupiedRooms = Math.min(
        roomQuantity,
        peakOccupied
      );

      bookedRooms += occupiedRooms;

      const remainingRooms = Math.max(
        0,
        roomQuantity - occupiedRooms
      );


      // Rooms manually marked unavailable

      if (room.status !== "Available") {

        unavailableRooms += remainingRooms;

        continue;

      }


      // Add available room units

      availableRooms += remainingRooms;

    }


    // =================================================
    // SEND DASHBOARD RESPONSE
    // =================================================

    res.status(200).json({

      success: true,

      totalBookings,
      totalContacts,

      pendingBookings,
      confirmedBookings,
      cancelledBookings,

      totalRoomBookings,
      totalDiningBookings,

      totalRooms,
      availableRooms,
      bookedRooms,
      unavailableRooms,

      availabilityDate: today,

    });

  } catch (error) {

    console.error("Dashboard Stats Error:", error);

    res.status(500).json({

      success: false,

      message: "Server Error",

    });

  }
};


// =====================================================
// EXPORT CONTROLLER
// =====================================================

module.exports = {
  getDashboardStats,
};