const Room = require("../models/Room");

// =============================
// Add Room
// =============================
const addRoom = async (req, res) => {
  try {

    const {
      roomName,
      roomType,
      price,
      capacity,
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

// =============================
// Get All Rooms
// =============================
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

// =============================
// Get Available Rooms (Website)
// =============================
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


// =============================
// Update Room
// =============================
const updateRoom = async (req, res) => {
  try {

    const { id } = req.params;

    const room = await Room.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    );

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

// =============================
// Delete Room
// =============================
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

module.exports = {
  addRoom,
  getAllRooms,
  getAvailableRooms,
  updateRoom,
  deleteRoom,
};