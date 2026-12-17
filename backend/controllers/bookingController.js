const Booking = require("../models/Booking");
const nodemailer = require("nodemailer");

// =========================
// Create Booking
// =========================
const createBooking = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      roomType,
      checkIn,
      checkOut,
      guests,
      specialRequest,
    } = req.body;

    // Save Booking
    const booking = new Booking({
      name,
      email,
      phone,
      roomType,
      checkIn,
      checkOut,
      guests,
      specialRequest,
    });

    await booking.save();

    // Email Transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Email to Guest
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Azure Bay Resort Booking Confirmation",
      html: `
        <h2>Booking Confirmation</h2>

        <p>Dear <b>${name}</b>,</p>

        <p>Your booking request has been received successfully.</p>

        <table border="1" cellpadding="8">
          <tr>
            <td><b>Room</b></td>
            <td>${roomType}</td>
          </tr>

          <tr>
            <td><b>Check In</b></td>
            <td>${checkIn}</td>
          </tr>

          <tr>
            <td><b>Check Out</b></td>
            <td>${checkOut}</td>
          </tr>

          <tr>
            <td><b>Guests</b></td>
            <td>${guests}</td>
          </tr>
        </table>

        <br>

        <p>We look forward to welcoming you.</p>

        <h3>Azure Bay Resort</h3>
      `,
    });

    // Email to Admin
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: "New Booking Received",
      html: `
        <h2>New Booking</h2>

        <p><b>Name:</b> ${name}</p>

        <p><b>Email:</b> ${email}</p>

        <p><b>Phone:</b> ${phone}</p>

        <p><b>Room:</b> ${roomType}</p>

        <p><b>Check In:</b> ${checkIn}</p>

        <p><b>Check Out:</b> ${checkOut}</p>

        <p><b>Guests:</b> ${guests}</p>

        <p><b>Special Request:</b></p>

        <p>${specialRequest}</p>
      `,
    });

    res.status(201).json({
      success: true,
      message: "Booking Confirmed Successfully",
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Booking Failed",
    });
  }
};

// =========================
// Get All Bookings
// =========================
const getAllBookings = async (req, res) => {
  try {

    const bookings = await Booking.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      bookings,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch bookings",
    });

  }
};

// =========================
// Update Booking Status
// =========================
const updateBookingStatus = async (req, res) => {
  try {

    const { id } = req.params;

    const { bookingStatus } = req.body;

    const booking = await Booking.findByIdAndUpdate(
      id,
      { bookingStatus },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Booking status updated",
      booking,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Status update failed",
    });

  }
};

// =========================
// Delete Booking
// =========================
const deleteBooking = async (req, res) => {
  try {

    const { id } = req.params;

    await Booking.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Booking deleted successfully",
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Delete failed",
    });

  }
};

module.exports = {
  createBooking,
  getAllBookings,
  updateBookingStatus,
  deleteBooking,
};