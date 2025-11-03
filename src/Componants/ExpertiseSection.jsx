import React from "react";
import teacherimg from "../assets/Home img/expertise Section/teacher_img.jpg";
import meeting from "../assets/Home img/expertise Section/meeting.jpg";
import phoneimg from "../assets/Home img/expertise Section/use_phone.jpg";

const cards = [
  {
    name: "Said Shah Ahmadi",
    text: "Upskill Learning Center helped me gain real skills in technology and build my confidence for the future",
    image: teacherimg,
  },
  {
    name: "Title Goes Here",
    text: "Based on empirical research, the economic model follows key principles that matter.",
    image: meeting,
  },
  {
    name: "Title Goes Here",
    text: "Based on empirical research, the economic model follows key principles that matter.",
    image: phoneimg,
  },
];

export default function ExpertiseSection() {
  return (
    <section className="bg-white py-16 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
          We Bring Expertise <br className="hidden md:block" /> and Guidance for
          Talent
        </h2>
        <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
          Led by experts working daily in technology, AI, and leadership —
          bringing real-world experience to every program
        </p>
      </div>

      {/* Cards grid with small spacing */}
      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((card, i) => (
          <div
            key={i}
            className="relative overflow-hidden group shadow-lg hover:shadow-xl transition-all duration-300 rounded-xl"
          >
            <img
              src={card.image}
              alt={card.name}
              className="w-full h-[28rem] object-cover transform group-hover:scale-105 transition duration-500"
            />
            <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-50 transition"></div>
            <div className="absolute bottom-0 p-6 text-left text-white">
              <h3 className="text-xl font-semibold">{card.name}</h3>
              <p className="mt-2 text-sm text-gray-200">{card.text}</p>
              <button className="mt-4 inline-flex items-center justify-center w-10 h-10 rounded-full border border-white hover:bg-white hover:text-black transition">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.8}
                  stroke="currentColor"
                  className="w-5 h-5 -rotate-45"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.25 8.25L21 12l-3.75 3.75M3 12h18"
                  />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
