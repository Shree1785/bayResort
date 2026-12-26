
import "./Navbar.css";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Navbar = ({ openBooking }) => {

    const [activeSection, setActiveSection] = useState("home");

    const location = useLocation();
    const navigate = useNavigate();

    const isHomePage = location.pathname === "/";
    const isAboutPage = location.pathname === "/about";


    useEffect(() => {

        // On separate pages, don't track home-page sections
        if (!isHomePage) {

            if (isAboutPage) {
                setActiveSection("about");
            } else {
                setActiveSection("");
            }

            return;
        }


        const sections = document.querySelectorAll("section[id]");

        const handleScroll = () => {

            const scrollY = window.scrollY;

            sections.forEach((section) => {

                const sectionTop = section.offsetTop - 120;

                const sectionHeight = section.offsetHeight;

                const sectionId = section.getAttribute("id");

                if (
                    scrollY >= sectionTop &&
                    scrollY < sectionTop + sectionHeight
                ) {
                    setActiveSection(sectionId);
                }

            });

        };

        window.addEventListener("scroll", handleScroll);

        handleScroll();

        return () =>
            window.removeEventListener("scroll", handleScroll);

    }, [isHomePage, isAboutPage]);


    const getLink = (section) => {

        if (isHomePage) {
            return `#${section}`;
        }

        return `/#${section}`;
    };


    const handleBookNow = () => {

        if (openBooking) {
            openBooking();
        } else {
            window.location.href = "/#rooms";
        }

    };


    // ===============================
    // ADMIN LOGIN
    // ===============================

    const handleAdminLogin = () => {

        navigate("/admin/login");

    };


    return (

        <header className="navbar">

            {/* LOGO */}

            <div className="logo">

                <span className="logo-small">
                    AZURE
                </span>

                <h2>
                    Bay Resort
                </h2>

            </div>


            {/* NAVIGATION */}

            <nav>

                <ul>

                    <li>
                        <a
                            href={getLink("home")}
                            className={
                                activeSection === "home"
                                    ? "active"
                                    : ""
                            }
                        >
                            Home
                        </a>
                    </li>


                    <li>
                        <a
                            href={isHomePage ? "#about" : "/about"}
                            className={
                                activeSection === "about"
                                    ? "active"
                                    : ""
                            }
                        >
                            About
                        </a>
                    </li>


                    <li>
                        <a
                            href={getLink("rooms")}
                            className={
                                activeSection === "rooms"
                                    ? "active"
                                    : ""
                            }
                        >
                            Rooms
                        </a>
                    </li>


                    <li>
                        <a
                            href={getLink("dining")}
                            className={
                                activeSection === "dining"
                                    ? "active"
                                    : ""
                            }
                        >
                            Dining
                        </a>
                    </li>


                    <li>
                        <a
                            href={getLink("amenities")}
                            className={
                                activeSection === "amenities"
                                    ? "active"
                                    : ""
                            }
                        >
                            Amenities
                        </a>
                    </li>


                    <li>
                        <a
                            href={getLink("gallery")}
                            className={
                                activeSection === "gallery"
                                    ? "active"
                                    : ""
                            }
                        >
                            Gallery
                        </a>
                    </li>


                    <li>
                        <a
                            href={getLink("contact")}
                            className={
                                activeSection === "contact"
                                    ? "active"
                                    : ""
                            }
                        >
                            Contact
                        </a>
                    </li>

                </ul>

            </nav>


            {/* RIGHT SIDE */}

            <div className="nav-right">

                <span className="phone">
                    📞 +91 98765 43210
                </span>


                <button onClick={handleBookNow}>
                    BOOK NOW
                </button>


                {/* ADMIN LOGIN BUTTON */}

                <button
                    type="button"
                    className="admin-login-btn"
                    onClick={handleAdminLogin}
                >
                    LOGIN AS ADMIN
                </button>

            </div>

        </header>

    );
};


export default Navbar;
