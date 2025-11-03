import React from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { MapPinIcon, PhoneIcon } from "@heroicons/react/24/solid";
import qr from "../assets/Home img/Footer/Scan Qr.png";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 text-gray-700 py-10 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10 md:gap-8">
        {/* Left Section */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-4 leading-snug">
            Empowering Afghan Youth with Skills
            <br />
            for a Digital Future
          </h3>

          {/* Social Icons */}
          <div className="flex items-center gap-4 mb-4">
            <a href="#" className="text-blue-600 hover:text-blue-800">
              <FaFacebookF size={22} />
            </a>
            <a href="#" className="text-blue-600 hover:text-blue-800">
              <FaInstagram size={22} />
            </a>
            <a href="#" className="text-blue-600 hover:text-blue-800">
              <FaLinkedinIn size={22} />
            </a>
          </div>

          <div>
            <img
              src={qr}
              alt="QR Code"
              className="w-32 h-32 border rounded-lg shadow-sm"
            />
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-semibold text-2xl text-gray-900 mb-3">
            Services
          </h4>
          <ul className="space-y-2 text-lg">
            <li>Cleaning checklist</li>
            <li>House cleaning</li>
            <li>Apartments clean</li>
            <li>Commercial</li>
            <li>Spring center</li>
            <li>Partnerships</li>
          </ul>
        </div>

        {/* Helpful Links */}
        <div>
          <h4 className="font-semibold text-2xl text-gray-900 mb-3">
            Helpful Links
          </h4>
          <ul className="space-y-2 text-lg">
            <li>About us</li>
            <li>Aries we serve</li>
            <li>Work with us</li>
            <li>Reviews</li>
            <li>Contact</li>
            <li>Partnerships</li>
          </ul>
        </div>

        {/* Information */}
        <div>
          <h4 className="font-semibold text-2xl text-gray-900 mb-3">
            Information
          </h4>
          <ul className="space-y-2 text-lg">
            <li>Blog</li>
            <li>Help</li>
            <li>Reviews</li>
            <li>Job application</li>
            <li>About us</li>
          </ul>
        </div>

        {/* Location */}
        <div>
          <h4 className="font-semibold text-2xl text-gray-900 mb-3">
            Locations
          </h4>
          <ul className="space-y-3 text-lg">
            <li className="flex items-start gap-2">
              <MapPinIcon className="w-5 h-5 text-blue-600 flex-shrink-0" />
              <span>
                Karta Char, 3rd Division Opposite Street, Sun Tower Plaza
              </span>
            </li>
            <li className="flex items-center gap-2">
              <PhoneIcon className="w-5 h-5 text-blue-600 flex-shrink-0" />
              <span>0765000185</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center text-lg text-gray-600">
        <p>© Copyright All rights reserved. 2025</p>

        {/* LinkedIn link (centered on mobile, between on desktop) */}
        <a
          href="https://www.linkedin.com/in/murtaza-ibrahimkhail-a302b0347"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:text-blue-800 mt-3 md:mt-0"
        >
        
        </a>

        <div className="flex gap-4 mt-3 md:mt-0">
          <a href="#" className="hover:text-blue-600">
            Privacy & Policy
          </a>
          <a href="#" className="hover:text-blue-600">
            Terms & Condition
          </a>
        </div>
      </div>
    </footer>
  );
}
