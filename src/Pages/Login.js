import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../Styles/Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (
      storedUser &&
      email === storedUser.email &&
      password === storedUser.password
    ) {
      localStorage.setItem("auth", true);
      navigate("/managehabits");
    } else {
      alert("Invalid email or password!");
    }
  };

  return (
    <div className="loginWrapper">
      <div className="loginContainer">
        <h1 className="logo">HabitTracker</h1>

        <form className="loginForm" onSubmit={handleSubmit}>
          <h2>Login</h2>

          <label>Email</label>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>

          <p className="regLink">
            Don't have an account? <Link to="/register">Register →</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
