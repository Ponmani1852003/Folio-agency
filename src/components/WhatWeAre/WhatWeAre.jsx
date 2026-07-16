import Button from "../common/Button/Button";
import illustration from "../../assets/images/what-we-are.png";
import bgShape from "../../assets/images/shape 1.svg";
import bluePath from "../../assets/images/Path (2).svg";
import { ArrowLeft } from "lucide-react";
import arrow from "../../assets/images/arrow.png";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";

export default function WhatWeAre() {

  return (
    <section id="about" className="relative bg-[#232347] text-white rounded-[24px] sm:rounded-[32px] mx-3 sm:mx-5 lg:mx-8 my-8 sm:my-10 overflow-hidden">


      {/* Background Shape */}
      <img
        src={bgShape}
        alt=""
        className="absolute -top-10 sm:-top-20 right-0 w-[350px] sm:w-[500px] lg:w-[650px] max-w-none z-0 pointer-events-none"
      />


      {/* Blue Path */}
      <img
        src={bluePath}
        alt=""
        className="absolute left-0 top-20 sm:top-10 w-[500px] sm:w-[700px] lg:w-[900px] max-w-none z-0 pointer-events-none"
      />



      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-12 sm:py-16 lg:py-20">



        {/* Top Header */}
        <div className="flex items-center justify-between">


          <div className="flex items-center gap-3 sm:gap-4">

            <span className="text-white/30 text-sm sm:text-base">
              01
            </span>


            <span className="text-sm sm:text-base">
              Who We Are
            </span>


          </div>



          {/* Navigation Buttons */}
          <div className="flex items-center gap-3">

            <button className="w-10 h-10 sm:w-12 sm:h-12 rounded-full text-white text-xl flex items-center justify-center">
              <FaArrowLeft />
            </button>


            <button className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-blue-500 text-xl text-white flex items-center justify-center">
              <FaArrowRight />
            </button>


          </div>


        </div>
        {/* Main Heading */}
        <h2 className="mt-8 sm:mt-10 text-3xl sm:text-5xl lg:text-6xl font-semibold leading-tight max-w-3xl text-center lg:text-start">
          We Make Designs that Lead and Inspire.
        </h2>



        {/* Timeline + Image */}
        <div className="grid grid-cols-1 lg:grid-cols-[90px_1fr] mt-12 sm:mt-16 gap-8 lg:gap-10">


          {/* Timeline */}
          <div className="hidden lg:flex flex-col justify-between h-[420px] text-white/40">


            <span>
              2017
            </span>


            <span>
              2018
            </span>


            <span>
              2019
            </span>



            <div className="flex items-center gap-3">

              <span className="text-white">
                2020
              </span>


              <div className="h-px w-14 bg-white"></div>


              <div className="w-2 h-2 rounded-full bg-white"></div>


            </div>



            <span>
              2021
            </span>


          </div>




          {/* Main Image */}
          <div className="flex justify-center">


            <img
              src={illustration}
              alt="Design team"
              className="w-full max-w-5xl rounded-[24px] sm:rounded-[30px] object-cover"
            />


          </div>


        </div>
        {/* Bottom Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 mt-12 sm:mt-16 items-start">


          {/* Left Line */}
          <div className="hidden lg:flex items-start justify-start">

            <div className="w-px h-20 bg-white"></div>

          </div>



          {/* Center Content */}
          {/* Center Content */}
          <div className="md:col-span-2 lg:col-span-1  flex flex-col  items-center lg:items-start">

            <h3 className="text-2xl sm:text-3xl font-medium leading-snug text-center md:text-start">
              A design team building a curated marketplace for UI designers.
            </h3>

            <p className="text-white/50 mt-5 text-base sm:text-lg leading-8 text-center md:text-start">
              4,404 curated design resources to energize your creative workflow.
              We're a growing family of 334,531 designers and makers from around
              the world.
            </p>

            <Button
              as="a"
              href="#contact"
              variant="primary"
              className="mt-8 px-8 py-4 rounded-xl"
            >
              Contact Us
            </Button>

          </div>




          {/* Right Number */}
          <div className="text-left md:text-right mt-5 md:mt-0">


            <h2 className="text-6xl sm:text-7xl lg:text-8xl font-bold leading-none text-center md:text-end">
              28
            </h2>



            <p className="mt-3 text-white/70 text-base sm:text-lg text-center md:text-end">
              Biggest Branding
            </p>


          </div>



        </div>


      </div>

    </section>

  );

}