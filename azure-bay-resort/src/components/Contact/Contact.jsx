import "./Contact.css";
import { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

import PhoneInput, {
    isValidPhoneNumber
} from "react-phone-number-input/max";

import "react-phone-number-input/style.css";

import {
    FaPhoneAlt,
    FaEnvelope,
    FaMapMarkerAlt,
    FaClock
} from "react-icons/fa";

const Contact = () => {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
    });

    const [isSubmitting, setIsSubmitting] =
        useState(false);

    // ===================================
    // HANDLE FORM INPUTS
    // ===================================

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    };

    // ===================================
    // INTERNATIONAL PHONE NUMBER
    // ===================================

    const handlePhoneChange = (value) => {

        setFormData((previousData) => ({
            ...previousData,
            phone: value || ""
        }));

    };

    // ===================================
    // HANDLE FORM SUBMISSION
    // ===================================

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (isSubmitting) return;

        const cleanedData = {
            name: formData.name.trim(),
            email: formData.email.trim(),
            phone: formData.phone.trim(),
            subject: formData.subject.trim(),
            message: formData.message.trim()
        };

        // ===================================
        // REQUIRED FIELD VALIDATION
        // ===================================

        if (
            !cleanedData.name ||
            !cleanedData.email ||
            !cleanedData.phone ||
            !cleanedData.subject ||
            !cleanedData.message
        ) {

            Swal.fire({
                icon: "warning",
                title: "Missing Information",
                text: "Please complete all fields before sending your message.",
                confirmButtonText: "OK",
                confirmButtonColor: "#d4af37"
            });

            return;
        }

        // ===================================
        // EMAIL VALIDATION
        // ===================================

        if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
                cleanedData.email
            )
        ) {

            Swal.fire({
                icon: "warning",
                title: "Invalid Email",
                text: "Please enter a valid email address.",
                confirmButtonColor: "#d4af37"
            });

            return;
        }

        // ===================================
        // INTERNATIONAL PHONE VALIDATION
        // ===================================

        if (
            !cleanedData.phone ||
            !isValidPhoneNumber(cleanedData.phone)
        ) {

            Swal.fire({
                icon: "warning",
                title: "Invalid Phone Number",
                text: "Please select your country and enter a valid phone number.",
                confirmButtonText: "OK",
                confirmButtonColor: "#d4af37"
            });

            return;
        }

        // ===================================
        // SEND MESSAGE TO BACKEND
        // ===================================

        try {

            setIsSubmitting(true);

            const response = await axios.post(
                "http://localhost:5000/api/contact",
                cleanedData
            );

            // ===================================
            // SUCCESS MESSAGE
            // ===================================

            await Swal.fire({

                icon: "success",

                title: "Message Sent Successfully!",

                text:
                    response.data?.message ||
                    "Thank you for contacting Azure Bay Resort. Our team will get back to you soon.",

                confirmButtonText: "Wonderful!",

                confirmButtonColor: "#d4af37",

                background: "#ffffff",

                color: "#0b1f3a"

            });

            // ===================================
            // RESET FORM
            // ===================================

            setFormData({
                name: "",
                email: "",
                phone: "",
                subject: "",
                message: ""
            });

        } catch (error) {

            console.error(
                "Contact form submission failed:",
                error
            );

            // ===================================
            // ERROR MESSAGE
            // ===================================

            Swal.fire({

                icon: "error",

                title: "Message Not Sent",

                text:
                    error.response?.data?.message ||
                    "We couldn't send your message. Please check your connection and try again.",

                confirmButtonText: "Try Again",

                confirmButtonColor: "#d4af37",

                background: "#ffffff",

                color: "#0b1f3a"

            });

        } finally {

            setIsSubmitting(false);

        }

    };

    return (

        <section
            id="contact"
            className="contact"
            data-aos="fade-up"
            data-aos-duration="1000"
        >

            {/* ===================================
                CONTACT SECTION TITLE
            =================================== */}

            <div
                className="contact-title"
                data-aos="fade-up"
                data-aos-delay="100"
            >

                <span>GET IN TOUCH</span>

                <div className="contact-divider"></div>

                <h2>Plan Your Perfect Escape</h2>

                <p>
                    Whether you're planning a romantic getaway,
                    family vacation, or corporate retreat,
                    our team is ready to assist you.
                </p>

            </div>

            <div className="contact-container">

                {/* ===================================
                    CONTACT INFORMATION
                =================================== */}

                <div
                    className="contact-info"
                    data-aos="fade-right"
                    data-aos-delay="200"
                >

                    <h3>Contact Information</h3>

                    {/* PHONE */}

                    <div
                        className="info-box"
                        data-aos="fade-right"
                        data-aos-delay="300"
                    >

                        <FaPhoneAlt className="icon" />

                        <div>

                            <h4>Phone</h4>

                            <p>

                                <a
                                    href="tel:+919876543210"
                                    style={{
                                        color: "inherit",
                                        textDecoration: "none"
                                    }}
                                >

                                    +91 98765 43210

                                </a>

                            </p>

                        </div>

                    </div>

                    {/* EMAIL */}

                    <div
                        className="info-box"
                        data-aos="fade-right"
                        data-aos-delay="400"
                    >

                        <FaEnvelope className="icon" />

                        <div>

                            <h4>Email</h4>

                            <p>

                                <a
                                    href="mailto:info@azurebayresort.com"
                                    style={{
                                        color: "inherit",
                                        textDecoration: "none"
                                    }}
                                >

                                    info@azurebayresort.com

                                </a>

                            </p>

                        </div>

                    </div>

                    {/* ADDRESS */}

                    <div
                        className="info-box"
                        data-aos="fade-right"
                        data-aos-delay="500"
                    >

                        <FaMapMarkerAlt className="icon" />

                        <div>

                            <h4>Address</h4>

                            <p>

                                Azure Bay Beach Road

                                <br />

                                Goa, India

                            </p>

                        </div>

                    </div>

                    {/* RECEPTION */}

                    <div
                        className="info-box"
                        data-aos="fade-right"
                        data-aos-delay="600"
                    >

                        <FaClock className="icon" />

                        <div>

                            <h4>Reception</h4>

                            <p>Open 24 Hours</p>

                        </div>

                    </div>

                </div>

                {/* ===================================
                    CONTACT FORM
                =================================== */}

                <form
                    className="contact-form"
                    onSubmit={handleSubmit}
                    data-aos="fade-left"
                    data-aos-delay="300"
                >

                    {/* FULL NAME */}

                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Full Name"
                        autoComplete="name"
                        maxLength={100}
                        required
                    />

                    {/* EMAIL ADDRESS */}

                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email Address"
                        autoComplete="email"
                        maxLength={150}
                        required
                    />

                    {/* INTERNATIONAL PHONE NUMBER */}

                    <PhoneInput
                        className="contact-international-phone"
                        defaultCountry="IN"
                        international
                        countryCallingCodeEditable={false}
                        name="phone"
                        value={formData.phone || undefined}
                        onChange={handlePhoneChange}
                        placeholder="Phone Number"
                        aria-label="Phone Number"
                        autoComplete="tel"
                        disabled={isSubmitting}
                        required
                    />

                    {/* SUBJECT */}

                    <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Subject"
                        maxLength={150}
                        required
                    />

                    {/* MESSAGE */}

                    <textarea
                        rows="6"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Write your message..."
                        maxLength={2000}
                        required
                    ></textarea>

                    {/* SEND MESSAGE BUTTON */}

                    <button
                        type="submit"
                        disabled={isSubmitting}
                    >

                        {isSubmitting
                            ? "Sending..."
                            : "Send Message"}

                    </button>

                </form>

            </div>

        </section>

    );

};

export default Contact;