const Contact = require("../models/Contact");
const nodemailer = require("nodemailer");

// ================================
// Send Contact Message
// ================================
const sendMessage = async (req, res) => {
  try {

    const { name, email, phone, subject, message } = req.body;

    // Save to MongoDB
    const newContact = new Contact({
      name,
      email,
      phone,
      subject,
      message,
    });

    await newContact.save();

    // Send Email
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: `Azure Bay Resort Contact - ${subject}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <hr>

        <p><strong>Name:</strong> ${name}</p>

        <p><strong>Email:</strong> ${email}</p>

        <p><strong>Phone:</strong> ${phone}</p>

        <p><strong>Subject:</strong> ${subject}</p>

        <p><strong>Message:</strong></p>

        <p>${message}</p>

        <hr>

        <p><strong>Saved in MongoDB Successfully ✅</strong></p>
      `,
    };

    await transporter.sendMail(mailOptions);

    res.status(200).json({
      success: true,
      message: "Message sent successfully!",
    });

  } catch (error) {

    console.error(error);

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

module.exports = {
  sendMessage,
  getAllContacts,
  deleteContact,
};