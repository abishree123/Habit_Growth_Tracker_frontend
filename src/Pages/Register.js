import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../Styles/Register.css";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();


    if (!name || !email || !password) {
      alert("All fields are required");
      return;
    }
    
    const user = {
      name,
      email,
      password,
    };

    localStorage.setItem("user", JSON.stringify(user));
    alert("Registered Successfully!");

    navigate("/login");
  };

  return (
    <div className="registerWrapper">
      <div className="registerContainer">
        <h1 className="logo">HabitTracker</h1>

        <form className="registerForm" onSubmit={handleSubmit}>
          <h2>Register</h2>

          <label>Name</label>
          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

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

          <button type="submit">Register</button>

          <p className="loginLink">
            Already have an account? <Link to="/login">Login →</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
