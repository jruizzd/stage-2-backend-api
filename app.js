const express = require("express");
const mongoose = require("mongoose");

const mainRouter = require("./routes");
const errorHandler = require("./middlewares/error-handler");
const { errors } = require("celebrate");

const app = express();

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

// MongoDB connection
mongoose
  .connect("mongodb://127.0.0.1:27017/radiology_db")
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch(console.error);

// Error handling
app.use(errors());
app.use(errorHandler);

// Server configuration
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
