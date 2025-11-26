import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api";

function AdminLoginPage() {
  const [username, setUser] = useState("");
  const [password, setPass] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function login(e) {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/auth/login", { username, password });

      if (res.data.role !== "ADMIN") {
        setError("Not an admin!");
        return;
      }

      localStorage.setItem("user", JSON.stringify(res.data));
      navigate("/admin");

    } catch {
      setError("Invalid admin credentials");
    }
  }

  return (
    <div className="auth-container">

      <div className="auth-box">
        <h2>Admin Login</h2>

        <form onSubmit={login}>
          <input placeholder="Admin Username" value={username} onChange={(e)=>setUser(e.target.value)} required />
          <input type="password" placeholder="Password" value={password} onChange={(e)=>setPass(e.target.value)} required />

          {error && <div className="error-msg">{error}</div>}

          <button type="submit">Login</button>
        </form>

        <div className="auth-footer">
          <Link to="/">Back to User Login</Link>
        </div>
      </div>

    </div>
  );
}

export default AdminLoginPage;
