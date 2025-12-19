import { useState } from "react";
import { useOutletContext, useNavigate } from "react-router-dom";
import "../Styles/Reminder.css";

const Reminder = () => {
  const { data } = useOutletContext(); // habits from parent
  const navigate = useNavigate();

  const habits = Array.isArray(data) ? data : [];

  const [reminders, setReminders] = useState([
    { id: 1, habit: "Exercise", time: "07:00 PM", note: "Stay fit" },
    { id: 2, habit: "Drink Water", time: "01:00 PM", note: "" },
    { id: 3, habit: "Reading", time: "09:00 PM", note: "" },
  ]);

  const [form, setForm] = useState({
    habit: "",
    time: "",
    note: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addReminder = () => {
    if (!form.habit || !form.time) return;

    setReminders([
      ...reminders,
      {
        id: Date.now(),
        habit: form.habit,
        time: form.time,
        note: form.note,
      },
    ]);

    setForm({ habit: "", time: "", note: "" });
  };

  const deleteReminder = (id) => {
    setReminders(reminders.filter((r) => r.id !== id));
  };

  return (
    <div className="reminderContainer">
      <h1>Reminder</h1>

      {/* ADD REMINDER */}
      <h2>Add Reminder</h2>
      <div className="formBox">
        <select name="habit" value={form.habit} onChange={handleChange}>
          <option value="">Select Habit</option>
          {habits.map((h) => (
            <option key={h.id} value={h.habitName}>
              {h.habitName}
            </option>
          ))}
        </select>

        <input
          type="time"
          name="time"
          value={form.time}
          onChange={handleChange}
        />

        <input
          type="text"
          name="note"
          placeholder="Note (optional)"
          value={form.note}
          onChange={handleChange}
        />

        <button onClick={addReminder}>Save</button>
      </div>

      {/* REMINDER LIST */}
      <h2>Your Reminders</h2>
      <div className="reminderList">
        {reminders.map((r) => (
          <div className="reminderCard" key={r.id}>
            <div>
              <h3>{r.habit}</h3>
              <p>⏰ {r.time}</p>
              {r.note && <p>📝 {r.note}</p>}
            </div>

            <button onClick={() => deleteReminder(r.id)}>Delete</button>
          </div>
        ))}
      </div>

      {/* BOTTOM BUTTONS */}
      <div className="bottomBtns">
        <button onClick={() => navigate("/dashboard")}>
          Go to Dashboard
        </button>

        <button
          className="logoutBtn"
          onClick={() => navigate("/login")}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Reminder;
