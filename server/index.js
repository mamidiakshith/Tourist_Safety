const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const cron = require("node-cron");
// After Mongo connection success
require("./cron"); // start cron jobs

const touristRoutes = require("./APIs/Touristapi");
const policeRoutes = require("./APIs/Policeapi");
const Tourist = require("./Models/Tourist");

const app = express();
app.use(express.json());

// Routes
app.use("/api/tourists", touristRoutes);
app.use("/api/police", policeRoutes);

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("✅ MongoDB Connected");
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch((err) => console.error("❌ DB Error:", err));

/**
 * ⏱ CRON JOB - check inactivity every hour
 */
cron.schedule("0 * * * *", async () => {
  console.log("⏱ Running inactivity check...");

  try {
    const now = new Date();

    const tourists = await Tourist.find({});
    tourists.forEach((tourist) => {
      if (!tourist.lastActive) return;

      const diffHours = (now - tourist.lastActive) / (1000 * 60 * 60);

      if (diffHours >= 3 && diffHours < 8) {
        console.log(
          `⚠️ Tourist ${tourist.username} inactive for ${diffHours.toFixed(
            1
          )} hrs → send notification`
        );
        // TODO: integrate SMS/Email notification
      }

      if (diffHours >= 8) {
        console.log(
          `🚨 ALERT: Tourist ${tourist.username} inactive for ${diffHours.toFixed(
            1
          )} hrs → notify police`
        );
        // TODO: send police alert via dashboard, SMS, or email
      }
    });
  } catch (err) {
    console.error("❌ Error in inactivity check:", err.message);
  }
});
