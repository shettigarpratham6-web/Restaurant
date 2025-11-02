"use client";
import React, { useState } from "react";

export default function Menu() {
  const [foodType, setFoodType] = useState("");

  const veg = [
    { name: "Paneer Curry", price: "₹180" },
    { name: "Veg Biryani", price: "₹160" },
    { name: "Dal Tadka", price: "₹120" },
    { name: "Aloo Gobi", price: "₹100" },
  ];

  const nonVeg = [
    { name: "Butter Chicken", price: "₹220" },
    { name: "Egg Curry", price: "₹150" },
    { name: "Fish Fry", price: "₹200" },
    { name: "Chicken Biryani", price: "₹210" },
  ];

  const drinks = [
    { name: "Mango Juice", price: "₹60" },
    { name: "Orange Juice", price: "₹50" },
    { name: "Lemon Juice", price: "₹40" },
    { name: "Cold Coffee", price: "₹70" },
  ];

  let list = [];
  if (foodType === "veg") list = veg;
  else if (foodType === "nonveg") list = nonVeg;
  else if (foodType === "juice") list = drinks;

  return (
    <div className="max-w-3xl mx-auto my-10 p-6 bg-orange-50 dark:bg-gray-900 rounded-2xl shadow-md text-center font-[Poppins] text-gray-800 dark:text-gray-100">
      <h3 className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-6">
        Our Menu
      </h3>

      <div className="flex justify-center gap-4 mb-8">
        <button
          onClick={() => setFoodType("veg")}
          className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
        >
          Veg
        </button>
        <button
          onClick={() => setFoodType("nonveg")}
          className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
        >
          Non-Veg
        </button>
        <button
          onClick={() => setFoodType("juice")}
          className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition"
        >
          Juice
        </button>
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
        {list.length > 0 ? (
          <ul className="divide-y divide-gray-300 dark:divide-gray-700">
            {list.map((item, index) => (
              <li
                key={index}
                className="flex justify-between py-3 px-4 hover:bg-orange-100 dark:hover:bg-gray-700 rounded-lg transition"
              >
                <span className="font-medium">{item.name}</span>
                <span className="font-semibold text-orange-600 dark:text-orange-400">
                  {item.price}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-600 dark:text-gray-400">
            Click a button to see items.
          </p>
        )}
      </div>
    </div>
  );
}
