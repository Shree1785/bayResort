const Booking = require("../models/Booking");
const Room = require("../models/Room");
const nodemailer = require("nodemailer");

const {
  parsePhoneNumberFromString,
} = require("libphonenumber-js/max");

const ACTIVE_STATUSES = [
  "Pending",
  "Confirmed",
  "Checked In",
];

const BOOKING_STATUSES = [
  "Pending",
  "Confirmed",
  "Checked In",
  "Checked Out",
  "Cancelled",
];

// =====================================================
// DINING TIME SLOTS
// =====================================================

const DINING_TIME_SLOTS = [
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
];

// Serialize booking operations in this server process

let bookingQueue = Promise.resolve();

const runExclusive = (operation) => {
  const result = bookingQueue.then(operation);

  bookingQueue = result.catch(() => {});

  return result;
};

const createError = (message, status = 400) => {
  const error = new Error(message);
  error.status = status;
  return error;
};

// =====================================================
// VALIDATE INTERNATIONAL PHONE NUMBER
// =====================================================

const validatePhoneNumber = (phone) => {
  if (
    typeof phone !== "string" ||
    !phone.trim()
  ) {
    throw createError(
      "Please enter your phone number"
    );
  }

  const phoneNumber = phone.trim();

  if (!phoneNumber.startsWith("+")) {
    throw createError(
      "Please include your country calling code"
    );
  }

  const parsedPhone = parsePhoneNumberFromString(
    phoneNumber,
    {
      extract: false,
    }
  );

  if (
    !parsedPhone ||
    !parsedPhone.isValid() ||
    parsedPhone.ext
  ) {
    throw createError(
      "Please enter a valid international phone number"
    );
  }

  // Return standard international E.164 format

  return parsedPhone.number;
};

// =====================================================
// GET CURRENT DATE IN INDIA
// =====================================================

const getToday = () => {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const year = parts.find(
    (part) => part.type === "year"
  ).value;

  const month = parts.find(
    (part) => part.type === "month"
  ).value;

  const day = parts.find(
    (part) => part.type === "day"
  ).value;

  return `${year}-${month}-${day}`;
};

// =====================================================
// VALIDATE DINING DATE
// =====================================================

const validateDiningDate = (reservationDate) => {
  if (
    typeof reservationDate !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(reservationDate)
  ) {
    throw createError(
      "Please select a valid reservation date"
    );
  }

  const date = new Date(reservationDate);

  if (
    isNaN(date.getTime()) ||
    date.toISOString().slice(0, 10) !== reservationDate
  ) {
    throw createError("Invalid reservation date");
  }

  if (reservationDate < getToday()) {
    throw createError(
      "Reservation date cannot be in the past"
    );
  }

  return date;
};

// =====================================================
// VALIDATE DINING DATE AND TIME
// =====================================================

const validateDiningSlot = (
  reservationDate,
  reservationTime
) => {
  const date = validateDiningDate(reservationDate);

  if (!DINING_TIME_SLOTS.includes(reservationTime)) {
    throw createError(
      "Please select a valid dining time slot"
    );
  }

  const reservationDateTime = new Date(
    `${reservationDate}T${reservationTime}:00+05:30`
  );

  if (reservationDateTime <= new Date()) {
    throw createError(
      "Please select a future reservation time"
    );
  }

  return {
    date,
    diningSlotKey:
      `${reservationDate}_${reservationTime}`,
  };
};

// =====================================================
// FORMAT DINING TIME
// =====================================================

const formatDiningTime = (time) => {
  if (!time) return "Not recorded";

  const [hours, minutes] = time.split(":");

  const hour = Number(hours);

  const period = hour >= 12 ? "PM" : "AM";

  const formattedHour = String(
    hour % 12 || 12
  ).padStart(2, "0");

  return `${formattedHour}:${minutes} ${period}`;
};

// =====================================================
// CHECK DINING SLOT AVAILABILITY
// =====================================================

const checkDiningSlot = async (
  diningSlotKey,
  excludedBookingId = null
) => {
  const query = {
    roomType: "Dining Reservation",
    diningSlotKey,
  };

  if (excludedBookingId) {
    query._id = {
      $ne: excludedBookingId,
    };
  }

  const existingReservation =
    await Booking.exists(query);

  if (existingReservation) {
    throw createError(
      "This dining time slot is already booked. Please select another time.",
      409
    );
  }
};

// =====================================================
// HANDLE BOOKING ERRORS
// =====================================================

