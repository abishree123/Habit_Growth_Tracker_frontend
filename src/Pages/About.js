import { NavLink } from "react-router-dom";
import "../Styles/About.css";

const AboutUs = () => {
  return (
    <div className="aboutContainer">
      <h1>About Us</h1>

      <div className="aboutCard">
        <h2>Habit Tracker</h2>

        <p>
          Habit Tracker is a simple yet powerful application designed to help
          individuals build positive habits and maintain consistency in their
          daily routines.
        </p>

        <p>
          Our goal is to make self-improvement easy, structured, and motivating
          by turning small daily actions into long-term success.
        </p>

        <h3>What We Offer</h3>
        <ul>
          <li>✔ Create, edit, and manage daily habits</li>
          <li>✔ Track streaks and consistency</li>
          <li>✔ Analyze progress with insights</li>
          <li>✔ Set reminders to stay on track</li>
        </ul>

        <p className="footerText">
          This project is built using <b>React (Frontend)</b> and follows
          real-world application design principles.
        </p>

        {/* CTA BUTTONS */}
        <div className="aboutButtons">
          <NavLink to="/login" className="primaryBtn">
            Go to Login
          </NavLink>
          <NavLink to="/home" className="secondaryBtn">
            Back to Home
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
