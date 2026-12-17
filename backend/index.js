require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/database");
const contactRoutes = require("./routes/contactRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const adminRoutes = require("./routes/adminRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const roomRoutes = require("./routes/roomRoutes");

const app = express();

// Connect MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
    res.send("Azure Bay Resort Backend is Running 🚀");
});

// Contact API
app.use("/api/contact", contactRoutes);

// Booking API
app.use("/api/booking", bookingRoutes);

// Admin API
app.use("/api/admin", adminRoutes);

// Dashboard API
app.use("/api/dashboard", dashboardRoutes);

app.use("/api/rooms", roomRoutes);

// Port
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});