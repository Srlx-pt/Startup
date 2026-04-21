import { useState } from "react";
import axios from "axios";
import "./Register.css";

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    college: "",
    student_class: "",
    semester: "",
    type: "", // internship or project
    password: "",
    confirmPassword: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    // 🔐 Password validation
    if (formData.password !== formData.confirmPassword) {
      setMessage("❌ Passwords do not match");
      return;
    }

    if (!formData.type) {
      setMessage("❌ Please select Internship or Project");
      return;
    }

    try {
      const { confirmPassword, ...dataToSend } = formData;

      const res = await axios.post(
        "http://127.0.0.1:8000/register",
        dataToSend
      );

      setMessage("✅ " + res.data.message);
    } catch (err: any) {
      setMessage("❌ " + (err.response?.data?.detail || "Error"));
    }
  };

  return (
    <div className="container">
      <form className="form-card" onSubmit={handleSubmit}>
        <h2>Student Registration</h2>

        <div className="grid">
          <input name="name" placeholder="Full Name" onChange={handleChange} required />
          <input name="email" type="email" placeholder="Email ID" onChange={handleChange} required />

          <input name="phone" placeholder="Phone Number" onChange={handleChange} required />
          <input name="college" placeholder="College Name" onChange={handleChange} required />

          <input name="student_class" placeholder="Class" onChange={handleChange} />
          <input name="semester" placeholder="Semester" onChange={handleChange} />
        </div>

        {/* Radio Selection */}
        <div className="radio-container">
          <label className={formData.type === "project" ? "active" : ""}>
            <input
              type="radio"
              name="type"
              value="project"
              onChange={handleChange}
            />
            Looking for Project
          </label>

          <label className={formData.type === "internship" ? "active" : ""}>
            <input
              type="radio"
              name="type"
              value="internship"
              onChange={handleChange}
            />
            Looking for Internship
          </label>
        </div>

        {/* Password Fields */}
        <input
          type="password"
          name="password"
          placeholder="Create Password"
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          onChange={handleChange}
          required
        />

        <button type="submit">Create Account</button>

        {message && <p className="message">{message}</p>}
      </form>
    </div>
  );
}

export default Register;