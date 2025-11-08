import React from "react";
import { useNavigate } from "react-router-dom";
import { video1 } from "../assets/asset";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] w-[90%] max-w-6xl mx-auto text-center space-y-8">
      {/* Heading */}
      <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold bg-gray-100">Chatme</h1>

        <h1 className="text-3xl md:text-4xl font-bold">Where work happens</h1>
        <p className="text-lg md:text-xl text-gray-600">
          Share it. Discuss it. Get it done
        </p>
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={() => navigate("/signup")}
          className="px-8 py-3 bg-indigo-600 text-white rounded-md text-lg font-medium hover:bg-indigo-500 transition-all w-48"
        >
          Get Started
        </button>
        <button
          onClick={() => navigate("/login")}
          className="px-8 py-3 bg-gray-200 text-gray-800 rounded-md text-lg font-medium hover:bg-gray-300 transition-all w-48"
        >
          Already have an account?
        </button>
      </div>

      {/* Video Section */}
      <div className="flex flex-col items-center gap-4 mt-8 w-full">
        <video
          src={video1}
          controls
          className="rounded-lg shadow-lg max-w-full w-full md:w-3/4"
        />
        <h3 className="text-2xl font-semibold text-gray-700">
          Bring your people together in a more secure place
        </h3>
      </div>
    </div>
  );
};

export default HeroSection;
