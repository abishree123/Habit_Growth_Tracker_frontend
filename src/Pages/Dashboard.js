import { useOutletContext } from "react-router-dom";
import "../Styles/Dashboard.css";
import HabitsCard from "../Components/HabitsCard";

const Dashboard = () => {
  let { data } = useOutletContext();

  console.log("DATA RECEIVED →", data);


  if (!Array.isArray(data)) {
    data = [];
  }

  return (
    <div className="dashboardContainer">
      <h1>Dashboard</h1>
      <h2>Today's Habits</h2>

      <div className="habitsGrid">
        {data.length > 0 ? (
          data.map((item) => (
            <HabitsCard key={item.id || item._id} item={item} />
          ))
        ) : (
          <p>No habits available</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
