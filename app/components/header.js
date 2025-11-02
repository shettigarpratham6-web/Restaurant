import React from "react";
import Link from "next/link";

function Header() {
  return (
    <header className="w-full flex justify-between items-center px-6 md:px-12 py-4 bg-white shadow-md sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <img
          src="https://png.pngtree.com/png-vector/20250910/ourmid/pngtree-restaurant-logo-with-chef-hat-and-fork-spoon-symbol-png-image_17398231.webp"
          alt="Restaurant Logo"
          className="w-12 h-12 rounded-full object-cover"
        />
        <h1 className="text-2xl md:text-3xl font-bold text-orange-600 tracking-wide">
          Restan Dine
        </h1>
      </div>

      <nav className="hidden md:flex items-center gap-8">
        <Link
          href="/"
          className="text-gray-700 hover:text-orange-600 transition-colors duration-200 font-medium"
        >
          Home
        </Link>
        <Link
          href="/about"
          className="text-gray-700 hover:text-orange-600 transition-colors duration-200 font-medium"
        >
          About
        </Link>
        <Link
          href="/services"
          className="text-gray-700 hover:text-orange-600 transition-colors duration-200 font-medium"
        >
          Services
        </Link>
        <Link
          href="/contact"
          className="text-gray-700 hover:text-orange-600 transition-colors duration-200 font-medium"
        >
          Contact Us
        </Link>
      </nav>

     
      <div className="md:hidden flex items-center">
        <button className="text-gray-700 hover:text-orange-600 transition-colors duration-200 text-2xl">
          ☰
        </button>
      </div>
    </header>
  );
}

export default Header;