const handleBookingError = (
  res,
  error,
  fallbackMessage
) => {
  console.error(error);

  if (
    error.code === 11000 &&
    (
      error.keyPattern?.diningSlotKey ||
      error.keyValue?.diningSlotKey ||
      error.message?.includes("unique_dining_slot")
    )
  ) {
    return res.status(409).json({
      success: false,
      message:
        "This dining time slot is already booked. Please select another time.",
    });
  }

  if (
    error.name === "ValidationError" ||
    error.name === "CastError"
  ) {
    return res.status(400).json({
      success: false,
      message: "Invalid booking details",
    });
  }

  return res.status(error.status || 500).json({
    success: false,
    message: error.status
      ? error.message
      : fallbackMessage,
  });
};

// =====================================================
// VALIDATE ROOM BOOKING DATES
// =====================================================

const validateDates = (checkIn, checkOut) => {
  const pattern = /^\d{4}-\d{2}-\d{2}$/;

  if (
    !pattern.test(checkIn || "") ||
    !pattern.test(checkOut || "")
  ) {
    throw createError("Please select valid dates");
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
    throw createError(
      "Invalid check-in or check-out date"
    );
  }

  if (checkIn < getToday()) {
    throw createError(
      "Check-in cannot be in the past"
    );
  }

  return {
    startDate,
    endDate,
    totalNights:
      (endDate - startDate) /
      (24 * 60 * 60 * 1000),
  };
};

// =====================================================
// CHECK ROOM INVENTORY
// =====================================================

const checkRoomInventory = async (
  room,
  startDate,
  endDate,
  requestedRooms,
  excludedBookingId = null
) => {
  const query = {
    $or: [
      { roomId: room._id },
      {
        roomId: null,
        roomType: room.roomName,
      },
    ],

    bookingStatus: {
      $in: ACTIVE_STATUSES,
    },

    checkIn: {
      $lt: endDate,
    },

    checkOut: {
      $gt: startDate,
    },
  };

  if (excludedBookingId) {
    query._id = {
      $ne: excludedBookingId,
    };
  }

  const existingBookings = await Booking.find(query);

  const events = [];

  for (const booking of existingBookings) {
    const quantity = booking.rooms || 1;

    events.push({
      time: Math.max(
        booking.checkIn.getTime(),
        startDate.getTime()
      ),
      change: quantity,
    });

    events.push({
      time: Math.min(
        booking.checkOut.getTime(),
        endDate.getTime()
      ),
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

  const availableRooms = Math.max(
    0,
    (room.totalRooms ?? 1) - peakOccupied
  );

  if (availableRooms < requestedRooms) {
    throw createError(
      "Requested rooms are no longer available for these dates",
      409
    );
  }

  return availableRooms;
};

// =====================================================
// GET BOOKED DINING TIME SLOTS
// =====================================================

const getBookedDiningSlots = async (req, res) => {
  try {
    const { date } = req.query;

    validateDiningDate(date);

    const bookings = await Booking.find({
      roomType: "Dining Reservation",

      reservationDate: date,

      diningSlotKey: {
        $type: "string",
      },
    })
      .select("reservationTime -_id")
      .lean();

    const bookedTimes = [
      ...new Set(
        bookings.map(
          (booking) => booking.reservationTime
        )
      ),
    ].filter((time) =>
      DINING_TIME_SLOTS.includes(time)
    );

    const availableTimes =
      DINING_TIME_SLOTS.filter((time) => {
        const slotDateTime = new Date(
          `${date}T${time}:00+05:30`
        );

        return (
          !bookedTimes.includes(time) &&
          slotDateTime > new Date()
        );
      });

    res.status(200).json({
      success: true,
      reservationDate: date,
      bookedTimes,
      availableTimes,
    });

  } catch (error) {
    return handleBookingError(
      res,
      error,
      "Failed to fetch dining time slots"
    );
  }
};

// =====================================================
// SEND BOOKING EMAILS
// =====================================================

const sendBookingEmails = async (booking) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",

    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const isDining =
    booking.roomType === "Dining Reservation";

  const formatDate = (date) =>
    new Date(date).toISOString().slice(0, 10);

  const bookingDetails = isDining
    ? `
Reservation: Dining Reservation
Reservation Date: ${booking.reservationDate}
Reservation Time: ${formatDiningTime(booking.reservationTime)} IST
Guests: ${booking.guests}
Status: ${booking.bookingStatus}
`
    : `
Reservation: ${booking.roomType}
Check In: ${formatDate(booking.checkIn)}
Check Out: ${formatDate(booking.checkOut)}
Guests: ${booking.guests}
Status: ${booking.bookingStatus}
Rooms: ${booking.rooms}
Adults: ${booking.adults}
Children: ${booking.children}
Total Nights: ${booking.totalNights}
Total Amount: INR ${booking.totalAmount}
`;

  const results = await Promise.allSettled([
    transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: booking.email,

      subject: isDining
        ? "Azure Bay Resort Dining Reservation Received"
        : "Azure Bay Resort Booking Received",

      text: `
Dear ${booking.name},

Your ${isDining ? "dining reservation" : "booking"} request has been received successfully.

${bookingDetails}

We look forward to welcoming you.

Azure Bay Resort
      `,
    }),

    transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,

      subject: isDining
        ? "New Dining Reservation Received"
        : "New Booking Received",

      text: `
${isDining ? "New Dining Reservation" : "New Booking"}

Name: ${booking.name}
Email: ${booking.email}
Phone: ${booking.phone}

${bookingDetails}

Special Request:
${booking.specialRequest || "None"}
      `,
    }),
  ]);

  for (const result of results) {
    if (result.status === "rejected") {
      console.error(
        "Booking email failed:",
        result.reason
      );
    }
  }

  return results.every(
    (result) => result.status === "fulfilled"
  );
};

