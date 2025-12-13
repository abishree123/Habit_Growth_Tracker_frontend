import { useState } from "react";
import { useOutletContext, Link } from "react-router-dom";
import "../Styles/ManageHabits.css";

const Managehabits = () => {
  const { data, setData } = useOutletContext();
  const habits = Array.isArray(data) ? data : [];

  const [habitName, setHabitName] = useState("");
  const [frequency, setFrequency] = useState("Daily");
  const [reminder, setReminder] = useState("");
  const [editingId, setEditingId] = useState(null);

  const saveHabit = () => {
    if (!habitName.trim()) return;

    if (editingId) {
      const updated = habits.map((h) =>
        h.habitId === editingId  ?
           { ...h, habitName, frequency, defaultReminder: reminder }
          : h
      );
      setData(updated);
      setEditingId(null);
    } else {
      const newHabit = {
        habitId: "H" + Date.now(),
        habitName,
        frequency,
        defaultReminder: reminder,
      };
      setData([...habits, newHabit]);
    }

    setHabitName("");
    setFrequency("Daily");
    setReminder("");
  };

  const deleteHabit = (id) => {
    setData(habits.filter((h) => h.habitId !== id));
  };

  const editHabit = (item) => {
    setHabitName(item.habitName);
    setFrequency(item.frequency);
    setReminder(item.defaultReminder);
    setEditingId(item.habitId);
  };

  return (
    <div className="manageContainer">
      <h1>Manage Habits</h1>

      <div className="addBox">
        <h2>{editingId ? "Edit Habit" : "Add New Habit"}</h2>

        <label>Habit Name:</label>
        <input
          value={habitName}
          onChange={(e) => setHabitName(e.target.value)}
        />

        <label>Frequency:</label>
        <select value={frequency} onChange={(e) => setFrequency(e.target.value)}>
          <option>Daily</option>
          <option>Weekly</option>
          <option>Hourly</option>
        </select>

        <label>Reminder:</label>
        <input
          type="time"
          value={reminder}
          onChange={(e) => setReminder(e.target.value)}
        />

        <button onClick={saveHabit}>
          {editingId ? "Update Habit" : "Add Habit"}
        </button>
      </div>

      <h2>Your Habits</h2>
      <table className="habitsTable">
        <thead>
          <tr>
            <th>Name</th>
            <th>Frequency</th>
            <th>Reminder</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {habits.length ? (
            habits.map((item) => (
              <tr key={item.habitId}>
                <td>{item.habitName}</td>
                <td>{item.frequency}</td>
                <td>{item.defaultReminder || "--"}</td>
                <td>
                  <span onClick={() => editHabit(item)} className="actionLink">Edit</span>{" "}
                  |{" "}
                  <span onClick={() => deleteHabit(item.habitId)} className="actionLink">Delete</span>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" style={{ textAlign: "center" }}>No habits added.</td>
            </tr>
          )}
        </tbody>
      </table>

      <div className="footerLink">
        <Link to="/dashboard">Go to Dashboard →</Link>
      </div>
    </div>
  );
};

export default Managehabits;
