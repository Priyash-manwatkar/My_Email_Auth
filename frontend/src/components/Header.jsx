import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Header = () => {
  const { userData } = useContext(AppContext);

  return (
    <header
      className="
        h-screen 
        flex items-center justify-center 
        bg-black text-white px-6
      "
    >
      <div className="max-w-3xl text-center">

        {/* Title */}
        <h1 className="text-4xl md:text-6xl font-bold text-green-400 mb-6 leading-tight">
          Hey {userData ? userData.userName : "Developer"}!
          <br />
          Welcome to MyApp
        </h1>

        {/* Subtitle */}
        <p className="text-gray-300 text-xl mb-12 leading-relaxed">
          Build something amazing with a clean, modern, and fast UI experience.
        </p>

        {/* Buttons */}
        <div className="flex justify-center gap-6">
          <button
            className="
              px-7 py-3 
              bg-green-500 text-black 
              font-semibold rounded-lg 
              hover:bg-green-400 
              transition shadow-[0_0_15px_#22ff22]
            "
          >
            Get Started
          </button>

          <button
            className="
              px-7 py-3 
              border border-green-500 
              text-green-400 rounded-lg 
              hover:bg-green-500 hover:text-black
              transition shadow-[0_0_15px_#22ff22]
            "
          >
            Learn More
          </button>
        </div>

      </div>
    </header>
  );
};

export default Header;