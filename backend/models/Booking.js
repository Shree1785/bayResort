
const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    roomType: {
      type: String,
      required: true,
    },

    roomId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Room",
      default: null,
    },

    // =========================
    // ROOM BOOKING DATES
    // =========================

    checkIn: {
      type: Date,
      required: true,
    },

    checkOut: {
      type: Date,
      required: true,
    },

    // =========================
    // DINING RESERVATION
    // =========================

    reservationDate: {
      type: String,
      trim: true,
      default: null,
    },

    reservationTime: {
      type: String,
      trim: true,

      enum: [
        "07:00",
        "08:00",
        "09:00",
        "10:00",
        "12:00",
        "13:00",
        "14:00",
        "19:00",
        "20:00",
        "21:00",
        "22:00",
        null,
      ],

      default: null,
    },

    diningSlotKey: {
      type: String,
      trim: true,
      default: undefined,
    },

    // =========================
    // GUEST DETAILS
    // =========================

    guests: {
      type: Number,
      required: true,
    },

    adults: {
      type: Number,
      min: 1,
      default: null,
    },

    children: {
      type: Number,
      min: 0,
      default: 0,
    },

    rooms: {
      type: Number,
      min: 1,
      default: 1,
      validate: {
        validator: Number.isInteger,
        message: "Room count must be a whole number",
      },
    },

    // =========================
    // ROOM PRICE DETAILS
    // =========================

    totalNights: {
      type: Number,
      min: 1,
      default: null,
    },

    pricePerNight: {
      type: Number,
      min: 0,
      default: null,
    },

    totalAmount: {
      type: Number,
      min: 0,
      default: null,
    },

    specialRequest: {
      type: String,
      default: "",
    },

    // =========================
    // BOOKING STATUS
    // =========================

    bookingStatus: {
      type: String,
      enum: [
        "Pending",
        "Confirmed",
        "Checked In",
        "Checked Out",
        "Cancelled",
      ],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

// =========================
// PREVENT DUPLICATE DINING
// RESERVATION TIME SLOTS
// =========================

bookingSchema.index(
  {
    diningSlotKey: 1,
  },
  {
    unique: true,

    partialFilterExpression: {
      roomType: "Dining Reservation",
      diningSlotKey: {
        $type: "string",
      },
    },

    name: "unique_dining_slot",
  }
);

module.exports = mongoose.model("Booking", bookingSchema);
