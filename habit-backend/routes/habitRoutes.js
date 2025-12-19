const express = require("express");
const router = express.Router();
const Habit = require("../models/Habit");


router.get("/", async (req, res) => {
  try {
    const habits = await Habit.find();
    res.status(200).json(habits);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});


router.post("/", async (req, res) => {
  try {
    const newHabit = new Habit(req.body);
    const savedHabit = await newHabit.save();
    res.status(201).json(savedHabit);
  } catch (err) {
    res.status(400).json({ msg: err.message });
  }
});


router.put("/:id", async (req, res) => {
  try {
    const updatedHabit = await Habit.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedHabit) return res.status(404).json({ msg: "Habit not found" });
    res.status(200).json(updatedHabit);
  } catch (err) {
    res.status(400).json({ msg: err.message });
  }
});


router.delete("/:id", async (req, res) => {
  try {
    const deletedHabit = await Habit.findByIdAndDelete(req.params.id);
    if (!deletedHabit) return res.status(404).json({ msg: "Habit not found" });
    res.status(200).json({ msg: "Habit deleted successfully" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;
