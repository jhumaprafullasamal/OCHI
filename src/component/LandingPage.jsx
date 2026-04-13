import { motion } from "framer-motion";
import React from "react";

const LandingPage = () => {
  return (
    <div id="home" className="w-full min-h-screen bg-zinc-900 text-white pt-8">

      {/* Heading */}
      <div className="textstructure mt-32 px-12">

        {["We create", "Eye-opening", "presentations"].map((item, index) => {

          return (

            <div key={index} className="masker overflow-hidden">

              <div className="flex items-center">

                {/* Red animated block */}

                {index === 1 && (

                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "8vw" }}
                    transition={{
                      ease: [0.76, 0, 0.24, 1],
                      duration: 1
                    }}
                    className="h-[5.5vw] mr-3 rounded-md bg-red-500"
                  />

                )}

                <h1
                  className="uppercase text-[8vw] leading-[7vw] 
                  tracking-tight font-bold"
                >
                  {item}
                </h1>

              </div>

            </div>

          );
        })}

      </div>


      {/* Bottom section */}

      <div className="border-t border-zinc-700 mt-20 py-6">

        <div className="flex flex-col md:flex-row gap-6 md:gap-0 justify-between items-start md:items-center px-12 text-sm md:text-base">

          <p>Presentation and storytelling agency</p>

          <p>For innovation teams and global brands</p>

          {/* Button */}

          <div className="flex items-center gap-3">

            <button
              className="px-6 py-2 border border-zinc-500
              rounded-full uppercase text-sm hover:bg-white
              hover:text-black transition"
            >
              Start the project
            </button>

            <div
              className="w-10 h-10 border border-zinc-500
              rounded-full flex items-center justify-center"
            >
              <i className="ri-arrow-right-up-line"></i>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default LandingPage;