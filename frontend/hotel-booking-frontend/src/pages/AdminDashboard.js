import React, { useEffect, useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();
  const admin = JSON.parse(localStorage.getItem("user"));

  const [hotels, setHotels] = useState([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    location: "",
    roomType: "",
    pricePerNight: "",
    imageUrl: "",
  });

  useEffect(() => {
    load();
  }, []);

  async function load() {
    const res = await api.get("/admin/hotels");
    setHotels(res.data);
  }

  function onChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function addHotel(e) {
    e.preventDefault();

    await api.post("/admin/hotels", {
      ...form,
      pricePerNight: parseFloat(form.pricePerNight),
      isActive: true,
    });

    setForm({
      name: "",
      description: "",
      location: "",
      roomType: "",
      pricePerNight: "",
      imageUrl: "",
    });

    load();
  }

  async function remove(id) {
    await api.delete(`/admin/hotels/${id}`);
    load();
  }

  function logout() {
    localStorage.removeItem("user");
    navigate("/admin/login");
  }

  return (
    <div className="admin-layout">

      <aside className="admin-sidebar">
        <h2>Admin Panel</h2>
        <p>{admin.name}</p>
        <button onClick={logout}>Logout</button>
      </aside>

      <main className="admin-main">

        <section className="admin-section">
          <h3>Existing Hotels</h3>

          <table className="admin-table">
            <thead>
              <tr>
                <th>#</th><th>Hotel</th><th>Location</th><th>Room</th><th>Price</th><th></th>
              </tr>
            </thead>

            <tbody>
              {hotels.map((h, i) => (
                <tr key={h.id}>
                  <td>{i+1}</td>
                  <td>{h.name}</td>
                  <td>{h.location}</td>
                  <td>{h.roomType}</td>
                  <td>₹{h.pricePerNight}</td>
                  <td><button onClick={() => remove(h.id)}>Delete</button></td>
                </tr>
              ))}
            </tbody>

          </table>

        </section>

        <section className="admin-section">
          <h3>Add New Hotel</h3>

          <form className="admin-form" onSubmit={addHotel}>
            <input name="name" placeholder="Hotel Name" value={form.name} onChange={onChange} required />
            <input name="location" placeholder="Location" value={form.location} onChange={onChange} required />
            <input name="roomType" placeholder="Room Type" value={form.roomType} onChange={onChange} required />
            <input name="pricePerNight" placeholder="Price" value={form.pricePerNight} onChange={onChange} required />
            <input name="imageUrl" placeholder="Image URL" value={form.imageUrl} onChange={onChange} />

            <textarea name="description" placeholder="Description" value={form.description} onChange={onChange}></textarea>

            <button type="submit">Add Hotel</button>
          </form>

        </section>

      </main>

    </div>
  );
}

export default AdminDashboard;
