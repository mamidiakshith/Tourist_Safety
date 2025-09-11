const jwt = require("jsonwebtoken");
const Tourist = require("../Models/Tourist");

const authTourist = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ message: "No token provided" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const tourist = await Tourist.findById(decoded.id).select("-password");
    if (!tourist) return res.status(401).json({ message: "Unauthorized" });

    req.tourist = tourist; // attach tourist object to request
    next();
  } catch (err) {
    res.status(401).json({ message: "Token invalid or expired", error: err.message });
  }
};

module.exports = authTourist;
