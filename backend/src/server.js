import express from "express";
import dotenv from "dotenv";
import sequelize from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import noteRoutes from "./routes/noteRoutes.js";
import cors from "cors";

// Load environment variables
dotenv.config();

// Initialize Express
const app = express();

// Middleware
app.use(cors());           // Enable CORS
app.use(express.json());   // Parse JSON bodies

// Routes
app.use("/api/users", userRoutes);
app.use("/api/notes", noteRoutes);

// Server Port
const PORT = process.env.PORT || 5000;

// Connect DB
(async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync(); // create table if not exists
    console.log("✅ Database connected successfully!");
  } catch (error) {
    console.error("❌ Database connection failed:", error);
  }
})();

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
