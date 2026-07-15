import React from "react";
import logosymbol from "../../assets/images/logosymbol.png";
import line1 from "../../assets/images/line1.png";
import { HiOutlineArrowRight } from "react-icons/hi";
import ben3d from "../../assets/images/job1.png";

function Jobs() {
    return (
        <section id="jobs" className="relative max-w-[1296px] mx-auto px-5 sm:px-6 md:px-8 lg:px-12 mb-20 pt-20 sm:pt-24 lg:pt-28 overflow-hidden">

            {/* Background Line */}
            <img src={line1} alt="line" className=" lg:block absolute left-[18%] top-0 w-[550px] xl:w-[650px] opacity-70 pointer-events-none select-none" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 md:gap-16 lg:gap-20 items-start">

                {/* LEFT SIDE */}
                <div className="relative z-10 flex flex-col items-center lg:items-start text-center lg:text-left">

                    {/* Top Label */}
                    <div className="flex items-center gap-3 sm:gap-5">

                        <img src={logosymbol} alt="" className="w-7 sm:w-8" />

                        <span className="text-[#5468E7] font-semibold text-sm sm:text-base">
                            06.
                        </span>

                        <p className="text-[#5468E7] font-semibold text-sm sm:text-base">
                            We are hiring
                        </p>

                    </div>


                    {/* Heading */}
                    <h1 className="mt-8 sm:mt-10 text-[48px] sm:text-[64px] md:text-[80px] lg:text-[100px] xl:text-[110px] font-bold leading-[0.95] text-[#232340]">
                        Jobs
                    </h1>


                    {/* Description */}
                    <p className="mt-6 sm:mt-8 lg:mt-10 text-[#606060] text-base sm:text-lg lg:text-xl leading-8 lg:leading-10 max-w-[420px]">
                        Agency is a full-service agency, busy designing and building beautiful digital products, brands, and experiences.
                    </p>


                    {/* Available Jobs */}
                    <div className="flex items-center gap-4 sm:gap-5 mt-10 sm:mt-12 lg:mt-16">

                        <button className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full bg-[#C996E8] flex items-center justify-center">
                            <HiOutlineArrowRight size={26} className="text-white sm:w-7 sm:h-7" />
                        </button>

                        <p className="text-[#606060] text-lg sm:text-xl font-semibold leading-7">
                            Available <br />
                            jobs
                        </p>

                    </div>

                </div>


                {/* RIGHT SIDE */}
                <div className="flex flex-col gap-6 lg:gap-8">
                    {/* Card 1 */}
                    <div className="bg-white rounded-[28px] lg:rounded-[36px] shadow-sm px-6 sm:px-8 md:px-10 py-8 lg:py-10 min-h-[200px] lg:min-h-[220px] flex flex-col items-center lg:items-start justify-center text-center lg:text-left">
                        <div className="flex items-center gap-3 sm:gap-4 flex-wrap">

                            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#232340]">
                                Graphic Designer
                            </h2>

                            <span className="w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-[#5468E7] flex items-center justify-center text-white text-sm lg:text-base font-semibold">
                                2
                            </span>

                        </div>


                        <p className="mt-3 lg:mt-4 text-[#606060] text-base sm:text-lg lg:text-xl">
                            2 years experience
                        </p>


                        <button className="mt-6 lg:mt-8">
                            <HiOutlineArrowRight size={30} className="text-[#232340]" />
                        </button>

                    </div>



                    {/* Card 2 */}
                    <div className="bg-[#232340] rounded-[28px] lg:rounded-[36px] px-6 sm:px-8 md:px-10 py-8 lg:py-10 min-h-[200px] lg:min-h-[220px] flex flex-col items-center lg:items-start justify-center text-center lg:text-left">

                        {/* Left Content */}
                        <div className="flex-1">

                            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                                Visual Designer
                            </h2>


                            <p className="mt-3 lg:mt-4 text-[#B6B6C5] text-base sm:text-lg lg:text-xl">
                                2 years experience
                            </p>


                            <button className="mt-6 lg:mt-8">
                                <HiOutlineArrowRight size={30} className="text-white" />
                            </button>

                        </div>



                        {/* Right Image */}
                        <div className="bg-[#5468E7] rounded-[24px] lg:rounded-[28px] w-[130px] h-[130px] sm:w-[150px] sm:h-[150px] lg:w-[180px] lg:h-[180px] flex items-center justify-center shrink-0 mt-5">

                            <img src={ben3d} alt="Visual Designer" className="w-[100px] sm:w-[120px] lg:w-[150px] h-auto" />

                        </div>

                    </div>
                    {/* Card 3 */}
                    <div className="bg-white rounded-[28px] lg:rounded-[36px] shadow-sm px-6 sm:px-8 md:px-10 py-8 lg:py-10 min-h-[200px] lg:min-h-[220px] flex flex-col items-center lg:items-start justify-center text-center lg:text-left">
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#232340]">
                            Art Director
                        </h2>

                        <p className="mt-3 lg:mt-4 text-[#606060] text-base sm:text-lg lg:text-xl">
                            2 years experience
                        </p>

                        <button className="mt-6 lg:mt-8">
                            <HiOutlineArrowRight size={30} className="text-[#232340]" />
                        </button>

                    </div>



                    {/* Card 4 */}
                    <div className="bg-white rounded-[28px] lg:rounded-[36px] shadow-sm px-6 sm:px-8 md:px-10 py-8 lg:py-10 min-h-[200px] lg:min-h-[220px] flex flex-col items-center lg:items-start justify-center text-center lg:text-left">

                        <div className="flex items-center gap-3 sm:gap-4 flex-wrap">

                            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#232340]">
                                Web Designer
                            </h2>

                            <span className="w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-[#5468E7] flex items-center justify-center text-white text-sm lg:text-base font-semibold">
                                6
                            </span>

                        </div>


                        <p className="mt-3 lg:mt-4 text-[#606060] text-base sm:text-lg lg:text-xl">
                            2 years experience
                        </p>


                        <button className="mt-6 lg:mt-8">
                            <HiOutlineArrowRight size={30} className="text-[#232340]" />
                        </button>

                    </div>


                </div>

            </div>

        </section>
    );
}

export default Jobs;