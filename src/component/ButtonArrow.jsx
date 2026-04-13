import React from "react";

const ButtonArrow = ({ text }) => {
  return (
    <button className="flex gap-6 items-center uppercase px-10 py-3 bg-zinc-900 mt-10 rounded-full text-white group">

      {text}

      <div className="relative flex items-center justify-center">

        {/* Small dot */}
        <div
          className="w-2 h-2 bg-zinc-100 rounded-full 
          transition-all duration-300 
          group-hover:scale-0"
        ></div>

        {/* Arrow circle */}
        <div
          className="absolute w-10 h-10 border border-zinc-500 
          rounded-full flex items-center justify-center 
          bg-white text-black 
          scale-0 group-hover:scale-100 
          transition-all duration-300"
        >
          <i className="ri-arrow-right-up-line"></i>
        </div>

      </div>

    </button>
  );
};

export default ButtonArrow;