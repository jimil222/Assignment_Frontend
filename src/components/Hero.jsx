import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import bgimage from "../assets/bgimage.png";
import back from "../assets/back.svg";
import next from "../assets/next.svg";
import logoispum from "../assets/logoispum.svg";
import playIcon from "../assets/play.svg";
import google from "../assets/google.svg";
import facebook from "../assets/facebook.svg";
import yt from "../assets/yt.svg";
import pin from "../assets/pint.svg";
import twitch from "../assets/twitch.svg";
import GetStartedModal from "./GetStartedModal";

const Hero = () => {
  const brands = [google, facebook, yt, pin, twitch];
  const [open, setopen] = useState(false)
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [open]);
  return (
    <section className="w-full pt-10 pb-20 bg-[#FAF7FB] relative">
      <div className="max-w-3xl mx-auto text-center px-4 mt-10 lg:mt-0">
        <h1 className="font-bold roboto text-[32px] md:text-[40px] lg:text-[50px] text-[#170F49]">
          Simplify Your Life with Our <br /> Todo App
        </h1>

        <p className="roboto text-[16px] md:text-[18px] mt-5 text-[#6F6C90]">
          Stay organized and boost your productivity with our intuitive todo website. <br />
          Experience a modern approach to task management that fits your lifestyle.
        </p>

        <div className="mt-6 flex items-center justify-center gap-4">
          <button onClick={() => setopen(true)} className="dm cursor-pointer md:w-[182px] md:h-14 px-6 py-3 bg-[#FF3E54] text-white rounded-full font-bold hover:bg-[#ff3344] transition">
            Get Started
          </button>

          <button className="dm cursor-pointer md:w-[182px] md:h-14 px-6 py-3 bg-white text-[#FF3E54] border border-[#FF3E54] rounded-full hover:bg-[#ff4b5c0d] transition">
            Learn More
          </button>
        </div>
      </div>


      <div className="flex flex-col lg:flex-row max-w-7xl mx-auto mt-20 px-6 gap-[16.48px] justify-center">

        <div className="bg-[#FF3E54] w-full lg:w-[774.51px] lg:h-[642.68px] text-white rounded-3xl px-8 md:px-12 py-10 md:py-14 flex flex-col justify-between ">

          <div>
            <p className="roboto text-[48px] md:text-[70px] lg:text-[98.87px] font-normal leading-none text-left">
              <span className="opacity-50">Organize.</span> <br />
              <span className="opacity-80">Achieve.</span> <br />
              <span className="opacity-80">Relax.</span>
            </p>

            <p className="mt-8 md:mt-10 text-white text-[16px] md:text-[18px] lg:text-[19px] opacity-80 leading-relaxed w-full md:w-[90%]">
              Turn clutter into clarity, chaos into control, and dreams into done. Bold visions into market success.
            </p>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 sm:gap-6">
            <button className="dm cursor-pointer bg-white text-black px-6 py-3 text-[14px] w-full sm:w-[178px] h-[53.96px] rounded-full font-semibold hover:bg-gray-100 transition">
              Get Started Today
            </button>

            <button className="dm cursor-pointer bg-[#FFFFFF1A] text-white px-6 py-3 text-[14px] w-full sm:w-[178px] h-[53.96px] rounded-full font-semibold hover:bg-[#ffffff4a] transition">
              Discover Features
            </button>
          </div>
        </div>


        <div className="relative w-full h-[500px] md:h-[550px] lg:w-[379.01px] lg:h-[642.68px] rounded-3xl overflow-hidden shadow-sm">

          <img loading="lazy"  src={bgimage} alt="Productivity Coach" className="w-full h-full object-cover scale-120 md:translate-y-16" />

          <div className="absolute inset-0 bg-linear-to-t from-white/78 via-transparent to-transparent"></div>
          <div className="absolute inset-0 bg-linear-to-b from-[#FF3E54]/40">
          </div>

          <div className="absolute top-6 left-0 w-full px-6 flex justify-between items-start z-10">
            <h2 className="text-[32px] md:text-[36px] lg:text-[39px] text-white leading-tight font-bold">
              <span className="opacity-50">Your Tasks.</span> <br />
              <span className="opacity-100">Our Tools.</span>
            </h2>

            <div className="flex gap-2 mt-2">
              <div className="w-[9px] h-[9px] bg-white rounded-full cursor-pointer"></div>
              <div className="w-[9px] h-[9px] bg-transparent border border-white rounded-full cursor-pointer"></div>
              <div className="w-[9px] h-[9px] bg-transparent border border-white rounded-full cursor-pointer"></div>
            </div>
          </div>

          <div className="absolute top-1/2 -translate-y-1/2 w-full flex justify-between px-4">
            <button><img loading="lazy" src={back} className="w-2.5 h-4 cursor-pointer" /></button>
            <button><img loading="lazy" src={next} className="w-2.5 h-4 cursor-pointer" /></button>
          </div>

          <div className="absolute bottom-6 left-6 text-black">
            <img loading="lazy" src={logoispum} className="w-[119px] h-[26px] mb-2" alt="logo" />

            <p className="roboto text-[18px] font-normal">Freddie Halvorson</p>
            <p className="roboto text-[13px] opacity-60">Chief Productivity Enthusiast</p>
          </div>

          <button className="cursor-pointer absolute bottom-6 right-6 text-black rounded-full w-[59.32px] h-[59.32px] flex items-center justify-center"> <img loading="lazy" src={playIcon} alt="" /> </button>
        </div>
      </div>


      <div className="max-w-4xl mx-auto mt-16 flex flex-wrap md:flex-nowrap items-center justify-center gap-12 md:gap-[130px]">
        {brands.map((logo, index) => (
          <img loading="lazy" key={index} src={logo} className="cursor-pointer w-[100px]" />
        ))}
      </div>
      <GetStartedModal open={open} onClose={() => setopen(false)} />
    </section>
  );
};

export default Hero;
