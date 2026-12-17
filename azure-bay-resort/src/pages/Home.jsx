import { useState, useEffect } from "react";

import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import BookingBar from "../components/BookingBar/BookingBar";
import About from "../components/About/About";
import Rooms from "../components/Rooms/Rooms";
import FineDining from "../components/FineDining/FineDining";
import Amenities from "../components/Amenities/Amenities";
import Gallery from "../components/Gallery/Gallery";
import Testimonials from "../components/Testimonials/Testimonials";
import Contact from "../components/Contact/Contact";
import Footer from "../components/Footer/Footer";
import BackToTop from "../components/BackToTop/BackToTop";
import ScrollProgress from "../components/ScrollProgress/ScrollProgress";
import Loader from "../components/Loader/Loader";
import Stats from "../components/Stats/Stats";
import BookingModal from "../components/BookingModal/BookingModal";


const Home = () => {

  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState("");


  /* =========================================
     HANDLE HASH SCROLL
  ========================================= */

  useEffect(() => {

    if (window.location.hash === "#rooms") {

      const scrollToRooms = () => {

        const roomsSection = document.getElementById("rooms");

        if (roomsSection) {

          const navbarOffset = 90;

          const sectionPosition =
            roomsSection.getBoundingClientRect().top +
            window.scrollY -
            navbarOffset;

          window.scrollTo({
            top: sectionPosition,
            behavior: "smooth",
          });

        }

      };


      // Wait until the Home page sections are rendered
      setTimeout(scrollToRooms, 100);

    }

  }, []);


  return (
    <>

      <Loader />

      <ScrollProgress />


      <Navbar
        openBooking={() => {
          setSelectedRoom("");
          setIsBookingOpen(true);
        }}
      />


      <Hero />


      <BookingBar />


      <About />


      <Stats />


      <Rooms
        openBooking={(roomName) => {
          setSelectedRoom(roomName);
          setIsBookingOpen(true);
        }}
      />


      <FineDining />


      <Amenities />


      <Gallery />


      <Testimonials />


      <Contact />


      <Footer />


      <BackToTop />


      <BookingModal
        isOpen={isBookingOpen}
        roomType={selectedRoom}
        onClose={() => {
          setIsBookingOpen(false);
          setSelectedRoom("");
        }}
      />

    </>
  );
};


export default Home;