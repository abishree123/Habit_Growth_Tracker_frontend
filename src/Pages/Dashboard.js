import { useOutletContext } from "react-router-dom";
import "../Styles/Dashboard.css";

const Dashboard = () => {
  const { data } = useOutletContext();
  const habits = Array.isArray(data) ? data : [];

  return (
    <div className="dashboardContainer">
      <h1>Dashboard</h1>
      <h2>Today's Habits</h2>

      <div className="habitsGrid">
        {habits.length > 0 ? (
          habits.map((item) => (
            <div key={item.habitId} className="habitCard">
              <p><strong>{item.habitName}</strong></p>
              <p>Frequency: {item.frequency}</p>
              <p>Reminder: {item.defaultReminder || "--"}</p>
            </div>
          ))
        ) : (
          <p>No habits available</p>
        )}
      </div>

     
    </div>
  );
};

export default Dashboard;
