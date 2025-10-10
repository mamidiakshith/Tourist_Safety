const express = require("express");
const router = express.Router();
const Emergency = require("../models/Emergency");

// Save emergency alert
router.post("/", async (req, res) => {
  try {
    const emergency = new Emergency(req.body);
    await emergency.save();
    res.status(201).json({ message: "Emergency alert saved", emergency });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Fetch all emergencies (for dashboard heatmap/markers)
router.get("/", async (req, res) => {
  try {
    const emergencies = await Emergency.find().sort({ createdAt: -1 });
    res.json(emergencies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;