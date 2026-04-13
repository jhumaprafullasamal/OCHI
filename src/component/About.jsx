import React from "react";
import ButtonArrow from "./ButtonArrow";

const About = () => {
  return (
    <section data-scroll id="about" data-scroll-speed='-.1' className="w-full py-20 bg-[#CDEA68] px-12 rounded-t-xl text-black">

      <h1 className="font-neue text-[3.6vw]  leading-[5vw] tracking-tight">
        We craft category-defining presentations, brand identities, and digital
        experiences that drive funding, sales, and market leadership.
      </h1>
      <div className="w-full flex flex-col md:flex-row justify-between pt-8 border-t-2 mt-20 border-[rgb(88,97,55)]">

        {/* Left Title */}
        <div className="w-full md:w-1/2 mb-6 md:mb-0">
          <h1 className="text-light">What you can expect:</h1>
        </div>

        {/* Right Content */}
        <div className="w-full md:w-1/2 flex flex-col md:flex-row gap-10">

          {/* Text */}
          <div className="w-full md:w-1/2">

            <p>
              We don't just make slides. We shape strategy, storytelling, design
              scalable brand systems, and build presentations that make people
              say: "I want in!"
            </p>

            <p className="pt-4">
              Our clients make the world go round – from deep tech, aerospace
              and robotics to music festivals and Michelin-starred restaurants.
            </p>

          </div>

          {/* Social Links */}
          <div className="w-full md:w-1/2 flex flex-col md:items-start">

            <h1 className="mb-2">S:</h1>

            <a href="#" className="border-b border-[rgb(88,97,55)] w-fit">
              Instagram
            </a>

            <a href="#" className="border-b border-[rgb(88,97,55)] w-fit">
              Behance
            </a>

            <a href="#" className="border-b border-[rgb(88,97,55)] w-fit">
              Facebook
            </a>

            <a href="#" className="border-b border-[rgb(88,97,55)] w-fit">
              Linkedin
            </a>

          </div>

        </div>

      </div>
      <div className="w-full flex justify-between pt-8  border-t-2 mt-20 border-[rgb(88,97,55)]">
        <div className="w-1/2 ">
          <h1 className="text-[3vw]">How we can help:</h1>
          <ButtonArrow text="Read More"/>
        </div>
        <div className="w-1/2  ">
          <img
            className="rounded-3xl "
            src="https://ochi.design/wp-content/uploads/2022/12/PB-Front-4-1326x1101.png"
            alt=""
          />
        </div>
      </div>
    </section >
  );
};

export default About;

