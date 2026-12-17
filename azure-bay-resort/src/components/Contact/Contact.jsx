
import "./Contact.css";
import { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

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

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    };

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

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanedData.email)) {
            Swal.fire({
                icon: "warning",
                title: "Invalid Email",
                text: "Please enter a valid email address.",
                confirmButtonColor: "#d4af37"
            });
            return;
        }

        // Improved phone number validation
        const phoneDigits = cleanedData.phone.replace(/\D/g, "");

        const validPhoneFormat =
            /^\+?[0-9()\-\s]+$/.test(cleanedData.phone);

        if (
            !validPhoneFormat ||
            phoneDigits.length < 10 ||
            phoneDigits.length > 15
        ) {
            Swal.fire({
                icon: "warning",
                title: "Invalid Phone Number",
                text: "Please enter a valid phone number containing 10 to 15 digits.",
                confirmButtonText: "OK",
                confirmButtonColor: "#d4af37"
            });
            return;
        }

        try {
            setIsSubmitting(true);

            const response = await axios.post(
                "http://localhost:5000/api/contact",
                cleanedData
            );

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

            setFormData({
                name: "",
                email: "",
                phone: "",
                subject: "",
                message: ""
            });

        } catch (error) {
            console.error("Contact form submission failed:", error);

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
                <div
                    className="contact-info"
                    data-aos="fade-right"
                    data-aos-delay="200"
                >
                    <h3>Contact Information</h3>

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

                <form
                    className="contact-form"
                    onSubmit={handleSubmit}
                    data-aos="fade-left"
                    data-aos-delay="300"
                >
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

                    <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Phone Number"
                        autoComplete="tel"
                        maxLength={25}
                        required
                    />

                    <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Subject"
                        maxLength={150}
                        required
                    />

                    <textarea
                        rows="6"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Write your message..."
                        maxLength={2000}
                        required
                    ></textarea>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Sending..." : "Send Message"}
                    </button>
                </form>
            </div>
        </section>
    );
};

export default Contact;
