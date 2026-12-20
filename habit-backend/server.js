const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());


mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected (Compass)"))
  .catch(err => console.error("❌ Mongo error:", err.message));

const habitSchema = new mongoose.Schema({
  habitName: String,
  frequency: String,
  defaultReminder: String,
  done: { type: Boolean, default: false },
  streak: { type: Number, default: 0 }
});

const Habit = mongoose.model("Habit", habitSchema);


app.get("/api/habits", async (req, res) => {
  try {
    const habits = await Habit.find();
    res.json(habits);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

app.post("/api/habits", async (req, res) => {
  try {
    const newHabit = new Habit(req.body);
    await newHabit.save();
    res.status(201).json(newHabit);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});


app.put("/api/habits/:id", async (req, res) => {
  try {
    const updated = await Habit.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});


app.delete("/api/habits/:id", async (req, res) => {
  try {
    await Habit.findByIdAndDelete(req.params.id);
    res.json({ msg: "Habit deleted" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});
if (require.main === module) {
  const PORT = process.env.PORT || 9000;
  app.listen(PORT, () => console.log("Server running on port " + PORT));
}
app.get("/", (req, res) => res.send("Habit Tracker API is running"));

module.exports = app;