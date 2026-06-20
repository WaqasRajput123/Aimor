import dotenv from "dotenv";
import app from "./src/app.js";
import connectDB from "./src/config/db.js";
import express from "express";

// Load environment variables
dotenv.config();

const PORT = process.env.PORT || 5000;
// Connect to MongoDB then start server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`✅ AIMOR Backend running on http://localhost:${PORT}`);
    console.log(`🌍 Environment: ${process.env.NODE_ENV || "development"}`);
  });
});

// Handle unhandled promise rejections
process.on("unhandledRejection", (err) => {
  console.error(`❌ Unhandled Rejection: ${err.message}`);
  process.exit(1);
});
