import Button from "../common/Button/Button";
import ImagePlaceholder from "../common/ImagePlaceholder/ImagePlaceholder";
import illustration from "../../assets/images/jointeam-illustration.png";
import apply from "../../assets/images/apply.png";
import apply2 from "../../assets/images/apply2.png";
import logosymbol1 from "../../assets/images/logosymbol1.png";

export default function JoinTeam() {
  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-20">

      {/* Call To Action */}
      <div className="relative mt-24 sm:mt-32 lg:mt-40">


        {/* Left Background Card */}
        <div className="hidden lg:block absolute -left-12 xl:-left-16 top-12 w-[160px] xl:w-[180px] h-[420px] xl:h-[480px] bg-[#D8EDFB] z-0">
        </div>


        {/* Right Background Image */}
        {/* <img
          src={apply2}
          alt="Apply Background"
          className="hidden lg:block absolute right-0 xl:right-10 top-5 w-[240px] xl:w-[260px] h-[460px] xl:h-[520px] object-cover rounded-[30px] overflow-hidden z-20"
        /> */}


        {/* Main Blue Card */}
        <div className="relative bg-[#5468E7] rounded-[32px] sm:rounded-[40px] px-6 sm:px-8 md:px-12 lg:px-10 py-10 sm:py-12 lg:py-20 flex flex-col lg:flex-row items-center justify-between overflow-hidden z-10">
                  {/* Left Image */}
        <div className="flex justify-center items-center w-full lg:w-1/2">

          <img
            src={logosymbol1}
            alt="Logo"
            className="hidden md:block w-5 h-5 absolute top-10 left-10 lg:left-16"
          />


          <img
            src={apply}
            alt="Apply"
            className="w-[260px] sm:w-[330px] md:w-[420px] lg:w-[500px] xl:w-[560px] h-auto object-contain"
          />

        </div>
                {/* Right Content */}
        <div className="relative w-full lg:w-1/2 text-center lg:text-left mt-10 lg:mt-0 lg:pl-8 xl:pl-12 text-white">

          <p className="text-base sm:text-lg font-medium">
            05. Call to action
          </p>


          <h2 className="mt-5 sm:mt-6 text-3xl sm:text-4xl md:text-5xl lg:text-[48px] font-bold leading-tight">
            We Are Looking for Talented Designers
          </h2>


          <button className="mt-8 sm:mt-10 bg-white text-[#5468E7] px-8 sm:px-10 py-3 sm:py-4 rounded-xl font-semibold text-base sm:text-lg hover:scale-105 transition duration-300">
            Apply Now
          </button>

        </div>


      </div>

    </div>

  </section>
  );
}