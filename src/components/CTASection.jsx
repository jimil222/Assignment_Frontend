import React from "react";
import coverimg from "../assets/coverimg.svg";

const CTASection = () => {
  return (
    <section className="w-full py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-4">

        <div className="w-full lg:w-1/2">
          <img
            src={coverimg}
            alt="Organizing"
            className="w-[585px] h-[395px] object-cover"
          />
        </div>

        <div className="w-full lg:w-1/2">
          <h2 className="roboto font-bold text-[32px] md:text-[48px] text-[#202020] leading-tight">
            Start Organizing Your <br /> Life Today
          </h2>

          <p className="roboto font-normal text-[15px] sm:text-[16px] md:text-[18px] text-[#202020] mt-6 leading-relaxed">
            Join us now and transform your productivity with our intuitive to-do
            <span className="hidden md:inline"><br /></span>
            list platform!
          </p>


          <div className="flex gap-4 mt-10">
            <button className="dm bg-[#FF3E54] text-white 
            md:w-[104px] md:h-12
            px-6 py-3 font-normal shadow 
          hover:bg-[#ff2642] transition"
            >
              Sign Up
            </button>


            <button className="dm border border-[#FF3E54] text-black px-6 py-3 font-medium hover:bg-[#ff3e541a] transition">
              Learn More
            </button>

          </div>
        </div>

      </div>
    </section>
  );
};

export default CTASection;
