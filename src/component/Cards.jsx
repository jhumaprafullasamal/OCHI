import React from "react";

const Cards = () => {
  return (
    <div className="w-full min-h-screen bg-zinc-700 flex flex-col md:flex-row items-center px-6 md:px-16 lg:px-32 py-16 gap-6">

      {/* Left Big Card */}
      <div className="cardcontainer w-full md:w-1/2 h-[40vh] md:h-[50vh]">

        <div className="relative rounded-xl w-full h-full bg-[#004D43] flex items-center justify-center">

          <img
            className="w-24 md:w-32"
            src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg"
            alt=""
          />

          <button
            className="absolute px-4 py-1 md:px-5 md:py-1 border-2 
            rounded-full left-6 bottom-6 text-[#CDEA68] border-[#CDEA68] text-sm"
          >
            © 2019–2025
          </button>

        </div>

      </div>

      {/* Right Cards */}
      <div className="cardcontainer w-full md:w-1/2 flex flex-col sm:flex-row gap-6 h-auto md:h-[50vh]">

        {/* Card 1 */}
        <div className="relative flex items-center justify-center rounded-xl w-full sm:w-1/2 h-[40vh] md:h-full bg-[#011815]">

          <img
            className="w-24 md:w-32"
            src="https://ochi.design/wp-content/uploads/2022/04/logo002.svg"
            alt=""
          />

          <button
            className="absolute px-4 py-1 border-2 rounded-full 
            left-6 bottom-6 text-[#CDEA68] border-[#CDEA68] 
            uppercase text-xs md:text-sm"
          >
            Rating 5.0 on Clutch
          </button>

        </div>

        {/* Card 2 */}
        <div className="relative flex items-center justify-center rounded-xl w-full sm:w-1/2 h-[40vh] md:h-full bg-[#011815]">

          <img
            className="w-20 md:w-28 rounded-full"
            src="https://ochi.design/wp-content/uploads/2022/04/logo003.png"
            alt=""
          />

          <button
            className="absolute px-4 py-1 border-2 rounded-full 
            left-6 bottom-6 text-[#CDEA68] border-[#CDEA68] 
            uppercase text-xs md:text-sm"
          >
            Business Bootcamp Alumni
          </button>

        </div>

      </div>

    </div>
  );
};

export default Cards;