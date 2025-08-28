import React from "react";
import { assets } from "../assets/assets";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useClerk, UserButton } from "@clerk/clerk-react";

const Navbar = () => {
  const navigate = useNavigate();
  const { user } = useClerk();
  const { openSignIn } = useClerk();
  return (
    <div className="fixed z-5 w-full backdrop-blur-2xl flex justify-between items-center px-4 py-3 sm:px-20">
      <img
        src={assets.logo}
        alt="logo"
        onClick={() => navigate("/")}
        className="w-32 sm:w-44 cursor-pointer"
      />

      {user ? (
        <UserButton />
      ) : (
        <button onClick={openSignIn} className="flex bg-primary text-white items-center rounded-full text-sm cursor-pointer px-10 py-2.5 gap-2">
          <ArrowRight className="w-4 h-4" />
          Get Started
        </button>
      )}
    </div>
  );
};

export default Navbar;
