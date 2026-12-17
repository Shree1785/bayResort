const Booking = require("../models/Booking");
const Contact = require("../models/Contact");

const getDashboardStats = async (req, res) => {
  try {
    // Total Bookings
    const totalBookings = await Booking.countDocuments();

    // Total Contacts
    const totalContacts = await Contact.countDocuments();

    // Booking Status Counts
    const pendingBookings = await Booking.countDocuments({
      bookingStatus: "Pending",
    });

    const confirmedBookings = await Booking.countDocuments({
      bookingStatus: "Confirmed",
    });

    const cancelledBookings = await Booking.countDocuments({
      bookingStatus: "Cancelled",
    });

    res.status(200).json({
      success: true,
      totalBookings,
      totalContacts,
      pendingBookings,
      confirmedBookings,
      cancelledBookings,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};

module.exports = {
  getDashboardStats,
};