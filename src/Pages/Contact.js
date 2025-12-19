import { useState } from "react";
import "../Styles/Contact.css";

const ContactUs = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitForm = () => {
    if (!form.name || !form.email || !form.message) return;
    alert("Message sent successfully!");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="contactContainer">
      <h1>Contact Us</h1>

      {/* CONTACT FORM */}
      <div className="contactCard">
        <input
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
        />

        <textarea
          name="message"
          placeholder="Your Message"
          value={form.message}
          onChange={handleChange}
        />

        <button onClick={submitForm}>Send Message</button>
      </div>

      {/* CONTACT DETAILS */}
      <div className="contactDetails">
        <h2>Get in Touch</h2>

        <p>
          📧 <b>Email:</b> support@habittracker.com
        </p>

        <p>
          📞 <b>Phone:</b> +91 98765 43210
        </p>

        <p>
          📍 <b>Address:</b> Chennai, Tamil Nadu, India
        </p>
      </div>
    </div>
  );
};

export default ContactUs;
