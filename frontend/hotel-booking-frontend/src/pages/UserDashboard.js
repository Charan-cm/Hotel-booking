import React, { useEffect, useState } from "react";
import api from "../api";
import Header from "../components/Header";
import HotelCard from "../components/HotelCard";
import { useNavigate } from "react-router-dom";

function UserDashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [hotels, setHotels] = useState([]);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const hotelsRes = await api.get("/hotels");
    setHotels(hotelsRes.data);

    const bookingRes = await api.get(`/bookings/user/${user.id}`);
    setBookings(bookingRes.data);
  }

  function count(status) {
    return bookings.filter(b => b.status === status).length;
  }

  return (
    <div>
      <Header />

      <main className="main-layout">

        <section className="sidebar">
          <h3>My Bookings</h3>
          <div className="status-box"><span>Pending</span><strong>{count("PENDING")}</strong></div>
          <div className="status-box"><span>Confirmed</span><strong>{count("CONFIRMED")}</strong></div>
          <div className="status-box"><span>Cancelled</span><strong>{count("CANCELLED")}</strong></div>
        </section>

        <section className="content">
          <h2>Available Hotels</h2>

          <div className="hotel-grid">
            {hotels.map(h => (
              <HotelCard key={h.id} hotel={h} onClick={() => navigate(`/hotels/${h.id}`)} />
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}

export default UserDashboard;
