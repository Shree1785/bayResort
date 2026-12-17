const Admin = require("../models/Admin");
const Booking = require("../models/Booking");
const Contact = require("../models/Contact");
const Room = require("../models/Room");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


// =====================================================
// REGISTER ADMIN
// =====================================================

const registerAdmin = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingAdmin = await Admin.findOne({ email });

    if (existingAdmin) {
      return res.status(400).json({
        success: false,
        message: "Admin already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = new Admin({
      name,
      email,
      password: hashedPassword,
      role: "admin",
    });

    await admin.save();

    res.status(201).json({
      success: true,
      message: "Admin registered successfully",
    });

  } catch (error) {
    console.error("REGISTER ADMIN ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};


// =====================================================
// LOGIN ADMIN
// =====================================================

const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email });

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Admin not found",
      });
    }

    let isMatch = false;


    // =================================================
    // CHECK BCRYPT PASSWORD
    // =================================================

    if (
      typeof admin.password === "string" &&
      (
        admin.password.startsWith("$2a$") ||
        admin.password.startsWith("$2b$") ||
        admin.password.startsWith("$2y$")
      )
    ) {
      isMatch = await bcrypt.compare(
        password,
        admin.password
      );
    }


    // =================================================
    // SUPPORT OLD PLAIN-TEXT PASSWORD
    // =================================================

    else {
      isMatch = password === admin.password;

      if (isMatch) {
        const hashedPassword = await bcrypt.hash(
          password,
          10
        );

        admin.password = hashedPassword;

        await admin.save();
      }
    }


    // =================================================
    // INVALID PASSWORD
    // =================================================

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid Password",
      });
    }


    // =================================================
    // GENERATE JWT
    // =================================================

    const token = jwt.sign(
      {
        id: admin._id,
        role: admin.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );


    // =================================================
    // LOGIN SUCCESS
    // =================================================

    res.status(200).json({
      success: true,
      message: "Login Successful",
      token,

      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
      },
    });

  } catch (error) {
    console.error("LOGIN ADMIN ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};


// =====================================================
// DASHBOARD STATISTICS
// =====================================================

const getDashboardStats = async (req, res) => {
  try {

    // -------------------------------------------------
    // BOOKING STATISTICS
    // -------------------------------------------------

    const totalBookings = await Booking.countDocuments();

    const pendingBookings = await Booking.countDocuments({
      bookingStatus: "Pending",
    });

    const confirmedBookings = await Booking.countDocuments({
      bookingStatus: "Confirmed",
    });


    // -------------------------------------------------
    // CONTACT STATISTICS
    // -------------------------------------------------

    const totalContacts = await Contact.countDocuments();


    // -------------------------------------------------
    // ROOM STATISTICS
    // -------------------------------------------------

    const totalRooms = await Room.countDocuments();

    const availableRooms = await Room.countDocuments({
      status: "Available",
    });


    // -------------------------------------------------
    // SEND RESPONSE
    // -------------------------------------------------

    res.status(200).json({
      totalBookings,
      totalContacts,
      pendingBookings,
      confirmedBookings,
      totalRooms,
      availableRooms,
    });

  } catch (error) {
    console.error("DASHBOARD STATS ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch dashboard statistics",
    });
  }
};


// =====================================================
// RECENT BOOKINGS
// =====================================================

const getRecentBookings = async (req, res) => {
  try {

    const bookings = await Booking.find()
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      success: true,
      bookings,
    });

  } catch (error) {
    console.error("RECENT BOOKINGS ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch recent bookings",
    });
  }
};


// =====================================================
// EXPORTS
// =====================================================

module.exports = {
  registerAdmin,
  loginAdmin,
  getDashboardStats,
  getRecentBookings,
};