// =====================================================
// CREATE BOOKING
// =====================================================

const createBooking = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      roomId,
      roomType,
      checkIn,
      checkOut,
      reservationDate,
      reservationTime,
      guests,
      adults,
      children = 0,
      rooms = 1,
      specialRequest = "",
    } = req.body;

    // Validate personal information

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof phone !== "string" ||
      typeof roomType !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !roomType.trim()
    ) {
      throw createError(
        "Please fill all required booking details"
      );
    }

    // Validate email address

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        email.trim()
      )
    ) {
      throw createError(
        "Please enter a valid email address"
      );
    }

    // =============================================
    // VALIDATE INTERNATIONAL PHONE NUMBER
    // =============================================

    const normalizedPhone =
      validatePhoneNumber(phone);

    const isDining =
      roomType === "Dining Reservation";

    const guestCount = Number(guests);

    const booking = await runExclusive(async () => {

      // =============================================
      // DINING RESERVATION
      // =============================================

      if (isDining) {

        if (
          !Number.isInteger(guestCount) ||
          guestCount < 1
        ) {
          throw createError(
            "Please enter a valid number of guests"
          );
        }

        const {
          date,
          diningSlotKey,
        } = validateDiningSlot(
          reservationDate,
          reservationTime
        );

        // Ensure the unique index is initialized

        await Booking.init();

        // Check whether the time slot is already booked

        await checkDiningSlot(diningSlotKey);

        // Save dining reservation

        return Booking.create({
          name: name.trim(),
          email: email.trim(),

          // Store international phone number

          phone: normalizedPhone,

          roomType: "Dining Reservation",

          checkIn: date,
          checkOut: date,

          reservationDate,
          reservationTime,
          diningSlotKey,

          guests: guestCount,

          specialRequest,

          bookingStatus: "Pending",
        });
      }

      // =============================================
      // ROOM BOOKING
      // =============================================

      const {
        startDate,
        endDate,
        totalNights,
      } = validateDates(checkIn, checkOut);

      // Validate guest selection

      const adultCount = Number(
        adults ?? guests
      );

      const childCount = Number(children);
      const roomCount = Number(rooms);

      const totalGuests =
        adultCount + childCount;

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
        throw createError(
          "Invalid guest or room selection"
        );
      }

      // Find room in MongoDB

      if (
        roomId &&
        !/^[a-fA-F0-9]{24}$/.test(roomId)
      ) {
        throw createError("Invalid room ID");
      }

      const room = roomId
        ? await Room.findById(roomId)
        : await Room.findOne({
            roomName: roomType,
          });

      if (!room) {
        throw createError(
          "Selected room was not found",
          404
        );
      }

      if (room.status !== "Available") {
        throw createError(
          "Selected room is unavailable",
          409
        );
      }

      // Check guest capacity

      if (
        totalGuests >
        room.capacity * roomCount
      ) {
        throw createError(
          "Selected rooms cannot accommodate all guests"
        );
      }

      // Recheck room availability before saving

      await checkRoomInventory(
        room,
        startDate,
        endDate,
        roomCount
      );

      // Calculate price using MongoDB values

      const pricePerNight = room.price;

      const totalAmount =
        pricePerNight *
        roomCount *
        totalNights;

      // Save room booking

      return Booking.create({
        name: name.trim(),
        email: email.trim(),

        // Store international phone number

        phone: normalizedPhone,

        roomId: room._id,
        roomType: room.roomName,

        checkIn: startDate,
        checkOut: endDate,

        guests: totalGuests,
        adults: adultCount,
        children: childCount,
        rooms: roomCount,

        totalNights,
        pricePerNight,
        totalAmount,

        specialRequest,
        bookingStatus: "Pending",
      });
    });

    // =============================================
    // SEND EMAILS AFTER SAVING
    // =============================================

    let emailsSent = false;

    try {
      emailsSent = await sendBookingEmails(booking);

    } catch (emailError) {
      console.error(
        "Email notification failed:",
        emailError
      );
    }

    // Booking remains successful even if email fails

    res.status(201).json({
      success: true,

      message: isDining
        ? "Dining reservation submitted successfully"
        : "Booking request submitted successfully",

      booking,
      emailsSent,
    });

  } catch (error) {
    return handleBookingError(
      res,
      error,
      "Booking Failed"
    );
  }
};

