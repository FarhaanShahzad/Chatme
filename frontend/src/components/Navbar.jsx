import React from "react";
import { logo } from "../assets/asset";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate("/signup");
  };

  return (
    <nav className="flex items-center justify-between bg-white shadow-md px-6 py-4">
      {/* Logo */}
      <div className="flex items-center">
        <img src={logo} alt="Logo" className="h-25 w-auto" />
      </div>

      {/* Right Side: Get Started + Hamburger */}
      <div className="flex items-center space-x-4">
        {/* Get Started Button */}
        <button
          onClick={handleGetStarted}
          className="bg-blue-600 text-white px-6 py-2 rounded-md font-medium hover:bg-blue-700 transition"
        >
          Get Started
        </button>

        {/* Hamburger Menu */}
        <div className="md:hidden cursor-pointer">
          <svg
            className="w-8 h-8 text-gray-700"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
