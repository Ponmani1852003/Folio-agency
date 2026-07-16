import { HiOutlineArrowRight } from "react-icons/hi";
import { useNavigate } from "react-router-dom";
import { Link } from 'react-router-dom'
import logosymbol from "../../assets/images/logosymbol.png";
import female from "../../assets/images/female.png";
import line1 from "../../assets/images/line1.png";
import ben2 from "../../assets/images/ben2.png";
import ben3d from "../../assets/images/job1.png";
import ben3 from "../../assets/images/ben3.png";
import male from "../../assets/images/male.png";


const Partnerships = () => {

  const navigate = useNavigate();


  return (
    <section id="work" className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-12 sm:py-16 lg:py-20">


      {/* Header Section */}
      <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10 items-center">


        {/* Logo */}
        <div className="hidden lg:flex justify-start">
          <img src={logosymbol} alt="" className="w-10 lg:w-12" />
        </div>


        {/* Content */}
        <div className="lg:col-span-1 text-center lg:text-left">

          <span className="text-[#5468E7] text-sm sm:text-base font-semibold">
            02. Famous Projects
          </span>


          <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-[#232340] leading-tight">
            Our Partnerships.
          </h1>


          <p className="mt-5 text-base sm:text-lg text-[#606060] leading-8 lg:max-w-md ">
            Agency is a full-service agency, busy designing and building beautiful digital products, brands, and experiences.
          </p>

        </div>



        {/* Desktop Contact Button */}
        <div className="hidden lg:flex justify-end">

          <button className="bg-[#5468E7] rounded-2xl w-[150px] h-[64px] text-white font-medium shadow-lg hover:scale-105 transition">
            Contact us
          </button>

        </div>


      </div>



      {/* Mobile Contact Button */}
      <div className="flex justify-center lg:hidden mt-8">

        <button className="bg-[#5468E7] rounded-2xl w-[150px] h-[60px] text-white font-medium shadow-lg">
          Contact us
        </button>

      </div>



      {/* Featured Project */}
      <div className="mt-16 lg:mt-24 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center">


        {/* Text */}
        <div className="text-center md:text-left">

          <p className="text-[#5468E7] uppercase tracking-[2px] text-sm sm:text-base font-semibold">
            Featured Project
          </p>


          <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold text-[#232340] leading-tight">
            Sapiens: The Free Character Builder App
          </h2>


          <p className="mt-6 text-base sm:text-lg lg:text-xl text-[#606060] leading-8 max-w-md mx-auto lg:mx-0 text-center md:text-left">
            Beautiful library of modular, component-based character illustrations free to use for all your personal or client projects.
          </p>

        </div>



        {/* Image Card */}
        <div className="flex justify-center md:justify-end">

          <div className="relative bg-[#CFE8FF] rounded-[32px] w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] md:w-[400px] md:h-[400px] lg:w-[480px] lg:h-[480px] flex items-end justify-center overflow-visible">

            <Link to="/case-study">
              <img
                src={female}
                alt="Female"
                onClick={() => navigate("/case-study")}
                className="cursor-pointer w-[220px] sm:w-[270px] md:w-[320px] lg:w-[400px] h-auto"
              />

            </Link>
            <button onClick={() => navigate("/case-study")} className="absolute -right-5 sm:-right-8 top-1/2 -translate-y-1/2 w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-[#5468E7] shadow-lg flex items-center justify-center">
              <Link to="/case-study">
                <HiOutlineArrowRight size={26} className="text-[#232340]" />
              </Link>
            </button>


          </div>

        </div>


      </div>
      {/* Bento Vol.2 */}
      <div className="mt-20 lg:mt-28 flex justify-end">

        <div className="w-full lg:w-[480px] text-center lg:text-left ">


          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#232340]">
            Bento Vol. 2
          </h2>



          <div className="relative mt-8 bg-[#E8BEFF] rounded-[32px] w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] md:w-[400px] md:h-[400px] lg:w-[480px] lg:h-[480px] flex items-center justify-center mx-auto lg:mx-0">

            <Link to="/case-study">
              <img
                src={ben2}
                alt="Bento Vol.2"
                onClick={() => navigate("/case-study")}
                className="cursor-pointer w-[220px] sm:w-[280px] md:w-[340px] lg:w-[420px] h-auto"
              />

            </Link>

            <button
              onClick={() => navigate("/case-study")}
              className="absolute -right-5 sm:-right-8 top-1/2 -translate-y-1/2 w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white shadow-lg flex items-center justify-center"
            >

              <Link to="/case-study">
                <HiOutlineArrowRight size={26} className="text-[#232340]" />
              </Link>

            </button>


          </div>



          <p className="mt-8 text-base sm:text-lg text-[#606060] leading-8 max-w-md mx-auto lg:mx-0 text-center lg:text-left">
            Agency is a full-service agency, busy designing and building beautiful digital products, brands, and experiences.
          </p>



        </div>


      </div>
      {/* Bento 3D Illustration */}
      <div className="relative mt-20 lg:mt-28 flex justify-start text-center lg:text-left">


        <div className="w-full lg:w-[480px]">


          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#232340]">
            Bento 3D Illustration
          </h2>



          <div className="relative mt-8 bg-[#FFCE79] rounded-[32px] w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] md:w-[400px] md:h-[400px] lg:w-[480px] lg:h-[480px] flex items-center justify-center mx-auto lg:mx-0">
            <Link to="/case-study">

              <img
                src={ben3d}
                alt="Bento 3D"
                onClick={() => navigate("/case-study")}
                className="cursor-pointer w-[220px] sm:w-[270px] md:w-[340px] lg:w-[400px] h-auto"
              />
            </Link>



            <button
              onClick={() => navigate("/case-study")}
              className="absolute -right-5 sm:-right-8 top-1/2 -translate-y-1/2 w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white shadow-lg flex items-center justify-center"
            >
              <Link to="/case-study">
                <HiOutlineArrowRight size={26} className="text-[#232340]" />
              </Link>

            </button>


          </div>



          <p className="mt-8 text-base sm:text-lg text-[#606060] leading-8 max-w-md mx-auto lg:mx-0 text-center lg:text-left">
            Agency is a full-service agency, busy designing and building beautiful digital products, brands, and experiences.
          </p>



        </div>



        {/* Background Line */}
        <img
          src={line1}
          alt="line"
          className="hidden lg:block absolute left-[560px] top-[220px] w-[300px] xl:w-[380px] h-[300px] xl:h-[350px] pointer-events-none"
        />


      </div>
      {/* Bento Vol.3 */}
      <div className="mt-20 lg:mt-28 flex justify-end text-center lg:text-left">

        <div className="w-full lg:w-[480px]">


          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#232340]">
            Bento Vol. 3
          </h2>



          <div className="relative mt-8 bg-[#D1ECFD] rounded-[32px] w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] md:w-[400px] md:h-[400px] lg:w-[480px] lg:h-[480px] flex items-center justify-center mx-auto lg:mx-0">


            <img
              src={ben3}
              alt="Bento Vol.3"
              onClick={() => navigate("/case-study")}
              className="cursor-pointer w-[220px] sm:w-[270px] md:w-[340px] lg:w-[400px] h-auto"
            />



            <button
              onClick={() => navigate("/case-study")}
              className="absolute -right-5 sm:-right-8 top-1/2 -translate-y-1/2 w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white shadow-lg flex items-center justify-center"
            >

              <HiOutlineArrowRight size={26} className="text-[#232340]" />

            </button>


          </div>



          <p className="mt-8 text-base sm:text-lg text-[#606060] leading-8 max-w-md mx-auto lg:mx-0 text-center lg:text-left">
            Agency is a full-service agency, busy designing and building beautiful digital products, brands, and experiences.
          </p>


        </div>

      </div>




      {/* Sapiens Man */}
      <div className="mt-20 lg:mt-28 flex justify-start text-center lg:text-left">

        <div className="w-full lg:w-[480px]">


          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#232340]">
            Sapiens: Man
          </h2>



          <div className="relative mt-8 bg-[#FFADD0] rounded-[32px] w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] md:w-[400px] md:h-[400px] lg:w-[480px] lg:h-[480px] flex items-center justify-center mx-auto lg:mx-0">


            <img
              src={male}
              alt="Sapiens Man"
              onClick={() => navigate("/case-study")}
              className="cursor-pointer w-[220px] sm:w-[270px] md:w-[340px] lg:w-[400px] h-auto"
            />



            <button
              onClick={() => navigate("/case-study")}
              className="absolute -right-5 sm:-right-8 top-[50%] -translate-y-1/2 w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white shadow-lg flex items-center justify-center"
            >

              <HiOutlineArrowRight size={26} className="text-[#232340]" />

            </button>


          </div>



          <p className="mt-8 text-base sm:text-lg text-[#606060] leading-8 max-w-md mx-auto lg:mx-0 text-center lg:text-left">
            Agency is a full-service agency, busy designing and building beautiful digital products, brands, and experiences.
          </p>


        </div>


      </div>


    </section>
  );
};


export default Partnerships;