import React from "react";
import ai from "../assets/Home img/joincommunity/boy.jpg";
import code from "../assets/Home img/joincommunity/code.jpg";
import mountain from "../assets/Home img/joincommunity/mountain.jpg";
import pc from "../assets/Home img/joincommunity/computer.avif";
import dev from "../assets/Home img/joincommunity/devloper.jpg"
import tag from "../assets/Home img/joincommunity/coffee.jpg";

export default function JoinCommunity() {
  return (
    <div className="relative bg-gradient-to-b from-blue-100 to-white py-10 px-4 flex justify-center items-center">
      <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-7xl relative">
        {/* Left stacked images near text */}
        <div className="relative h-[500px] flex flex-col items-center md:items-start md:mr-8">
          {/* First large image */}
          <img
            src={ai}
            alt="AI"
            className="w-40 h-40 md:w-40 rounded-xl shadow-xl object-cover"
          />

          {/* Second smaller image - directly under first, slightly to the corner */}
          <img
            src={code}
            alt="Coding"
            className="w-28 h-40 md:w-32 rounded-lg shadow-lg object-cover absolute top-[180px] right-32"
          />

          {/* Third smaller image - under the second, at its bottom corner */}
          <img
            src={mountain}
            alt="Mountain"
            className="w-24 md:w-28 rounded-lg shadow-lg object-cover absolute top-[280px] left-12"
          />
        </div>

        {/* Center text block */}
        <div className="text-center  md:px-12 mb-48 md: z-10">
          <p className="text-gray-700 text-lg md:text-xl font-medium mb-3">
            Join our Afghan-led global learning community
          </p>
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4">
            217,924+
          </h1>
          <p className="text-gray-700 text-lg md:text-xl mb-8">
            where ambition meets opportunity
          </p>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition font-semibold inline-flex items-center gap-2">
            Join Community
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </button>
        </div>

        {/* Right stacked images */}
        <div className="relative flex flex-col items-center bottom-48 md:items-end md: mt-10 md:mt-0">
          <img
            src={pc}
            alt="Computer"
            className="w-40 md:w-44 rounded-xl shadow-xl object-cover"
          />

          <img
            src={dev}
            alt="Developer"
            className="w-28 md:w-32 rounded-lg shadow-lg object-cover absolute top-[160px] right-32"
          />

          <img
            src={tag}
            alt="Tag Element"
            className="w-24 md:w-28 rounded-lg shadow-lg object-cover absolute top-[280px]"
          />
        </div>
      </div>
    </div>
  );
}
