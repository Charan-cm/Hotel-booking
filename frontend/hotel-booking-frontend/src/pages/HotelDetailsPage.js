import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api";
import Header from "../components/Header";

function HotelDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [hotel, setHotel] = useState(null);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [paymentType, setPaymentType] = useState("PAY_AT_HOTEL");
  const [message, setMessage] = useState("");

  useEffect(() => {
    api.get(`/hotels/${id}`).then(res => setHotel(res.data));
  }, [id]);

  async function book(e) {
    e.preventDefault();
    setMessage("");

    try {
      const res = await api.post("/bookings", {
        userId: user.id,
        hotelId: id,
        checkInDate: checkIn,
        checkOutDate: checkOut,
        paymentType
      });

      setMessage(`Booking status: ${res.data.status}`);

    } catch {
      setMessage("Booking failed");
    }
  }

  if (!hotel) return null;

  return (
    <div>
      <Header />

      <main className="details-container">

        <div className="details-card">
          <img src={hotel.imageUrl} alt={hotel.name} />
          <div className="details-info">
            <h2>{hotel.name}</h2>
            <p className="location">{hotel.location}</p>
            <p>{hotel.description}</p>
            <p className="room-type">Room: {hotel.roomType}</p>
            <p className="price">₹{hotel.pricePerNight}/night</p>
          </div>
        </div>

        <div className="booking-card">
          <h3>Booking Details</h3>

          <p><strong>User:</strong> {user.name}</p>

          <form onSubmit={book}>
            <label>Check-in Date</label>
            <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} required />

            <label>Check-out Date</label>
            <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} required />

            <label>Payment</label>
            <div className="radio-group">
              <label><input type="radio" value="PAY_AT_HOTEL" checked={paymentType==="PAY_AT_HOTEL"} onChange={(e)=>setPaymentType(e.target.value)} /> Pay at Hotel</label>
              <label><input type="radio" value="ONLINE" checked={paymentType==="ONLINE"} onChange={(e)=>setPaymentType(e.target.value)} /> Online</label>
            </div>

            {message && <div className="info-msg">{message}</div>}

            <button type="submit">Confirm Booking</button>
            <button type="button" className="secondary" onClick={() => navigate("/dashboard")}>
              Back
            </button>
          </form>
        </div>

      </main>
    </div>
  );
}

export default HotelDetailsPage;
