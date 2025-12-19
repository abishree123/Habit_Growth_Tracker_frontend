import { useOutletContext, useNavigate } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";
import "../Styles/Progress.css";

const Progress = () => {
  const { data } = useOutletContext(); // shared habits data
  const navigate = useNavigate();
  const habits = Array.isArray(data) ? data : [];

  const totalCompleted = habits.filter(h => h.done).length;
  const highestStreak = habits.length ? Math.max(...habits.map(h => h.streak || 0)) : 0;
  const missedDays = habits.filter(h => !h.done).length;
  const consistency = habits.length ? Math.round((totalCompleted / habits.length) * 100) : 0;

  const mostConsistentHabit = habits.reduce(
    (max, h) => (h.streak > (max?.streak || 0) ? h : max),
    null
  );

  const mostSkippedHabit = habits.reduce(
    (min, h) =>
      !h.done && (!min || (h.streak || 0) < (min.streak || 0)) ? h : min,
    null
  );

  // ===== Chart Data =====
  const chartData = habits.map(h => ({
    name: h.habitName,
    streak: h.streak || 0
  }));

  return (
    <div className="progressContainer">
      <h1>Progress</h1>

      {/* Stats Section */}
      <div className="statsBox">
        <p>Total Habits Completed: {totalCompleted}</p>
        <p>Highest Streak: {highestStreak} Days</p>
        <p>Missed Days: {missedDays}</p>
        <p>Consistency Score: {consistency}%</p>
      </div>

      {/* Chart Section */}
      <h2>Progress Chart</h2>
      <div className="chartBox">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="streak" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Insights */}
      <div className="insightsBox">
        <h2>Insights</h2>
        <p>★ Most consistent habit: <b>{mostConsistentHabit?.habitName || "N/A"}</b></p>
        <p>★ Habit skipped most: <b>{mostSkippedHabit?.habitName || "N/A"}</b></p>
      </div>

      {/* Next Button */}
      <button className="nextBtn" onClick={() => navigate("/reminder")}>
        Next → Reminder Page
      </button>
    </div>
  );
};

export default Progress;
