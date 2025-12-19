import React from "react";
import { NavLink } from "react-router-dom";
import "../Styles/Home.css";

const Home = () => {
  return (
    <div className="home">

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-text">
          <h1>Build Better Habits, Every Day</h1>
          <p>
            Habit Tracker helps you stay consistent, track progress,
            and achieve your personal goals with ease.
          </p>

          <div className="hero-buttons">
            <NavLink to="/register" className="primary-btn">
              Get Started
            </NavLink>
            <NavLink to="/login" className="secondary-btn">
              Login
            </NavLink>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://youarelovedtemplates.com/cdn/shop/products/1_d57f36f1-5331-4c5a-a69f-7bdc2cc0b9c9.jpg?v=1677276061"
            alt="Habit Tracker"
          />
        </div>
      </section>

      <section className="intro">
        <h2>Why Habit Tracker?</h2>
        <p>
          Build positive routines, monitor your streaks, and stay motivated
          through simple and effective habit tracking.
        </p>

        <NavLink to="/about" className="learnMore">
          Learn more about us →
        </NavLink>
      </section>

      <section className="features">
        <h2>Core Features</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <h3>Manage Habits</h3>
            <p>Create, edit, and organize your habits easily.</p>
          </div>

          <div className="feature-card">
            <h3>Track Progress</h3>
            <p>View streaks, consistency score, and insights.</p>
          </div>

          <div className="feature-card">
            <h3>Smart Reminders</h3>
            <p>Get reminders so you never miss a habit.</p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
