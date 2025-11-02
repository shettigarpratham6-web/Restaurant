"use client";
import React, { useState } from "react";
import Header from "./components/header";
import Background from "./components/backgroundImage";

export default function HomePage() {
  const [details, setDetails] = useState({
    phone: "",
    people: "",
    date: "",
    time: "",
  });

  const handleChange = (e) => {
    setDetails({ ...details, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Table booked successfully!\nPhone: ${details.phone}\nPeople: ${details.people}\nDate: ${details.date}\nTime: ${details.time}`
    );
    setDetails({ phone: "", people: "", date: "", time: "" });
  };

  return (
    <>
      <Header />
      <Background />

      <div className="text-center bg-orange-50 min-h-screen py-10">
        <h1 className="text-4xl font-extrabold text-orange-600 mb-4">
          Welcome to Restan Dine
        </h1>
        <p className="text-lg text-gray-700 mb-6">
          We make delicious food for everyone!
        </p>

        <div className="bg-orange-100 text-orange-700 py-2 mb-10 font-medium">
          <p>Pizza | Burger | Coffee | Cake | Noodles | Juice | Salad</p>
        </div>

        <h2 className="text-3xl font-semibold text-orange-600 mb-6">
          Our Specials
        </h2>

        <div className="flex flex-wrap justify-center gap-6 mb-12">
          <img
            src="https://png.pngtree.com/thumb_back/fh260/background/20240720/pngtree-taking-slice-picture-of-prepared-delicious-pizza-with-sausage-rings-and-image_15902897.jpg"
            alt="Pizza"
            className="w-64 h-44 object-cover rounded-xl shadow-md"
          />
          <img
            src="https://media.istockphoto.com/id/1254672762/photo/delicious-homemade-hamburger-and-french-fries.jpg?s=612x612&w=0&k=20&c=9BgdcWXRMb8hPZd2049StXFqvhDRq3izLkXK7Cq2C9s="
            alt="Burger"
            className="w-64 h-44 object-cover rounded-xl shadow-md"
          />
          <img
            src="https://png.pngtree.com/png-clipart/20250609/original/pngtree-refreshing-fruit-juices-in-glasses-with-splashes-png-image_21144383.png"
            alt="Juice"
            className="w-64 h-44 object-cover rounded-xl shadow-md"
          />
          <img
            src="https://i.pinimg.com/736x/e0/2e/42/e02e42dd44485518af86af24e36a22b8.jpg"
            alt="Cafe"
            className="w-64 h-44 object-cover rounded-xl shadow-md"
          />
          <img
            src="https://media.istockphoto.com/id/1393404893/photo/teriyaki-shrimp-with-ramen-noodles.jpg?s=612x612&w=0&k=20&c=9N3HN7RRUbG5NBVLwyI3fUHByXDQVI6G3aBDUBQB-R8="
            alt="Noodles"
            className="w-64 h-44 object-cover rounded-xl shadow-md"
          />
          <img
            src="https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?cs=srgb&dl=pexels-abhinavcoca-291528.jpg&fm=jpg"
            alt="Cake"
            className="w-64 h-44 object-cover rounded-xl shadow-md"
          />
        </div>

        <section className="bg-white max-w-md mx-auto rounded-xl shadow-lg p-6 mb-12">
          <h2 className="text-2xl font-semibold text-orange-600 mb-4">
            Book a Table
          </h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="text-left">
              <label className="block text-gray-700 mb-1">Phone Number:</label>
              <input
                type="tel"
                name="phone"
                value={details.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                required
                className="placeholder-gray-400 w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <div className="text-left">
              <label className="block text-gray-700 mb-1">
                Number of People:
              </label>
              <input
                type="number"
                name="people"
                value={details.people}
                onChange={handleChange}
                placeholder="Enter number of people"
                required
                className="placeholder-gray-400 w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <div className="text-left">
              <label className="block text-gray-700 mb-1">Date:</label>
              <input
                type="date"
                name="date"
                value={details.date}
                onChange={handleChange}
                required
                className="placeholder-gray-400 w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <div className="text-left">
              <label className="block text-gray-700 mb-1">Time:</label>
              <input
                type="time"
                name="time"
                value={details.time}
                onChange={handleChange}
                required
                className="placeholder-gray-400 w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <button
              type="submit"
              className="bg-orange-600 text-white py-2 rounded-lg hover:bg-orange-700"
            >
              Book Now
            </button>
          </form>
        </section>

        <h3 className="text-2xl font-semibold text-orange-600 mb-2">
          Why Choose Us?
        </h3>
        <p className="text-gray-700 mb-10">
          Because our food is tasty, fresh, and made with love.
        </p>

        <footer className="bg-orange-600 text-white py-4">
          <p>© 2025 Restan Dine — Eat, Smile & Repeat</p>
        </footer>
      </div>
    </>
  );
}
