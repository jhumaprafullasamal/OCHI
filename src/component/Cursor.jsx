import { useEffect, useRef } from "react";
import gsap from "gsap";

const Cursor = () => {

  const cursorRef = useRef(null);

  useEffect(() => {

    const moveCursor = (e) => {

      gsap.to(cursorRef.current,{
        x:e.clientX,
        y:e.clientY,
        duration:0.2
      })

    }

    window.addEventListener("mousemove",moveCursor)

  },[])

  return (
    <div
      ref={cursorRef}
      className="fixed w-6 h-6 bg-white rounded-full pointer-events-none z-[999]"
    />
  );
};

export default Cursor;