import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

function RegisterPage() {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", username: "", password: ""
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const onChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value});
  };

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await api.post("/auth/register", form);
      alert("Registered successfully!");
      navigate("/");
    } catch {
      setError("Registration failed");
    }
  };

  return (
    <div className="auth-container">
      
      <div className="auth-box">
        <h2>Register</h2>

        <form onSubmit={submit}>
          <input name="name" placeholder="Full Name" onChange={onChange} required />
          <input name="email" placeholder="Email" onChange={onChange} required />
          <input name="phone" placeholder="Phone" onChange={onChange} required />
          <input name="username" placeholder="Username" onChange={onChange} required />
          <input type="password" name="password" placeholder="Password" onChange={onChange} required />
          
          {error && <div className="error-msg">{error}</div>}

          <button type="submit">Register</button>
        </form>

        <div className="auth-footer">
          Already have an account? <Link to="/">Login</Link>
        </div>
      </div>

    </div>
  );
}

export default RegisterPage;
