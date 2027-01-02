require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");

const mainRouter = require("./routes");
const errorHandler = require("./middlewares/error-handler");
const NotFoundError = require("./error-classes/NotFoundError");
const { requestLogger, errorLogger } = require("./middlewares/logger");
const { errors } = require("celebrate");

const app = express();

// Request logging middleware
app.use(requestLogger);

// Parse incoming JSON requests
app.use(express.json());

// Backend API homepage
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Radiology PACS Backend API",
    status: "running",
  });
});

// Main API routes
app.use("/", mainRouter);

// Handle unknown routes
app.use((req, res, next) => {
  next(new NotFoundError("Requested resource not found"));
});

// Error logging middleware
app.use(errorLogger);

// Celebrate validation error handling
app.use(errors());

// Centralized error handling
app.use(errorHandler);

// MongoDB connection
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch(console.error);

// Server configuration
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
