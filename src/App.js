import { NavLink, Outlet } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import "./App.css";

function App() {
  const [data, setData] = useState([]);
  const firstLoad = useRef(true); //  IMPORTANT

  // 🔹 Load from localStorage (ONLY ONCE)
  useEffect(() => {
    const storedHabits = localStorage.getItem("habits");
    if (storedHabits) {
      setData(JSON.parse(storedHabits));
    }
  }, []);

  // 🔹 Save to localStorage (AFTER FIRST LOAD)
  useEffect(() => {
    if (firstLoad.current) {
      firstLoad.current = false;
      return;
    }
    localStorage.setItem("habits", JSON.stringify(data));
  }, [data]);

  return (
    <div className="App">
      <header className="header">
        <NavLink to="/login">
          <img
            src="https://tse1.mm.bing.net/th/id/OIP.9nrlMea8qLtTXTVnxdo5ZgHaHa?pid=Api&P=0&h=180"
            alt="logo"
          />
        </NavLink>

        <div className="links">
          <NavLink to="/home">Home</NavLink>
          <NavLink to="/login">Login</NavLink>
          <NavLink to="/register">Register</NavLink>
          <NavLink to="/managehabits">Manage Habits</NavLink>
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/progress">Progress</NavLink>
          <NavLink to="/reminder">Reminder</NavLink>
          <NavLink to="/about">About Us</NavLink>
          <NavLink to="/contact">Contact Us</NavLink>
        </div>
      </header>

      <Outlet context={{ data, setData }} />
    </div>
  );
}

export default App;
