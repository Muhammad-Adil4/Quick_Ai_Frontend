import React from "react";
import { assets } from "../assets/assets"; // centralized assets
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <div
      className="min-h-screen flex flex-col justify-center px-4 sm:px-20 w-full bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${assets.gradientBackground})` }}
    >
      {/* Heading & Paragraph */}
      <div className="text-center mb-6">
        <h1 className="text-3xl sm:text-6xl font-bold leading-tight">
          Create amazing content
          <br />
          with <span className="text-primary">AI tools</span>
        </h1>
        <p className="mt-4 max-w-xs sm:max-w-lg 2xl:max-w-xl mx-auto text-gray-600 max-sm:text-xs">
          Transform your content creation with our suite of premium AI tools.
          Write articles, generate images, and enhance your workflow.
        </p>
      </div>

      {/* Buttons */}
      <div className="flex flex-wrap justify-center gap-4 text-sm max-sm:text-xs">
        <button
          onClick={() => navigate("/ai")}
          className="bg-primary text-white py-3 px-10 rounded-lg hover:scale-105 active:scale-95 transition-transform duration-200 cursor-pointer font-medium"
        >
          Get Started
        </button>
        <button className="bg-white text-gray-800 py-3 px-10 border border-gray-300 rounded-lg hover:scale-105 active:scale-95 transition-transform duration-200 cursor-pointer font-medium">
          Watch Demo
        </button>
      </div>

      {/* Trusted by */}
      <div className="flex items-center justify-center gap-2 mt-8 mx-auto text-gray-600 text-sm">
        <img src={assets.user_group} alt="User group" className="h-8" />
        Trusted by over 10k+ people
      </div>
    </div>
  );
};

export default Hero;
