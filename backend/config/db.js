const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    if (!process.env.MONGODB_URL) {
      console.warn("⚠️ MONGODB_URL is missing in environment variables. Database connection skipped.");
      return;
    }
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("✅ MongoDB Connected Successfully");
  } catch (error) {
    console.error("❌ MongoDB Connection Error:", error.message);
    console.warn("⚠️ Continuing server startup; fallback data will be available if DB unavailable.");
  }
};

module.exports = connectDB;
