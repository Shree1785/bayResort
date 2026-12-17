const express = require("express");

const router = express.Router();

const {
  sendMessage,
  getAllContacts,
  deleteContact,
} = require("../controllers/contactController");

const protect = require("../middleware/authMiddleware");

// =====================================================
// SEND CONTACT MESSAGE
// Public route
// Website visitors can send messages
// =====================================================

router.post("/", sendMessage);


// =====================================================
// ADMIN CONTACT ROUTES
// Protected with JWT
// =====================================================

// Get All Contact Messages
router.get(
  "/",
  protect,
  getAllContacts
);


// Delete Contact Message
router.delete(
  "/:id",
  protect,
  deleteContact
);


module.exports = router;