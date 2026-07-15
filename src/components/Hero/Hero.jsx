import Button from "../common/Button/Button";
import squigglePath from "../../assets/images/Path.png";
import { HiArrowDown } from "react-icons/hi";

import bgImg from "../../assets/images/bg.png";
import macImg from "../../assets/images/Mac.png";
import gridImg from "../../assets/images/Grid.png";
import sceneImg from "../../assets/images/Scene.png";
import handLeftImg from "../../assets/images/Hand.png";
import handRightImg from "../../assets/images/Hand -1.png";
import keyboardImg from "../../assets/images/Keyboard.png";
import mouseImg from "../../assets/images/Mouse.png";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-white pt-28  sm:pt-32 md:pt-36 lg:pt-40 pb-12 md:pb-16 lg:pb-20"
    >
      {/* Top Background Path */}
      <img
        src={squigglePath}
        alt=""
        className="absolute left-1/2 -translate-x-1/2 top-0 w-[320px] sm:w-[450px] md:w-[550px] lg:w-[650px] pointer-events-none select-none z-0"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-16 lg:gap-10 min-h-[650px] lg:min-h-[720px]">
          
          {/* LEFT CONTENT */}
          <div className="text-center lg:text-left">
            <h1
              className="
                text-[40px]
                sm:text-[54px]
                md:text-[68px]
                lg:text-[82px]
                xl:text-[92px]
                leading-[1]
                font-bold
                text-[#202040]
              "
            >
              Stand Out
              <br />
              from The
              <br />
              Crowd.
            </h1>

            <p
              className="
                mt-6
                md:mt-8
                lg:mt-10
                text-[15px]
                sm:text-[16px]
                md:text-[18px]
                lg:text-[20px]
                leading-7
                md:leading-8
                lg:leading-10
                text-[#777]
                max-w-md
                sm:max-w-lg
                mx-auto
                lg:mx-0
              "
            >
              Agency is a full-service agency, busy designing and building
              beautiful digital products, brands, and experiences.
            </p>

            <Button
              as="a"
              href="#"
              variant="primary"
              className="
                mt-8
                md:mt-10
                lg:mt-12
                px-8
                sm:px-10
                lg:px-12
                py-4
                lg:py-5
                text-base
                lg:text-lg
                rounded-2xl
              "
            >
              Recent Work
            </Button>

            <div
              className="
                flex
                items-center
                justify-center
                lg:justify-start
                gap-4
                sm:gap-5
                mt-12
                md:mt-20
                lg:mt-28
              "
            >
              <div
                className="
                  w-12 h-12
                  sm:w-14 sm:h-14
                  lg:w-16 lg:h-16
                  rounded-full
                  bg-[#C78AF9]
                  flex
                  items-center
                  justify-center
                "
              >
                <HiArrowDown className="text-white text-2xl lg:text-3xl" />
              </div>

              <span className="text-lg sm:text-2xl lg:text-3xl text-gray-500">
                Scroll down
              </span>
            </div>
          </div>

          {/* RIGHT CONTENT */}
         <div className="relative flex justify-center items-center w-full mt-15 lg:mt-24">

  <img
    src={bgImg}
    alt=""
    className="absolute bottom-0 left-1/2 -translate-x-1/2 lg:left-auto lg:right-0 lg:translate-x-0 w-[300px] sm:w-[380px] md:w-[470px] lg:w-[560px] xl:w-[620px] h-auto object-contain pointer-events-none select-none z-0"
  />

  {/* Scene Wrapper */}
  <div className="relative z-10 w-[95%] sm:w-[88%] md:w-[80%] lg:w-full max-w-[650px] aspect-square mx-auto overflow-visible">

    {/* Grid */}
    <img
      src={gridImg}
      alt=""
      className="absolute top-[6%] right-[8%] w-[16%] sm:w-[14%] md:w-[18%] lg:w-[22%] h-auto pointer-events-none select-none z-10"
    />

    {/* Mac */}
    <img
      src={macImg}
      alt=""
      className="absolute top-[24%] sm:top-[24%] md:top-[23%] lg:top-[24%] left-1/2 -translate-x-1/2 w-[78%] sm:w-[75%] md:w-[76%] lg:w-[78%] h-auto object-contain pointer-events-none select-none z-20"
    />

    {/* Scene */}
    <img
      src={sceneImg}
      alt="Design Dashboard"
      className="absolute top-[10%] sm:top-[10%] md:top-[10%] lg:top-[10%] left-1/2 -translate-x-1/2 w-[78%] sm:w-[75%] md:w-[76%] lg:w-[78%] h-auto object-contain z-30"
    />

    {/* Keyboard */}
    <img
      src={keyboardImg}
      alt=""
      className="absolute bottom-[14%] left-[5%] w-[62%] sm:w-[60%] md:w-[60%] lg:w-[60%] h-auto pointer-events-none select-none z-30"
    />

    {/* Mouse */}
    <img
      src={mouseImg}
      alt=""
      className="absolute bottom-[14%] left-[72%] w-[15%] sm:w-[14%] md:w-[14%] lg:w-[15%] h-auto pointer-events-none select-none z-30"
    />

    {/* Left Hand */}
    <img
      src={handLeftImg}
      alt=""
      className="absolute bottom-[28%] left-[1%] w-[18%] sm:w-[17%] md:w-[18%] lg:w-[18%] h-auto pointer-events-none select-none z-40"
    />

    {/* Right Hand */}
    <img
      src={handRightImg}
      alt=""
      className="absolute top-[40%] right-[8%] w-[16%] sm:w-[15%] md:w-[16%] lg:w-[16%] h-auto pointer-events-none select-none z-40"
    />

  </div>
</div>
        </div>
      </div>
    </section>
  );
}