// index.js
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const cors = require("cors");
const cookieParser = require("cookie-parser");
const morgan = require("morgan");

// ===== Routes =====
const touristRoutes = require("./APIs/Touristapi");
const policeRoutes = require("./APIs/Policeapi");
const emergencyRoutes = require("./APIs/Emergencyapi");
const itineraryRoutes = require("./APIs/Iternaryapi"); // make sure filename matches exactly

const app = express();

// ===== Middleware =====
// 1. Parse JSON and URL-encoded bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 2. Other middleware
app.use(cookieParser());
app.use(morgan("dev"));
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  })
);

// ===== Basic Routes =====
app.get("/", (req, res) => res.send("API running"));
app.get("/health", (req, res) => res.json({ ok: true }));

// ===== API Route Mounts =====
app.use("/api/itinerary", itineraryRoutes);
app.use("/api/tourists", touristRoutes);
app.use("/api/police", policeRoutes);
app.use("/api/emergency", emergencyRoutes);

// ===== MongoDB Connection + Server Start =====
const startServer = async () => {
  try {
    mongoose.set("strictQuery", false);
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected");

    // Start cron jobs AFTER DB connection
    try {
      const startCronJobs = require("./cron"); // cron should export a function
      if (typeof startCronJobs === "function") {
        startCronJobs();
        console.log("⏱ Cron jobs started");
      } else {
        console.warn("⚠ ./cron did not export a function");
      }
    } catch (err) {
      console.warn("⚠ Could not start cron jobs:", err.message);
    }

    const PORT = process.env.PORT || 5000;
    const server = app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });

    // ===== Graceful shutdown =====
    process.on("SIGINT", async () => {
      console.log("SIGINT received — shutting down");
      server.close();
      await mongoose.disconnect();
      process.exit(0);
    });
  } catch (err) {
    console.error("❌ DB Error:", err);
    process.exit(1);
  }
};

// ===== Start Server =====
startServer();
