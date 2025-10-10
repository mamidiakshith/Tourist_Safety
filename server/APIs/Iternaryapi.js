// APIs/Iternaryapi.js
const express = require("express");
const router = express.Router();
const Tourist = require("../Models/Tourist"); // Use existing schema
const jwt = require("jsonwebtoken");

// ===== JWT Middleware =====
const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

// ===== GET itinerary (from Tourist schema) =====
router.get("/", authenticate, async (req, res) => {
  try {
    const tourist = await Tourist.findById(req.userId);
    if (!tourist) return res.status(404).json({ message: "Tourist not found" });
    res.json(tourist.itinerary);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ===== POST add itinerary entry =====
router.post("/add-itinerary", authenticate, async (req, res) => {
  try {
    const { date, place, notes } = req.body;
    if (!date || !place) return res.status(400).json({ message: "Date and place required" });

    const tourist = await Tourist.findById(req.userId);
    if (!tourist) return res.status(404).json({ message: "Tourist not found" });

    tourist.itinerary.push({ date, place, notes: notes || "" });
    await tourist.save();
    res.status(201).json(tourist.itinerary);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ===== PUT edit itinerary entry by index =====
router.put("/edit/:index", authenticate, async (req, res) => {
  try {
    const { index } = req.params;
    const { date, place, notes } = req.body;

    const tourist = await Tourist.findById(req.userId);
    if (!tourist) return res.status(404).json({ message: "Tourist not found" });

    const idx = parseInt(index, 10);
    if (idx < 0 || idx >= tourist.itinerary.length) return res.status(400).json({ message: "Invalid index" });

    if (date) tourist.itinerary[idx].date = date;
    if (place) tourist.itinerary[idx].place = place;
    if (notes) tourist.itinerary[idx].notes = notes;

    await tourist.save();
    res.json(tourist.itinerary);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ===== DELETE itinerary entry by index =====
router.delete("/delete/:index", authenticate, async (req, res) => {
  try {
    const { index } = req.params;
    const tourist = await Tourist.findById(req.userId);
    if (!tourist) return res.status(404).json({ message: "Tourist not found" });

    const idx = parseInt(index, 10);
    if (idx < 0 || idx >= tourist.itinerary.length) return res.status(400).json({ message: "Invalid index" });

    tourist.itinerary.splice(idx, 1);
    await tourist.save();
    res.json(tourist.itinerary);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
