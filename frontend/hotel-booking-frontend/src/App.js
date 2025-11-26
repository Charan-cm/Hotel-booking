import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import LoginPage from "./pages/LoginPage.js";
import RegisterPage from "./pages/RegisterPage";
import UserDashboard from "./pages/UserDashboard";
import HotelDetailsPage from "./pages/HotelDetailsPage";
import AdminLoginPage from "./pages/AdminLoginPage";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <Router>
      <Routes>
        
        <Route path="/" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* User Routes */}
        <Route
          path="/dashboard"
          element={user && user.role === "USER" ? <UserDashboard /> : <Navigate to="/" />}
        />

        <Route
          path="/hotels/:id"
          element={user && user.role === "USER" ? <HotelDetailsPage /> : <Navigate to="/" />}
        />

        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLoginPage />} />

        <Route
          path="/admin"
          element={user && user.role === "ADMIN" ? <AdminDashboard /> : <Navigate to="/admin/login" />}
        />

      </Routes>
    </Router>
  );
}

export default App;
