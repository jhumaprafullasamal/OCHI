import React from 'react'
import { motion } from 'framer-motion'

const Marquee = () => {
  return (
    <div id="services" data-scroll  data-scroll-speed='-.1' className="w-full py-20 bg-[#004D43] rounded-t-xl ">
      <div className="text border-t-2 border-b-2 border-zinc-300 flex whitespace-nowrap overflow-hidden">
        
        <motion.h1
          initial={{ x: 0 }}
          animate={{ x: "-100%" }}
          transition={{ ease: "linear", repeat: Infinity, duration: 10 }}
          className="text-[20vw] leading-none pb-2 uppercase tracking-tight font-founders font-bold flex items-center pr-9"
        >
          WE ARE OCHI 
        </motion.h1>

        <motion.h1
          initial={{ x: 0 }}
          animate={{ x: "-100%" }}
          transition={{ ease: "linear", repeat: Infinity, duration: 10 }}
          className="text-[20vw] leading-none pb-2 uppercase tracking-tight font-founders font-bold flex items-center"
        >
          WE ARE OCHI
        </motion.h1>

      </div>
    </div>
  )
}

export default Marquee
