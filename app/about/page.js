"use client";
import React from "react";
import Header from "../components/header";
import Background from "../components/backgroundImage";

export default function AboutPage() {
  return (
    <>
      <Header />
      <Background />

      <div className="max-w-5xl mx-auto px-6 py-10 text-center font-[Poppins] bg-orange-50 text-gray-800 transition-colors duration-300 dark:bg-gray-900 dark:text-gray-100">
        <h2 className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-4">
          About Restan Dine
        </h2>

        <p className="text-gray-700 dark:text-gray-300 mb-6 text-lg leading-relaxed">
          Welcome to <b>Restan Dine</b>! We’re a passionate team of food lovers
          dedicated to crafting meals that bring joy to every bite. Every dish
          is freshly made with care and creativity.
        </p>

        <img
          src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
          alt="Inside our kitchen"
          className="rounded-2xl shadow-lg mx-auto mb-8 w-full md:w-3/4 object-cover"
        />

        <section className="bg-white dark:bg-gray-800 p-6 rounded-2xl mb-8 shadow-md text-left">
          <h3 className="text-2xl font-semibold text-orange-600 dark:text-orange-400 mb-3">
            Our Story
          </h3>
          <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
            Restan Dine began as a small family-run restaurant serving
            traditional local dishes. Over the years, we’ve grown into a trusted
            name for quality food, friendly service, and a comfortable dining
            experience for all our guests.
          </p>
        </section>

        <section className="text-center">
          <h3 className="text-2xl font-semibold text-orange-600 dark:text-orange-400 mb-4">
            India’s Most Loved Chefs
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 justify-items-center">
            {[
              {
                name: "Sanjeev Kapoor",
                img: "https://m.economictimes.com/thumb/msid-124828081,width-1200,height-900,resizemode-4,imgsize-33870/sanjeev-kapoor.jpg",
              },
              {
                name: "Vikas Khanna",
                img: "https://im.rediff.com/getahead/2017/sep/06chefvikaskhanna.jpg",
              },
              {
                name: "Ranveer Brar",
                img: "https://media.ahmedabadmirror.com/am/uploads/mediaGallery/image/1652597275542.jpg-org",
              },
              {
                name: "Kunal Kapur",
                img: "https://www.theweek.in/content/dam/week/magazine/theweek/leisure/images/2023/4/14/70-Kunal-Kapur.jpg",
              },
              {
                name: "Garima Arora",
                img: "https://images.squarespace-cdn.com/content/v1/5717ceacb6aa60bce3fafbdc/c8068a93-3202-44fa-9e8e-956341bf8a3f/20240205-_RX_2185-Edit+%282%29.jpg",
              },
            ].map((chef, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg p-4 w-40 text-center transition-transform duration-200 hover:-translate-y-1"
              >
                <img
                  src={chef.img}
                  alt={chef.name}
                  className="rounded-lg mb-3 h-32 w-full object-cover"
                />
                <h4 className="font-semibold text-gray-800 dark:text-gray-100 text-sm">
                  {chef.name}
                </h4>
              </div>
            ))}
          </div>
        </section>

        <footer className="mt-10 text-sm text-gray-600 dark:text-gray-400 border-t border-gray-300 dark:border-gray-700 pt-4">
          <p>© 2025 Restan Dine | Crafted with love & taste</p>
        </footer>
      </div>
    </>
  );
}
