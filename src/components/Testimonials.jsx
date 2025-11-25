import React from 'react'
import rectange from '../assets/rectangle.svg'
import backbtn from "../assets/backbtn.svg"
import nextbtn from "../assets/nextbtn.svg"
import halfrect from "../assets/halfrect.svg"
import rectimg from "../assets/rectimg.svg"

const Testimonials = () => {
    return (
        <section className="w-full pt-[82px] pb-20 bg-white">

            <div className="max-w-4xl px-6 lg:px-36 mt-10 lg:mt-2 text-center lg:text-left">
                <h1 className="font-bold roboto text-[32px] md:text-[48px] text-[#0E1F51]">
                    Customer Testimonials
                </h1>
                <p className="roboto text-[16px] md:text-[18px] font-normal py-6 text-[#0E1F51]">
                    This tool has transformed my productivity and organization!
                </p>
            </div>

            <div className="
                hidden lg:flex 
                px-30 gap-40 relative
            ">
                <div className="relative w-[470px] h-[490px]">
                    <img loading='lazy' src={rectange} alt="" className="w-[590px] h-[471px]" />

                    <div className="absolute top-20 left-28 bg-white p-8 rounded-lg w-full">
                        <p className="roboto text-[26px] font-bold text-[#202020]">
                            Using this website has made my tasks so much easier!
                            I can't imagine my day without it.
                        </p>

                        <div className="flex items-center gap-6 mt-8">
                            <div className="w-7 h-7 bg-[#FF3E54] relative">
                                <div className="absolute z-10 left-4 top-1/2 -translate-y-1/2 w-[60px] h-px bg-black"></div>
                            </div>
                            <div className='px-10'>
                                <p className="roboto font-bold text-[18px] text-[#202020]">
                                    Sherri Cronin
                                </p>
                                <p className="text-sm text-black font-normal">
                                    Project Manager, TechCorp
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 mt-8">
                            <img loading='lazy' className='w-10 h-10' src={backbtn} alt="" />
                            <img loading='lazy' className='w-10 h-10' src={nextbtn} alt="" />
                        </div>
                    </div>
                </div>

                <div className="relative mt-8 w-[360px] h-[420px] flex items-center justify-center">
                    <img
                        loading='lazy'
                        src={halfrect}
                        alt="frame"
                        className="absolute inset-0 w-full h-full object-fill pointer-events-none z-20"
                    />
                    <img
                        loading='lazy'
                        src={rectimg}
                        alt="testimonial"
                        className="absolute z-10 w-[320px] h-80 object-cover"
                    />
                </div>
            </div>


            <div className="lg:hidden w-full px-6 mt-10">
                <div className="bg-white border border-gray-300 rounded-2xl p-6 shadow-md">

                    <p className="roboto text-[20px] sm:text-[22px] font-bold text-[#202020] leading-snug">
                        Using this website has made my tasks so much easier!
                        I can't imagine my day without it.
                    </p>

                    <div className="flex items-center gap-6 mt-6">
                        <div className="w-7 h-7 bg-[#FF3E54] relative">
                            <div className="absolute z-10 left-4 top-1/2 -translate-y-1/2 w-[60px] h-px bg-black"></div>
                        </div>
                        <div>
                            <p className="roboto font-bold text-[16px] text-[#202020]">
                                Sherri Cronin
                            </p>
                            <p className="text-sm text-black font-normal">
                                Project Manager, TechCorp
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 mt-6">
                        <img loading='lazy' className='w-8 h-8' src={backbtn} alt="" />
                        <img loading='lazy' className='w-8 h-8' src={nextbtn} alt="" />
                    </div>

                    <div className="w-full mt-8 flex justify-center">
                        <img
                            loading='lazy'
                            src={rectimg}
                            alt="testimonial"
                            className="w-[260px] h-[310px] object-cover rounded-xl shadow"
                        />
                    </div>

                </div>
            </div>

        </section>
    )
}

export default Testimonials
