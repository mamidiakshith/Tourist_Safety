const cron = require("node-cron");
const Tourist = require("./Models/Tourist");
const Police = require("./Models/Police");

// 🕒 Runs every hour (adjust schedule as needed)
cron.schedule("0 * * * *", async () => {
  console.log("⏰ Cron job running... Checking inactivity...");

  try {
    const now = new Date();

    // Get all tourists
    const tourists = await Tourist.find({});

    for (const tourist of tourists) {
      if (!tourist.lastActive) continue;

      const inactiveHours = (now - tourist.lastActive) / (1000 * 60 * 60);

      // Case 1: Tourist inactive > 3 hours → notify tourist
      if (inactiveHours >= 3 && inactiveHours < 8) {
        console.log(`⚠️ Tourist ${tourist.username} inactive for ${inactiveHours.toFixed(1)} hrs. Sending user alert...`);

        // TODO: integrate SMS/Email/Push notification here
      }

      // Case 2: Tourist inactive > 8 hours → notify police
      if (inactiveHours >= 8) {
        console.log(`🚨 Tourist ${tourist.username} inactive for ${inactiveHours.toFixed(1)} hrs. Alerting police...`);

        // Example: log or update a "police alerts" collection
        // Later we can send SMS/email to assigned police station
      }
    }
  } catch (err) {
    console.error("❌ Error in cron job:", err.message);
  }
});
