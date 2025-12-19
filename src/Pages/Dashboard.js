import { useOutletContext, useNavigate } from "react-router-dom";
import "../Styles/Dashboard.css";

const Dashboard = () => {
  const { data, setData } = useOutletContext();
  const navigate = useNavigate();

  const habits = Array.isArray(data) ? data : [];

  const completed = habits.filter(h => h.done).length;
  const pending = habits.filter(h => !h.done).length;
  const currentStreak = habits.length ? Math.max(...habits.map(h => h.streak || 0)) : 0;

  const alertHabit = habits.find(h => !h.done && h.streak >= 3);

  const markDone = (id) => {
    const updatedHabits = habits.map(h =>
      h.habitId === id
        ? { ...h, done: true, streak: (h.streak || 0) + 1 }
        : h
    );
    setData(updatedHabits);
  };

  return (
    <div className="dashboardContainer">
      <h1>Dashboard</h1>

      <h2>Today's Habits</h2>
      <div className="habitsGrid">
        {habits.length ? (
          habits.map(h => (
            <div key={h.habitId} className="habitCard">
              <h3>{h.habitName}</h3>
              <p>Frequency: {h.frequency}</p>
              <p>Reminder: {h.defaultReminder || "--"}</p>

              {h.done ? (
                <span className="doneText">✔ Done</span>
              ) : (
                <button onClick={() => markDone(h.habitId)}>Mark Done</button>
              )}
            </div>
          ))
        ) : (
          <p>No habits available</p>
        )}
      </div>

      {alertHabit && (
        <div className="alertBox">
          Your streak will end today — Complete <strong>{alertHabit.habitName}</strong>!
        </div>
      )}

      <h2>Today's Summary</h2>
      <div className="summaryBox">
        <p>Completed: {completed}</p>
        <p>Pending: {pending}</p>
        <p>Current Streak: {currentStreak} Days</p>
      </div>

      <button className="nextBtn" onClick={() => navigate("/progress")}>
        Next → Progress Page
      </button>
    </div>
  );
};

export default Dashboard;
