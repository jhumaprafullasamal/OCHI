import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Loader = ({ finishLoading }) => {

  const words = ["WE", "CREATE", "EYE-OPENING", "PRESENTATIONS"];
  const [index, setIndex] = useState(0);

  useEffect(() => {

    if (index === words.length) {
      setTimeout(() => {
        finishLoading();
      }, 600);
      return;
    }

    const timer = setTimeout(() => {
      setIndex((prev) => prev + 1);
    }, 600);

    return () => clearTimeout(timer);

  }, [index]);

  return (

    <motion.div
      className="fixed inset-0 z-[999] bg-zinc-900 flex items-center justify-center text-white"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >

      <div className="text-[8vw] font-bold uppercase tracking-tight">

        <AnimatePresence mode="wait">

          {index < words.length && (
            <motion.h1
              key={words[index]}
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -80, opacity: 0 }}
              transition={{ duration: 0.6 }}
            >
              {words[index]}
            </motion.h1>
          )}

        </AnimatePresence>

      </div>

    </motion.div>

  );

};

export default Loader;