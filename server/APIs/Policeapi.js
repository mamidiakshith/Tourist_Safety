const express = require("express");
const Police = require("../Models/Police");
const Tourist = require("../Models/Tourist");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const authPolice = require("../Middlewares/authMiddleware");

const Policeapi = express.Router();

/**
 * @route   POST /api/police/register
 * @desc    Register a new police officer
 * @access  Public (later restrict to admin)
 */
Policeapi.post("/register", async (req, res) => {
  try {
    const { policeId, password, role, station, mobileNo, email } = req.body;

    const existingPolice = await Police.findOne({ policeId });
    if (existingPolice) {
      return res.status(400).json({ message: "Police ID already exists" });
    }

    const police = new Police({ policeId, password, role, station, mobileNo, email });
    await police.save();

    const token = jwt.sign(
      { id: police._id, policeId: police.policeId, role: police.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(201).json({
      message: "Police registered successfully",
      police: {
        _id: police._id,
        policeId: police.policeId,
        role: police.role,
        station: police.station,
        mobileNo: police.mobileNo,
        email: police.email,
      },
      token,
    });
  } catch (err) {
    res.status(400).json({ message: "Error registering police", error: err.message });
  }
});

/**
 * @route   POST /api/police/login
 * @desc    Police login
 * @access  Public
 */
Policeapi.post("/login", async (req, res) => {
  try {
    const { policeId, password } = req.body;
    const police = await Police.findOne({ policeId });
    if (!police) return res.status(404).json({ message: "Police not found" });

    const isMatch = await bcrypt.compare(password, police.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { id: police._id, policeId: police.policeId, role: police.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ message: "Login successful", token });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

/**
 * @route   GET /api/police/dashboard
 * @desc    Police dashboard with alerts
 * @access  Private
 */
Policeapi.get("/dashboard", authPolice, async (req, res) => {
  try {
    // ✅ Only select fields that exist in Tourist model
    const tourists = await Tourist.find(
      {},
      "_id username mobileNo age gender location isOnline lastLogin lastLogout lastActive"
    );

    const now = new Date();

    // Tourists offline for more than 6 hours
    const alerts = tourists
      .filter(
        (t) => t.isOnline === false && t.lastLogout && now - t.lastLogout > 6 * 60 * 60 * 1000
      )
      .map((t) => ({
        id: t._id,
        username: t.username,
        mobileNo: t.mobileNo,
        lastLogout: t.lastLogout,
      }));

    res.json({
      message: `Welcome Officer ${req.police.policeId}`,
      police: req.police,
      totalTourists: tourists.length,
      tourists,
      alerts: alerts.length ? alerts : "No offline alerts",
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

/**
 * @route   GET /api/police/tourists
 * @desc    Get all tourists
 * @access  Private
 */
Policeapi.get("/tourists", authPolice, async (req, res) => {
  try {
    const tourists = await Tourist.find(
      {},
      "_id username mobileNo age gender location isOnline lastLogin lastLogout"
    );
    res.json({ total: tourists.length, tourists });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

/**
 * @route   DELETE /api/police/tourists/:id
 * @desc    Delete a tourist
 * @access  Private
 */
Policeapi.delete("/tourists/:id", authPolice, async (req, res) => {
  try {
    const tourist = await Tourist.findById(req.params.id);
    if (!tourist) return res.status(404).json({ message: "Tourist not found" });

    await Tourist.findByIdAndDelete(req.params.id);
    res.json({ message: "Tourist deleted successfully", deletedTouristId: req.params.id });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

module.exports = Policeapi;
