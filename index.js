// Import the express module
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Initialize the Express application
const app = express();
const PORT = process.env.PORT || 5000;
const MONGO = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/KEC_Exp";

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number },
  email: { type: String },
});

const Student = mongoose.model("Student", studentSchema);

app.use(cors());
app.use(express.json());

app.post("/students", async (req, res) => {
  try {
    const newStudent = new Student(req.body);
    await newStudent.save();
    res.status(201).json(newStudent);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get("/students", async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update Student
app.put("/students/:id", async (req, res) => {
  const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!student) {
    return res.status(404).json({ error: "Not found" });
  }
  res.json(student);
});

// Delete Student
app.delete("/students/:id", async (req, res) => {
  const student = await Student.findByIdAndDelete(req.params.id);

  if (!student) {
    return res.status(404).json({ error: "Not found" });
  }

  res.json({ message: "Deleted" });
});

// Start the server and listen for connections
async function start() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGO);
    console.log("MongoDB connected!");

    // Start the server
    app.listen(PORT, () => {
      console.log("Server running on port " + PORT);
    });

  } catch (error) {
    console.log("Something went wrong!");
    console.log(error);
  }
}
// Run the function
start();