// =====================================================
// GET ALL BOOKINGS
// =====================================================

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

// =====================================================
// UPDATE BOOKING STATUS
// =====================================================

const updateBookingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { bookingStatus } = req.body;

    if (!BOOKING_STATUSES.includes(bookingStatus)) {
      throw createError(
        "Invalid booking status"
      );
    }

    const booking = await runExclusive(async () => {

      const existingBooking =
        await Booking.findById(id);

      if (!existingBooking) {
        throw createError(
          "Booking not found",
          404
        );
      }

      // =============================================
      // DINING RESERVATION STATUS
      // =============================================

      if (
        existingBooking.roomType ===
        "Dining Reservation"
      ) {

        // Release time slot after cancellation

        if (bookingStatus === "Cancelled") {

          existingBooking.diningSlotKey = undefined;

        } else if (
          existingBooking.reservationDate &&
          existingBooking.reservationTime
        ) {

          // Recheck the slot when restoring a reservation

          const diningSlotKey =
            `${existingBooking.reservationDate}_${existingBooking.reservationTime}`;

          if (!existingBooking.diningSlotKey) {

            if (ACTIVE_STATUSES.includes(bookingStatus)) {
              validateDiningSlot(
                existingBooking.reservationDate,
                existingBooking.reservationTime
              );
            }

            await Booking.init();

            await checkDiningSlot(
              diningSlotKey,
              existingBooking._id
            );

            existingBooking.diningSlotKey =
              diningSlotKey;
          }

        } else if (
          existingBooking.bookingStatus === "Cancelled" &&
          ACTIVE_STATUSES.includes(bookingStatus)
        ) {
          throw createError(
            "This old dining reservation has no recorded time slot and cannot be reactivated",
            409
          );
        }

      } else {

        // =============================================
        // ROOM BOOKING STATUS
        // =============================================

        // Recheck inventory when reactivating
        // cancelled or checked-out room bookings

        if (
          ACTIVE_STATUSES.includes(bookingStatus) &&
          !ACTIVE_STATUSES.includes(
            existingBooking.bookingStatus
          )
        ) {

          const room = existingBooking.roomId
            ? await Room.findById(
                existingBooking.roomId
              )
            : await Room.findOne({
                roomName: existingBooking.roomType,
              });

          if (
            !room ||
            room.status !== "Available"
          ) {
            throw createError(
              "Room is no longer available",
              409
            );
          }

          const requestedRooms =
            existingBooking.rooms || 1;

          if (
            existingBooking.guests >
            room.capacity * requestedRooms
          ) {
            throw createError(
              "Room capacity is insufficient",
              409
            );
          }

          await checkRoomInventory(
            room,
            existingBooking.checkIn,
            existingBooking.checkOut,
            requestedRooms,
            existingBooking._id
          );
        }
      }

      // Save updated booking status

      existingBooking.bookingStatus =
        bookingStatus;

      await existingBooking.save();

      return existingBooking;
    });

    res.status(200).json({
      success: true,
      message: "Booking status updated",
      booking,
    });

  } catch (error) {
    return handleBookingError(
      res,
      error,
      "Status update failed"
    );
  }
};

// =====================================================
// DELETE BOOKING
// =====================================================

const deleteBooking = async (req, res) => {
  try {
    const { id } = req.params;

    await runExclusive(async () => {

      const booking =
        await Booking.findByIdAndDelete(id);

      if (!booking) {
        throw createError(
          "Booking not found",
          404
        );
      }
    });

    res.status(200).json({
      success: true,
      message: "Booking deleted successfully",
    });

  } catch (error) {
    return handleBookingError(
      res,
      error,
      "Delete failed"
    );
  }
};

// =====================================================
// EXPORT CONTROLLERS
// =====================================================

module.exports = {
  createBooking,
  getAllBookings,
  updateBookingStatus,
  deleteBooking,
  getBookedDiningSlots,
};