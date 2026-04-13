import { motion, useAnimate } from "framer-motion";
import React from "react";

const Featured = () => {
  const [fydeScope, animateFyde] = useAnimate();
  const [viseScope, animateVise] = useAnimate();

  const showFyde = () => {
    animateFyde("span", { y: "0%" });
    animateVise("span", { y: "100%" });
  };

  const hideFyde = () => {
    animateFyde("span", { y: "100%" });
  };

  const showVise = () => {
    animateVise("span", { y: "0%" });
    animateFyde("span", { y: "100%" });
  };

  const hideVise = () => {
    animateVise("span", { y: "100%" });
  };

  return (
    <div  id="work" className="w-full min-h-screen px-12 py-20 bg-zinc-900 text-white">
      {/* Heading */}
      <div className="border-b border-zinc-700 pb-10">
        <h1 className="text-[3.5vw] font-neue tracking-tight">
          Featured Projects
        </h1>
      </div>

      {/* Cards Wrapper */}
      <div className="relative mt-20 flex gap-10">
        {/* 🔥 CENTER TEXT – FYDE */}
        <h1
          ref={fydeScope}
          className="absolute left-1/2 top-1/2 
          -translate-x-1/2 -translate-y-1/2
          flex overflow-hidden pointer-events-none
          text-[#CDEA68] uppercase text-[7vw] leading-[6vw]
          tracking-tighter font-founders font-semibold z-10"
        >
          {"FYDE".split("").map((item, i) => (
            <motion.span
              key={i}
              initial={{ y: "100%" }}
              transition={{
                ease: [0.22, 1, 0.36, 1],
                delay: i * 0.05,
              }}
              className="inline-block"
            >
              {item}
            </motion.span>
          ))}
        </h1>

        {/* 🔥 CENTER TEXT – VISE */}
        <h1
          ref={viseScope}
          className="absolute left-1/2 top-1/2 
          -translate-x-1/2 -translate-y-1/2
          flex overflow-hidden pointer-events-none
          text-[#CDEA68] uppercase text-[7vw] leading-[6vw]
          tracking-tighter font-founders font-semibold z-10"
        >
          {"VISE".split("").map((item, i) => (
            <motion.span
              key={i}
              initial={{ y: "100%" }}
              transition={{
                duration: 0.75,
                ease: [0.22, 1, 0.36, 1],
                delay: i * 0.08,
              }}
              className="inline-block"
            >
              {item}
            </motion.span>
          ))}
        </h1>

        {/* CARD 1 – FYDE */}
        <motion.div
          onMouseEnter={showFyde}
          onMouseLeave={hideFyde}
          className="w-1/2 rounded-xl overflow-hidden"
        >
          <img
            className="w-full h-full object-cover"
            src="https://ochi.design/wp-content/uploads/2025/02/Fyde_Front-1-1326x1101.png"
            alt="FYDE"
          />
        </motion.div>

        {/* CARD 2 – VISE */}
        <motion.div
          onMouseEnter={showVise}
          onMouseLeave={hideVise}
          className="w-1/2 rounded-xl overflow-hidden"
        >
          <img
            className="w-full h-full object-cover"
            src="https://ochi.design/wp-content/uploads/2025/02/Vise_Front-1-1326x1101.png"
            alt="VISE"
          />
        </motion.div>
      </div>
    </div>
  );
};

export default Featured;
