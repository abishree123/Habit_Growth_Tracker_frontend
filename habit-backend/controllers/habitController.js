const Habit = require("../models/Habit");


exports.getHabits = async (req, res) => {
  try {
    const habits = await Habit.find();
    res.status(200).json(habits);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};


exports.createHabit = async (req, res) => {
  try {
    const { name, frequency } = req.body;
    if (!name || !frequency) {
      return res.status(400).json({ msg: "All fields are required" });
    }
    const newHabit = new Habit({ name, frequency });
    const savedHabit = await newHabit.save();
    res.status(201).json(savedHabit);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};


exports.updateHabit = async (req, res) => {
  try {
    const { name, frequency } = req.body;

    const habit = await Habit.findByIdAndUpdate(
      req.params.id,
      { name, frequency },
      { new: true, runValidators: true }
    );

    if (!habit) return res.status(404).json({ msg: "Habit not found" });

    res.status(200).json(habit);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};


exports.deleteHabit = async (req, res) => {
  try {
    const habit = await Habit.findByIdAndDelete(req.params.id);
    if (!habit) return res.status(404).json({ msg: "Habit not found" });
    res.status(200).json({ msg: "Habit deleted successfully" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
