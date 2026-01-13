import "./App.css";
import { Link, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Register from "./components/Register";
import Tours from "./components/Tours";
import SearchTours from "./components/SearchTours";
import Booking from "./components/Booking";
import BookingStatus from "./components/BookingStatus";
import BookingHistory from "./components/BookingHistory";
import CancelBooking from "./components/CancelBooking";
import Payment from "./components/Payment";
import Notifications from "./components/Notifications";
import Destinations from "./components/Destinations";
import Feedback from "./components/Feedback";
import AdminLogin from "./components/AdminLogin";
import AdminDashboard from "./components/AdminDashboard";
import InventoryManagement from "./components/InventoryManagement";

import logo from "./assets/logo.png";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* HOME */}
        <Route
          path="/"
          element={
            <div className="hero">
              <div>

                {/* IMAGE ON TOP */}
                <img
                  src={logo}
                  alt="Big Leo’s Travels Logo"
                  style={{
                    width: "350px",
                    marginBottom: "20px"
                  }}
                />

                <h1>Leo’s Travels & Tourisms</h1>
                <p>Your trusted partner for unforgettable journeys</p>

                <div style={{ display: "flex", gap: "px", justifyContent: "center" }}>
                  <Link to="/login">
                    <button>Login</button>
                  </Link>
                  <Link to="/register">
                    <button>Sign Up</button>
                  </Link>
                </div>
              </div>
            </div>
          }
        />

        {/* USER */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/search" element={<SearchTours />} />
        <Route path="/tours" element={<Tours />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/status" element={<BookingStatus />} />
        <Route path="/history" element={<BookingHistory />} />
        <Route path="/cancel" element={<CancelBooking />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/feedback" element={<Feedback />} />

        {/* ADMIN */}
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/inventory" element={<InventoryManagement />} />
      </Routes>
    </>
  );
}

export default App;
