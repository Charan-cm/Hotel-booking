import React from "react";

function HotelCard({ hotel, onClick }) {
  return (
    <div className="hotel-card" onClick={onClick}>
      <img
        src={hotel.imageUrl || "https://via.placeholder.com/400x200?text=Hotel"}
        alt={hotel.name}
      />
      <div className="hotel-info">
        <h3>{hotel.name}</h3>
        <p className="location">{hotel.location}</p>
        <p className="room-type">{hotel.roomType}</p>
        <p className="price">₹{hotel.pricePerNight} / night</p>
      </div>
    </div>
  );
}

export default HotelCard;
