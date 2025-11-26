import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <header className="header">
      <div className="header-left" onClick={() => navigate("/dashboard")}>
        <span className="logo">🏨 HotelBooker</span>
      </div>

      <div className="header-right">
        <span className="username">{user.name}</span>
        <div className="profile-icon" onClick={() => setOpen(!open)}>
          {user.name.charAt(0).toUpperCase()}
        </div>

        {open && (
          <div className="dropdown">
            <button onClick={() => navigate("/dashboard")}>My Bookings</button>
            <button onClick={handleLogout}>Logout</button>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
