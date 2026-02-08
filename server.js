const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config(); // 👈 IMPORTANT

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Atlas connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Atlas Connected ✅"))
  .catch(err => console.log("Mongo Error ❌", err));

// Schema
const nameSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  }
});

const Name = mongoose.model("Name", nameSchema);

// API
app.post("/add-name", async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Name is required ❌" });
    }

    const newName = new Name({ name });
    await newName.save();

    res.json({ message: "Name saved successfully ✅" });
  } catch (err) {
    res.status(500).json({ message: "Server error ❌" });
  }
});

// Server start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} 🚀`);
});
