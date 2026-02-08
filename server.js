const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Debug ENV (optional – remove later)
console.log("Mongo URI exists:", !!process.env.MONGO_URI);

// MongoDB Atlas Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Atlas Connected ✅");
  })
  .catch((error) => {
    console.error("MongoDB Connection Error ❌:", error.message);
  });

// Schema
const nameSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

const Name = mongoose.model("Name", nameSchema);

// Health check
app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

// Add Name API
app.post("/add-name", async (req, res) => {
  try {
    const { name } = req.body;

    if (!name || name.trim() === "") {
      return res.status(400).json({ message: "Name is required ❌" });
    }

    const newName = new Name({ name });
    await newName.save();

    res.status(201).json({
      message: "Name saved successfully ✅",
      data: newName,
    });
  } catch (error) {
    console.error("Add-name error ❌:", error.message);
    res.status(500).json({ message: "Internal Server Error ❌" });
  }
});

// Server start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} 🚀`);
});
