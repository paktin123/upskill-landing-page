import React, { useState } from "react";
import logo from "../../assets/Home img/upskill logo.png";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full bg-white flex items-center justify-between px-20 py-3 shadow-sm relative">
      {/* Left - Logo */}
      <div className="flex items-center">
        <img
          src={logo}
          alt="Upskill Logo"
          className="w-20 h-auto object-contain"
        />
      </div>

      {/* Hamburger Menu (Mobile) */}
      <button
        className="md:hidden text-2xl text-gray-700 focus:outline-none"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {/* Center - Menu */}
      <div
        className={`${
          menuOpen
            ? "flex flex-col absolute top-16 left-0 w-full bg-white shadow-md p-4 space-y-4 z-20"
            : "hidden md:flex"
        } md:flex-row md:static md:space-y-0 md:space-x-4 text-sm font-medium text-gray-800 items-center`}
      >
        <a href="#" className="hover:text-sky-600">
          Why Transco
        </a>
        <button className="hover:text-sky-600">Products ▾</button>
        <button className="hover:text-sky-600">Company ▾</button>
        <button className="hover:text-sky-600">Resources ▾</button>

        {/* Right Buttons (on mobile dropdown) */}
        <div className="flex md:hidden flex-col gap-2 mt-4 border-t pt-3">
          <select className="border-none bg-transparent text-sm font-medium text-gray-800 focus:outline-none cursor-pointer">
            <option>EN</option>
            <option>FR</option>
            <option>DE</option>
          </select>
          <button className="border border-gray-400 rounded-full px-4 py-1 text-sm font-medium hover:border-sky-600 hover:text-sky-600 transition">
            Log in
          </button>
          <button className="bg-gradient-to-r from-sky-400 to-blue-500 text-white rounded-full px-4 py-1 text-sm font-medium hover:opacity-90 transition">
            Get Started for Free
          </button>
        </div>
      </div>

      {/* Right - Desktop Buttons */}
      <div className="hidden md:flex items-center space-x-1">
        <select className="border-none bg-transparent text-sm font-medium text-gray-800 focus:outline-none cursor-pointer">
          <option>EN</option>
          <option>FR</option>
          <option>DE</option>
        </select>
        <button className="border border-gray-400 rounded-full px-3 py-1 text-sm font-medium hover:border-sky-600 hover:text-sky-600 transition">
          Log in
        </button>
        <button className="bg-gradient-to-r from-sky-400 to-blue-500 text-white rounded-full px-3 py-1 text-sm font-medium hover:opacity-90 transition">
          Get Started for Free
        </button>
      </div>
    </nav>
  );
}
