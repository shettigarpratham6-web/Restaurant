import React from "react";
import Header from "../components/header";
import Background from "../components/backgroundImage";

export default function ContactPage() {
  return (
    <>
      <Header />
      <Background />

      <div className="flex flex-col items-center text-center px-6 py-12 md:px-20 bg-orange-50 min-h-screen">
        <h2 className="text-3xl font-bold text-orange-600 mb-4">Contact Us</h2>
        <p className="text-gray-700 max-w-2xl mb-8">
          We’d love to hear from you! Reach out to us for any queries, feedback, or special requests.
        </p>

        <div className="bg-white shadow-md rounded-xl p-6 w-full max-w-lg mb-10">
          <div className="text-left space-y-2 text-gray-700">
            <p>
              <strong className="text-orange-600">Email:</strong> support@restandine.com
            </p>
            <p>
              <strong className="text-orange-600">Phone:</strong> +91 98765 43210
            </p>
            <p>
              <strong className="text-orange-600">Address:</strong> 12, Food Street, Bengaluru, Karnataka, India
            </p>
            <p>
              <strong className="text-orange-600">Working Hours:</strong> Mon – Sun: 10:00 AM – 10:00 PM
            </p>
          </div>
        </div>

        <div className="bg-white shadow-md rounded-xl p-6 w-full max-w-lg">
          <h3 className="text-2xl font-semibold text-orange-600 mb-4">Send us a Message</h3>
          <form className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Your Name"
              required
              className="border border-gray-300 rounded-lg p-3 placeholder-gray-400 text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
            <input
              type="email"
              placeholder="Your Email"
              required
              className="border border-gray-300 rounded-lg p-3 placeholder-gray-400 text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
            <textarea
              rows="4"
              placeholder="Your Message"
              required
              className="border border-gray-300 rounded-lg p-3 placeholder-gray-400 text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-400"
            ></textarea>
            <button
              type="submit"
              className="bg-orange-600 text-white py-3 rounded-lg font-medium hover:bg-orange-700 transition-all"
            >
              Send Message
            </button>
          </form>
        </div>

        <footer className="mt-12 text-gray-600 text-sm">
          © 2025 <span className="text-orange-600 font-semibold">Restan Dine</span> | All rights reserved
        </footer>
      </div>
    </>
  );
}
