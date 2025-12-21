const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");
// Load .env from parent directory
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });

const app = express();

// Middleware
// CORS configuration - allow frontend URL from environment or default to localhost
const corsOptions = {
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
};
app.use(cors(corsOptions));
app.use(express.json());

// Validate required environment variables
const requiredEnvVars = ['MONGO_URI', 'JWT_SECRET'];
const missingEnvVars = requiredEnvVars.filter((varName) => !process.env[varName]);

if (missingEnvVars.length > 0) {
  console.error("Missing required environment variables:", missingEnvVars.join(", "));
  console.error("Please check your .env file");
  process.exit(1);
}

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  });

// Routes
const authRoutes = require("./routes/auth");
const onboardingRoutes = require("./routes/onboarding");
const dashboardRoutes = require("./routes/dashboard");
const feedbackRoutes = require("./routes/feedback");

app.use("/api/auth", authRoutes);
app.use("/api/onboarding", onboardingRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/feedback", feedbackRoutes);

// Health check
app.get("/", (req, res) => {
  res.send("Crypto Advisor API is running");
});

// Error handling middleware
const { errorHandler, notFoundHandler } = require("./utils/errorHandler");
app.use(notFoundHandler);
app.use(errorHandler);

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
