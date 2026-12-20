import { useState, useEffect } from "react";
import { useOutletContext, Link } from "react-router-dom";
import "../Styles/ManageHabits.css";

const API = process.env.REACT_APP_API_URL || "http://localhost:9000";

const Managehabits = () => {
  const { data, setData } = useOutletContext();
  const habits = Array.isArray(data) ? data : [];

  const [habitName, setHabitName] = useState("");
  const [frequency, setFrequency] = useState("Daily");
  const [reminder, setReminder] = useState("");
  const [editingId, setEditingId] = useState(null);

  // 🔹 Fetch from backend once on mount
  useEffect(() => {
    fetch(`${API}/api/habits`)
      .then(res => res.json())
      .then(json => setData(json))
      .catch(err => console.log(err));
  }, [setData]);

  // 🔹 Add or Update habit
  const saveHabit = async () => {
    if (!habitName.trim()) return;

    if (editingId !== null) {
      await fetch(`${API}/api/habits/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ habitName, frequency, defaultReminder: reminder })
      });

      const updated = habits.map(h =>
        h._id === editingId ? { ...h, habitName, frequency, defaultReminder: reminder } : h
      );
      setData(updated);
      setEditingId(null);
    } else {
      const res = await fetch(`${API}/api/habits`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ habitName, frequency, defaultReminder: reminder, done: false, streak: 0 })
      });
      const newHabit = await res.json();
      setData([...habits, newHabit]);
    }

    setHabitName("");
    setFrequency("Daily");
    setReminder("");
  };

  // 🔹 Edit habit
  const editHabit = (item) => {
    setHabitName(item.habitName);
    setFrequency(item.frequency);
    setReminder(item.defaultReminder || "");
    setEditingId(item._id);
  };

  // 🔹 Delete habit
  const deleteHabit = async (id) => {
    await fetch(`${API}/api/habits/${id}`, { method: "DELETE" });
    setData(habits.filter(h => h._id !== id));
  };

  return (
    <div className="manageContainer">
      <h1>Manage Habits</h1>

      <div className="addBox">
        <h2>{editingId !== null ? "Edit Habit" : "Add New Habit"}</h2>

        <label>Habit Name:</label>
        <input value={habitName} onChange={e => setHabitName(e.target.value)} />

        <label>Frequency:</label>
        <select value={frequency} onChange={e => setFrequency(e.target.value)}>
          <option>Daily</option>
          <option>Weekly</option>
          <option>Hourly</option>
        </select>

        <label>Reminder:</label>
        <input type="time" value={reminder} onChange={e => setReminder(e.target.value)} />

        <button onClick={saveHabit}>{editingId !== null ? "Update Habit" : "Add Habit"}</button>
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
            habits.map(item => (
              <tr key={item._id}>
                <td>{item.habitName}</td>
                <td>{item.frequency}</td>
                <td>{item.defaultReminder || "--"}</td>
                <td>
                  <span className="actionLink" onClick={() => editHabit(item)}>Edit</span> |{" "}
                  <span className="actionLink" onClick={() => deleteHabit(item._id)}>Delete</span>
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