const express = require("express");
const mongoose = require("mongoose");

const app = express();

// Middleware
app.use(express.json());

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// User Schema
const userSchema = new mongoose.Schema({
  name: String,
  age: Number,
  email: String,
});

// User Model
const User = mongoose.model("User", userSchema);

// Home Route
app.get("/", (req, res) => {
  res.send("Hello, World!");
});


// ----------------------
// POST Request
// Insert data into MongoDB
// ----------------------

app.post("/users", async (req, res) => {
  try {
    const user = new User(req.body);

    const savedUser = await user.save();

    res.status(201).json({
      success: true,
      data: savedUser,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});


// ----------------------
// GET Request
// Fetch all users
// ----------------------

app.get("/users", async (req, res) => {
  try {
    const users = await User.find();

    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});


// Start Server
const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});