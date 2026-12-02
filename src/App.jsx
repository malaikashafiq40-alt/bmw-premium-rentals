import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import AdminLogin from "./components/AdminLogin";
import AdminDashboard from "./components/AdminDashboard";
import Navbar from "./components/navbar";
import Hero from "./components/hero";
import Collection from "./components/collection";
import Booking from "./components/Booking";
import RentalOptions from "./components/RentalOptions";
import About from "./components/About";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [selectedCar, setSelectedCar] = useState("");
  const [selectedExperience, setSelectedExperience] = useState("Self-Drive");
  const [isAdmin, setIsAdmin] = useState(null);

  useEffect(() => {
    async function checkAdminSession() {
      try {
        const response = await fetch(
          "https://bmwpremiumrentals-jj7o1811.back4.app/api/admin/me",
          {
            credentials: "include",
          },
        );

        setIsAdmin(response.ok);
      } catch (error) {
        setIsAdmin(false);
      }
    }

    checkAdminSession();
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <div
              className={`website ${darkMode ? "dark-theme" : "light-theme"}`}
            >
              <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
              <Hero />
              <Collection setSelectedCar={setSelectedCar} />
              <RentalOptions
                selectedExperience={selectedExperience}
                setSelectedExperience={setSelectedExperience}
              />
              <Booking
                selectedCar={selectedCar}
                selectedExperience={selectedExperience}
              />

              <About />
              <Footer />
            </div>
          }
        />

        <Route
          path="/admin"
          element={
            isAdmin === null ? (
              <p>Checking admin session...</p>
            ) : isAdmin ? (
              <Navigate to="/admin/dashboard" replace />
            ) : (
              <AdminLogin onLogin={() => setIsAdmin(true)} />
            )
          }
        />

        <Route
          path="/admin/dashboard"
          element={
            isAdmin === null ? (
              <p>Checking admin session...</p>
            ) : isAdmin ? (
              <AdminDashboard onLogout={() => setIsAdmin(false)} />
            ) : (
              <Navigate to="/admin" replace />
            )
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
