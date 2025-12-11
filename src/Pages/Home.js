// src/Pages/Home.jsx
import React from "react";
import { NavLink } from "react-router-dom";
import "../Styles/Home.css";

const Home = () => {
  return (
    <div className="home-container">
      <h1>Welcome to Habit Tracker</h1>
      <p>Track your habits, stay consistent, and achieve your goals!</p>

      <div className="home-buttons">
        <NavLink to="/login" className="btn">
          Login
        </NavLink>
        <NavLink to="/register" className="btn">
          Register
        </NavLink>
      </div>

      <img
        src="https://youarelovedtemplates.com/cdn/shop/products/1_d57f36f1-5331-4c5a-a69f-7bdc2cc0b9c9.jpg?v=1677276061"
        alt="Home"
        className="home-image"
      />
    </div>
  );
};

export default Home;
