"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Background() {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem("userData");
    if (user) {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("userData");
    setIsLoggedIn(false);
    router.push("/login");
  };

  return (
    <div className="relative w-full h-[90vh] flex items-center justify-center overflow-hidden">
      <img
        src="https://popmenucloud.com/dxkflgbu/c77222db-9b6a-49e4-a654-0f5b7c53e341.jpg"
        alt="Restaurant"
        className="absolute inset-0 w-full h-full object-cover brightness-75 transition-all duration-700 hover:brightness-90"
      />

      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 text-center px-6 md:px-12 text-white animate-fadeIn">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-wide mb-3">
          Welcome to <span className="text-yellow-400">Restan Dine</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-8">
          Experience delicious cuisines, cozy ambiance, and exceptional service.
        </p>

        {!isLoggedIn ? (
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={() => router.push("/login")}
              className="px-6 py-2 bg-yellow-500 hover:bg-yellow-600 rounded-full font-semibold shadow-md transition-all duration-300"
            >
              Sign In
            </button>
            <button
              onClick={() => router.push("/signup")}
              className="px-6 py-2 bg-transparent border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black rounded-full font-semibold transition-all duration-300"
            >
              Sign Up
            </button>
          </div>
        ) : (
          <button
            onClick={handleLogout}
            className="px-8 py-2 bg-red-500 hover:bg-red-600 rounded-full font-semibold shadow-md transition-all duration-300"
          >
            Logout
          </button>
        )}
      </div>
    </div>
  );
}
