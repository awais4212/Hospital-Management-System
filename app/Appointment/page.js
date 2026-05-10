"use client";

import { useState } from "react";

export default function AppointmentPage() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("/api/appointment", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await response.json();

    if (data.success) {
      alert("Appointment Booked!");

      setFormData({
        name: "",
        email: "",
        phone: "",
        date: "",
        message: "",
      });

    } else {
      alert("Something went wrong");
    }
    console.log(data)
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <section className="max-w-5xl mx-auto bg-white shadow-xl rounded-3xl overflow-hidden grid md:grid-cols-2">

        <div className="bg-blue-600 text-white p-10 flex flex-col justify-center">
          <h1 className="text-4xl font-bold mb-4">
            Book an Appointment
          </h1>

          <p className="text-lg leading-relaxed">
            Schedule your appointment quickly and easily.
          </p>
        </div>

        <div className="p-10">

          <form onSubmit={handleSubmit} className="space-y-5">

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 text-black"
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border text-black rounded-xl px-4 py-3"
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              className="w-full text-black border rounded-xl px-4 py-3"
            />

            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full text-black border rounded-xl px-4 py-3"
            />

            <textarea
              name="message"
              rows="4"
              placeholder="Message"
              value={formData.message}
              onChange={handleChange}
              className="w-full text-black border rounded-xl px-4 py-3"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-xl"
            >
              Book Now
            </button>

          </form>

        </div>
      </section>
    </div>
  );
}