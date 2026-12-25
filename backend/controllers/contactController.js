const Contact = require("../models/Contact");
const nodemailer = require("nodemailer");

const {
  parsePhoneNumberFromString,
} = require("libphonenumber-js/max");

// ================================
// Validate International Phone
// ================================

const validatePhoneNumber = (phone) => {
  if (
    typeof phone !== "string" ||
    !phone.trim()
  ) {
    return null;
  }

  const phoneNumber = phone.trim();

  if (!phoneNumber.startsWith("+")) {
    return null;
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
    return null;
  }

  // Return standard international E.164 format

  return parsedPhone.number;
};

// ================================
// Escape HTML for Email Security
// ================================

const escapeHtml = (value) => {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
};

// ================================
// Send Contact Message
// ================================

const sendMessage = async (req, res) => {
  try {

    const {
      name,
      email,
      phone,
      subject,
      message,
    } = req.body;

    // ================================
    // Validate Required Fields
    // ================================

    const requiredFields = [
      name,
      email,
      phone,
      subject,
      message,
    ];

    if (
      requiredFields.some(
        (field) =>
          typeof field !== "string" ||
          !field.trim()
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields",
      });
    }

    // ================================
    // Validate Email Address
    // ================================

    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address",
      });
    }

    // ================================
    // Validate International Phone
    // ================================

    const normalizedPhone =
      validatePhoneNumber(phone);

    if (!normalizedPhone) {
      return res.status(400).json({
        success: false,
        message:
          "Please enter a valid international phone number",
      });
    }

    // ================================
    // Save to MongoDB
    // ================================

    const newContact = new Contact({
      name: name.trim(),
      email: email.trim(),
      phone: normalizedPhone,
      subject: subject.trim(),
      message: message.trim(),
    });

    await newContact.save();

    // ================================
    // Send Email Notification
    // ================================

    let emailsSent = false;

    try {

      const transporter =
        nodemailer.createTransport({
          service: "gmail",

          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
          },
        });

      const mailOptions = {
        from: process.env.EMAIL_USER,

        to: process.env.EMAIL_USER,

        subject: `Azure Bay Resort Contact - ${subject.trim().replace(/[\r\n]+/g, " ")}`,

        html: `
          <h2>New Contact Form Submission</h2>

          <hr>

          <p>
            <strong>Name:</strong>
            ${escapeHtml(newContact.name)}
          </p>

          <p>
            <strong>Email:</strong>
            ${escapeHtml(newContact.email)}
          </p>

          <p>
            <strong>Phone:</strong>
            ${escapeHtml(normalizedPhone)}
          </p>

          <p>
            <strong>Subject:</strong>
            ${escapeHtml(newContact.subject)}
          </p>

          <p>
            <strong>Message:</strong>
          </p>

          <p>
            ${escapeHtml(newContact.message).replace(/\n/g, "<br>")}
          </p>

          <hr>

          <p>
            <strong>
              Saved in MongoDB Successfully ✅
            </strong>
          </p>
        `,
      };

      await transporter.sendMail(mailOptions);

      emailsSent = true;

    } catch (emailError) {

      console.error(
        "Contact email notification failed:",
        emailError
      );

    }

    // ================================
    // Return Success Response
    // ================================

    res.status(200).json({
      success: true,

      message: "Message sent successfully!",

      emailsSent,
    });

  } catch (error) {

    console.error(error);

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Invalid contact details",
      });
    }

    res.status(500).json({
      success: false,
      message: "Something went wrong!",
    });

  }
};

// ================================
// Get All Contact Messages
// ================================

const getAllContacts = async (req, res) => {
  try {

    const contacts = await Contact.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      contacts,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch contacts",
    });

  }
};

// ================================
// Delete Contact Message
// ================================

const deleteContact = async (req, res) => {
  try {

    const { id } = req.params;

    await Contact.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Contact deleted successfully",
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Delete failed",
    });

  }
};

// ================================
// Export Controllers
// ================================

module.exports = {
  sendMessage,
  getAllContacts,
  deleteContact,
};