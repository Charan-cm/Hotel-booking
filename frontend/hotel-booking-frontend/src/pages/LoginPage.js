import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/auth/login", { username, password });
      localStorage.setItem("user", JSON.stringify(res.data));

      if (res.data.role === "ADMIN") navigate("/admin");
      else navigate("/dashboard");
    } catch {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="auth-container">

      <div className="auth-box">
        <h2>Login</h2>

        <form onSubmit={submit}>
          <input placeholder="Username" value={username} onChange={(e)=>setUsername(e.target.value)} required />
          <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} required />
          
          {error && <div className="error-msg">{error}</div>}

          <button type="submit">Login</button>
        </form>

        <div className="auth-footer">
          New user? <Link to="/register">Register</Link>
        </div>

        <div className="auth-footer">
          Admin? <Link to="/admin/login">Admin Login</Link>
        </div>
      </div>

    </div>
  );
}

export default LoginPage;
