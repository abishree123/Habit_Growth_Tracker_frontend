import { NavLink, Outlet } from "react-router-dom";
import "./App.css";
import { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchHabitsData = async () => {
      try {
        const response = await fetch("http://localhost:3000/Habits.json");
        const da = await response.json();
        setData(da);
      } catch (err) {
        console.log(err);
      }
    };
    fetchHabitsData();
  }, []);

  return (
    <div className="App">
      <header className="header">
        <NavLink to="/login">
          <img
            src="https://tse1.mm.bing.net/th/id/OIP.9nrlMea8qLtTXTVnxdo5ZgHaHa?pid=Api&P=0&h=180"
            alt="logo"
            style={{ cursor: "pointer" }}
          />
        </NavLink>

        <div className="links">
          <NavLink to="/Home">Home</NavLink>
          <NavLink to="/login">Login</NavLink>
          <NavLink to="/register">Register</NavLink>
          <NavLink to="/managehabits">Manage Habits</NavLink>
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/progress">Progress</NavLink>
          <NavLink to="/reminder">Reminder</NavLink>
        </div>
      </header>

      {/* Pass both data and setData to all child routes */}
      <Outlet context={{ data, setData }} />
    </div>
  );
}

export default App;
