import logosymbol from "../../assets/images/logo-symbol.png";
import strategyIcon from "../../assets/images/card.png";
import brandingIcon from "../../assets/images/card1.png";
import interactiveIcon from "../../assets/images/card2.png";
import communicateIcon from "../../assets/images/card3.png";
import logosymbol1 from "../../assets/images/logosymbol.png";
import phone from "../../assets/images/phone.png";
import line1 from "../../assets/images/line1.png";


const SERVICES = [
  {
    label: "Strategy",
    circleBg: "#CDEAFB",
    icon: <img src={strategyIcon} alt="Strategy" className="w-6 h-6 sm:w-7 sm:h-7 object-contain" />,
  },
  {
    label: "Branding",
    active: true,
    innerBg: "#8F87F0",
    icon: <img src={brandingIcon} alt="Branding" className="w-6 h-6 sm:w-7 sm:h-7 object-contain" />,
  },
  {
    label: "Interactive",
    circleBg: "#F6AE63",
    icon: <img src={interactiveIcon} alt="Interactive" className="w-6 h-6 sm:w-7 sm:h-7 object-contain" />,
  },
  {
    label: "Communicate",
    circleBg: "#F4A0BE",
    icon: <img src={communicateIcon} alt="Communicate" className="w-6 h-6 sm:w-7 sm:h-7 object-contain" />,
  },
];



function ServiceCard({ service }) {

  if (service.active) {

    return (
      <div className="flex flex-col items-center">

        <div className="relative -mt-10 sm:-mt-16 w-[120px] sm:w-[150px] rounded-[2rem] bg-brand-purple shadow-xl shadow-brand-purple/20 flex flex-col items-center pt-5 sm:pt-6 pb-6 gap-10 sm:gap-14">

          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: service.innerBg }}>
            {service.icon}
          </div>


          <p className="text-white font-semibold text-sm sm:text-base text-center">
            {service.label}
          </p>


        </div>

      </div>
    );

  }



  return (
    <div className="flex flex-col items-center">


      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center shadow-md shrink-0" style={{ backgroundColor: service.circleBg }}>
        {service.icon}
      </div>


      <p className="mt-4 sm:mt-5 font-semibold text-brand-purple text-sm sm:text-base text-center">
        {service.label}
      </p>


    </div>
  );

}




export default function WhatWeDo() {

  return (

    <section id="services" className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-14 overflow-hidden">

      <img src={line1} alt="line" className=" lg:block absolute left-[18%] top-0 w-[550px] xl:w-[650px] opacity-70 pointer-events-none select-none" />

      {/* Header */}

      <div className="flex items-center justify-between mb-10">


        <div className="flex items-center gap-3 text-sm sm:text-base text-brand-purple font-medium">


          <span className="w-8 h-8 rounded-xl bg-brand-purple flex items-center justify-center text-white shrink-0">

            <img src={logosymbol} alt="folio logo" className="w-5 h-5 object-contain" />

          </span>


          <span className="text-brand-dark/40">
            02.
          </span>

          What We Do


        </div>



        <div className="flex items-center gap-3">

          <button aria-label="Previous" className="w-10 h-10 sm:w-11 h-11 rounded-full border border-brand-dark/10 flex items-center justify-center hover:bg-brand-dark/5 transition">
            ←
          </button>


          <button aria-label="Next" className="w-10 h-10 sm:w-11 h-11 rounded-full bg-brand-purple text-white flex items-center justify-center hover:bg-brand-purple-dark transition">
            →
          </button>


        </div>


      </div>



      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-dark max-w-2xl leading-tight">
        We Make Designs that Lead and Inspire.
      </h2>
      {/* Services Card */}

      <div className="mt-12 sm:mt-16 bg-white rounded-[2rem] shadow-sm px-5 sm:px-8 md:px-12 pt-10 sm:pt-14 pb-10">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6">

          {SERVICES.map((service) => (
            <ServiceCard key={service.label} service={service} />
          ))}

        </div>

      </div>




      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mt-20 sm:mt-24">


        <div className="relative flex justify-center items-center w-full h-[320px] sm:h-[420px] lg:h-[500px]">


          <div className="absolute  w-[160px] h-[160px] ml-8  lg:ml-0 rounded-full bg-[#F9D8E4]">
          </div>


          <img
            src={phone}
            alt="Phone"
            className="relative ml-72  z-10  w-[520px] xl:w-[600px] max-w-none object-contain"
          />


        </div>


        <div className="w-full flex flex-col items-center lg:items-start text-center lg:text-left">


          <div className="flex items-center gap-4">


            <img
              src={logosymbol1}
              alt="Logo"
              className="hidden sm:block w-8 sm:w-10"
            />


            <span className="text-gray-500 text-lg text-center md:text-start  ">
              03
            </span>


            <h2 className="font-semibold text-black text-sm sm:text-base">
              Achievement
            </h2>


          </div>


          <div className="mt-6">


            <h1 className="text-xl sm:text-2xl lg:text-3xl font-semibold leading-relaxed text-[#232340]">
              A design team building a curated marketplace for UI designers.
            </h1>



            <h2 className="mt-6 sm:mt-8 text-7xl sm:text-8xl lg:text-[150px] text-[#5468E7] font-bold leading-none">
              68
            </h2>



            <p className="mt-4 text-base sm:text-lg text-[#606060]">
              😎 Successful Projects
            </p>


          </div>


        </div>


      </div>



      <div className="flex sm:hidden items-center justify-center gap-2 mt-8">

        <span className="w-4 h-1.5 rounded-full bg-brand-purple"></span>

        <span className="w-1.5 h-1.5 rounded-full bg-brand-dark/15"></span>

      </div>


    </section>

  );

}