import React from "react";
import { SparklesIcon } from "@heroicons/react/24/solid";

export default function Yourjourney() {
  return (
    <div className="flex justify-center items-center py-10 px-6">
      <div className="relative bg-gradient-to-r from-sky-400 to-blue-500 text-white rounded-xl shadow-lg px-10 py-8 md:py-6 w-full max-w-5xl overflow-hidden">
        {/* Decorative sparkle */}
        <SparklesIcon className="hidden md:block absolute top-10 right-16 w-16 h-16 opacity-90" />

        {/* Text content */}
        <h2 className="text-xl md:text-2xl font-semibold mb-2">
          Don't wait — take the next step toward your brighter future.
        </h2>
        <p className="text-base md:text-2xl mb-5 opacity-90">
          Your journey begins with one simple action today
        </p>

        {/* Button */}
        <button className="bg-white text-blue-600 font-medium px-5 py-2.5 rounded-full hover:bg-blue-50 transition shadow-md text-sm md:text-base">
          Start Learning
        </button>
      </div>
    </div>
  );
}
