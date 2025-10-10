// client/src/services/api.js
import axios from "axios";

// ✅ Use environment variable if available, fallback to localhost
const API_URL = import.meta?.env?.VITE_API_BASE_URL || "http://localhost:5000/api";

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  withCredentials: true, // allow cookies/auth headers across origins
});

// ----------------- TOURIST AUTH -----------------

// Register tourist
export async function registerTourist(formData) {
  const res = await api.post("/tourists/register", {
    username: formData.username,
    password: formData.password,
    mobileNo: formData.mobile,
    age: formData.age,
    gender: formData.gender,
    aadharNo: formData.aadhar,
  });
  return res.data;
}

// Login tourist
export async function loginTourist(formData) {
  const res = await api.post("/tourists/login", formData);
  return res.data;
}

// Logout tourist
export async function logoutTourist(token) {
  const res = await api.post(
    "/tourists/logout",
    {},
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  return res.data;
}

// Get tourist profile
export async function getTouristProfile(token) {
  const res = await api.get("/tourists/me", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
}

// ----------------- ITINERARY -----------------

// Get itinerary for a user
export async function getItinerary(userId) {
  const res = await api.get(`/itinerary/${userId}`);
  return res.data;
}

// Add destination
export async function addDestination(userId, destination) {
  const res = await api.post(`/itinerary/${userId}/add`, { destination });
  return res.data;
}

// Edit destination
export async function editDestination(userId, index, newValue) {
  const res = await api.put(`/itinerary/${userId}/edit/${index}`, { newValue });
  return res.data;
}

// Delete destination
export async function deleteDestination(userId, index) {
  const res = await api.delete(`/itinerary/${userId}/delete/${index}`);
  return res.data;
}

// ----------------- EMERGENCY -----------------

export async function reportEmergency(data) {
  const res = await api.post("/emergency/report", data);
  return res.data;
}

// ----------------- POLICE -----------------

export async function getPoliceList() {
  const res = await api.get("/police/list");
  return res.data;
}

export async function alertNearestPolice(emergencyId) {
  const res = await api.post(`/police/alert/${emergencyId}`);
  return res.data;
}

// ----------------- EMERGENCY ALERT -----------------
export async function triggerEmergency(token, emergencyData) {
  try {
    const res = await api.post("/emergency", emergencyData, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
  } catch (err) {
    console.error("Emergency API error:", err.response?.data || err.message);
    throw err;
  }
}


export default api;
