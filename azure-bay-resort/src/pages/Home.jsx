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

  const [isBookingOpen, setIsBookingOpen] =
    useState(false);

  const [selectedRoom, setSelectedRoom] =
    useState("");

  const [bookingDetails, setBookingDetails] =
    useState(null);


  /* =========================================
       OPEN NORMAL BOOKING MODAL
  ========================================= */

  const handleOpenBooking = (roomName = "") => {

    setSelectedRoom(roomName);

    setBookingDetails(null);

    setIsBookingOpen(true);

  };


  /* =========================================
       OPEN BOOKING FROM AVAILABILITY RESULTS
  ========================================= */

  const handleAvailableRoomBooking = (
    room,
    searchDetails
  ) => {

    if (!room || !searchDetails) return;

    setSelectedRoom(room.roomName);

    setBookingDetails({

      roomId: room._id,

      roomType: room.roomName,

      checkIn: searchDetails.checkIn,

      checkOut: searchDetails.checkOut,

      adults: searchDetails.adults,

      children: searchDetails.children,

      guests: searchDetails.totalGuests,

      rooms: searchDetails.rooms,

      totalNights: room.totalNights,

      pricePerNight: room.pricePerNight,

      totalAmount: room.totalAmount,

      capacity: room.capacity,

      availableRooms: room.availableRooms,

    });

    setIsBookingOpen(true);

  };


  /* =========================================
       CLOSE BOOKING MODAL
  ========================================= */

  const handleCloseBooking = () => {

    setIsBookingOpen(false);

    setSelectedRoom("");

    setBookingDetails(null);

  };


  /* =========================================
       HANDLE HASH SCROLL
  ========================================= */

  useEffect(() => {

    if (window.location.hash !== "#rooms") {
      return;
    }

    const scrollToRooms = () => {

      const roomsSection =
        document.getElementById("rooms");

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

    const timer = setTimeout(scrollToRooms, 100);

    return () => clearTimeout(timer);

  }, []);


  return (

    <>

      <Loader />

      <ScrollProgress />


      <Navbar
        openBooking={() => handleOpenBooking()}
      />


      <Hero />


      <BookingBar
        onBookRoom={handleAvailableRoomBooking}
      />


      <About />


      <Stats />


      <Rooms
        openBooking={handleOpenBooking}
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
        bookingDetails={bookingDetails}
        onClose={handleCloseBooking}
      />

    </>

  );

};

export default Home;