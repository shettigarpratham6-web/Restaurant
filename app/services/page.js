import React from "react";
import Header from "../components/header";
import Background from "../components/backgroundImage";
import Menu from "../Menu/Menu";

export default function ServicesPage() {
  return (
    <>
      <Header />
      <Background />

      <div className="flex flex-col items-center px-6 py-12 md:px-20 bg-orange-50 min-h-screen text-center">
        <h2 className="text-3xl font-bold text-orange-600 mb-4">Our Services</h2>
        <p className="text-gray-700 max-w-3xl mb-8">
          At <b className="text-orange-600">Restan Dine</b>, we offer a range of services designed to make
          every meal special. From fine dining to doorstep delivery — we’ve got
          you covered!
        </p>

        <ul className="text-gray-700 bg-white rounded-xl shadow-md p-6 w-full max-w-2xl text-left space-y-3 mb-10">
          <li className="border-b border-gray-200 pb-2">
          <b>Fine Dining</b> — Enjoy an elegant and cozy restaurant experience.
          </li>
          <li className="border-b border-gray-200 pb-2">
             <b>Food Delivery</b> — Get your favorite meals delivered hot and fresh.
          </li>
          <li className="border-b border-gray-200 pb-2">
             <b>Party Catering</b> — Perfect for birthdays, weddings, and celebrations.
          </li>
          <li className="border-b border-gray-200 pb-2">
             <b>Outdoor Catering</b> — We bring the restaurant experience to your venue.
          </li>
          <li>
             <b>Corporate Lunches</b> — Delicious meals tailored for your office needs.
          </li>
        </ul>

        
        <div className="w-full max-w-4xl mb-12">
          <Menu />
        </div>

      
        <section className="bg-white shadow-md rounded-xl p-6 w-full max-w-3xl text-left">
          <h3 className="text-2xl font-semibold text-orange-600 mb-3">Why Choose Us?</h3>
          <p className="text-gray-700 mb-6">
            Our team believes in serving happiness through every plate. We use
            fresh ingredients, follow hygiene standards, and ensure timely
            service — making your dining experience smooth and memorable.
          </p>

          <h3 className="text-2xl font-semibold text-orange-600 mb-3">Customer Support</h3>
          <p className="text-gray-700">
            Have a special request or event plan? Reach out to our team anytime.
            We’re here to customize your food experience just the way you like it!
          </p>
        </section>

        <footer className="mt-12 text-gray-600 text-sm">
          © 2025 <span className="text-orange-600 font-semibold">Restan Dine</span> — Crafted with passion and care
        </footer>
      </div>
    </>
  );
}
