import { useState } from "react";
import { useOutletContext, Link } from "react-router-dom";
import "../Styles/ManageHabits.css";

const ManageHabits = () => {
  const context = useOutletContext();
  let data = context?.data || [];
  const setData = context?.setData;

  if (!Array.isArray(data)) data = [];

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [frequency, setFrequency] = useState("Daily");
  const [reminder, setReminder] = useState("");

  const addHabit = () => {
    if (!name.trim() || !setData) return;

    const newHabit = {
      id: Date.now(),
      name,
      description,
      frequency,
      reminder,
    };

    setData([...data, newHabit]);

    setName("");
    setDescription("");
    setFrequency("Daily");
    setReminder("");
  };

  return (
    <div className="manageContainer">
      <h1>Manage Habits</h1>

      <div className="addBox">
        <h2>Add New Habit:</h2>
        <label>Habit Name:</label>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter habit name" />
        <label>Description:</label>
        <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Enter description" />

        <div className="formRow">
          <label>Frequency:</label>
          <select value={frequency} onChange={(e) => setFrequency(e.target.value)}>
            <option value="Daily">Daily</option>
            <option value="Weekly">Weekly</option>
            <option value="Hourly">Hourly</option>
          </select>
        </div>

        <div className="formRow">
          <label>Reminder:</label>
          <input type="time" value={reminder} onChange={(e) => setReminder(e.target.value)} />
        </div>

        <button onClick={addHabit}>Add Habit</button>
      </div>

      <h2>Your Habits List:</h2>
      <table className="habitsTable">
        <thead>
          <tr>
            <th>Habit Name</th>
            <th>Frequency</th>
            <th>Reminder</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.length > 0 ? (
            data.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.frequency}</td>
                <td>{item.reminder || "--"}</td>
                <td>
                  <span className="actionLink">Edit</span> | <span className="actionLink">Delete</span>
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
        <Link to="/dashboard" className="dashboardLink">
          Go to Dashboard →
        </Link>
      </div>
    </div>
  );
};

export default ManageHabits;
