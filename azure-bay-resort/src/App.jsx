
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import AboutDetails from "./pages/AboutDetails";
import RoomDetails from "./pages/RoomDetails";
import DiningDetails from "./pages/DiningDetails";
import AmenitiesDetails from "./pages/AmenitiesDetails";
import GalleryDetails from "./pages/GalleryDetails";
import TestimonialsDetails from "./pages/TestimonialsDetails";

import AdminLogin from "./pages/Admin/AdminLogin";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import Bookings from "./pages/Admin/Bookings";
import Contacts from "./pages/Admin/Contacts";
import Rooms from "./pages/Admin/Rooms";

import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";

function App() {
  return (
    <Routes>
      {/* PUBLIC WEBSITE */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<AboutDetails />} />
      <Route path="/room-details/:id" element={<RoomDetails />} />
      <Route path="/dining" element={<DiningDetails />} />
      <Route path="/amenities" element={<AmenitiesDetails />} />
      <Route path="/gallery" element={<GalleryDetails />} />
      <Route
        path="/testimonials"
        element={<TestimonialsDetails />}
      />

      {/* ADMIN LOGIN */}
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* PROTECTED ADMIN PAGES */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/bookings"
        element={
          <ProtectedRoute>
            <Bookings />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/contacts"
        element={
          <ProtectedRoute>
            <Contacts />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/rooms"
        element={
          <ProtectedRoute>
            <Rooms />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App
