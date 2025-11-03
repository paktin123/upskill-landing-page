import React from "react";
import bgImage from "../../assets/Home img/hero img/woman.jpg";

export default function HeroSection() {
  return (
    <section
      className="relative w-full h-[80vh] flex flex-col justify-center items-center text-center bg-cover bg-center overflow-hidden"
      style={{
        backgroundImage: `url(${bgImage})`,
        clipPath:
          "polygon(50% 0%, 100% 0, 100% 35%, 100% 70%, 76% 77%, 49% 82%, 25% 77%, 0% 70%, 0% 35%, 0 0)",
      }}
    >
      {/* Overlay (optional for readability) */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl px-4 text-white">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-snug">
          Empowering Afghanistan’s Smartest Minds <br />
          Through Digital Skills
        </h1>

        <div className="mt-8 bg-white rounded-full flex items-center overflow-hidden shadow-lg w-full max-w-xl mx-auto">
          <input
            type="text"
            placeholder="What do you want to learn?"
            className="flex-1 px-5 py-3 text-gray-700 text-sm outline-none"
          />
          <button className="bg-gradient-to-r from-sky-400 to-blue-500 text-white font-medium px-6 py-3 text-sm hover:opacity-90 transition">
            Find Best Course
          </button>
        </div>
      </div>
    </section>
  );
}