import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ItineraryPage from "./pages/ItineraryPage";
import MapPage from "./pages/MapPage";
import Profile from "./pages/ProfilePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import Dashboard from "./pages/Dashboard";
import PoliceLoginPage from "./pages/PoliceLogin";
import PoliceDashboard from "./pages/PoliceDashboard";
import Layout from "./layouts/Layout"; // 🔹 new layout wrapper

export default function App() {
  return (
    <Routes>
      {/* Public routes (no header) */}
      <Route path="/" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/policelogin" element={<PoliceLoginPage />} />

      {/* Protected Police route (you can also wrap this in its own layout later) */}
      <Route path="/policedashboard" element={<PoliceDashboard />} />

      {/* Routes with common header */}
      <Route element={<Layout />}>
        <Route path="/home" element={<Home />} />
        <Route path="/itinerary" element={<ItineraryPage />} />
        <Route path="/map" element={<MapPage />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Route>
    </Routes>
  );
}