import React from "react";
import footericon from "../../assets/images/footericon.png";
import rect from "../../assets/images/rect.png";
import line1 from "../../assets/images/line1.png";
import logosymbol1 from "../../assets/images/logosymbol1.png";
import message from "../../assets/images/message.png";
import logosymbol from "../../assets/images/logosymbol.png";

function Footer() {
    return (
        <section
            id="footer"
            className="max-w-[1296px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12"
        >
            {/* Rectangle Container */}
            <div
                className="
    relative
    w-full

    min-h-[600px]
    sm:min-h-[700px]
    md:min-h-[800px]
    lg:min-h-[720px]

    rounded-[20px]
    sm:rounded-[24px]
    md:rounded-[28px]
    lg:rounded-[32px]

    bg-cover
    bg-center
    bg-no-repeat

    px-5
    py-6

    sm:px-8
    sm:py-8

    md:px-10
    md:py-10

    lg:px-16
    lg:py-14
  "
                style={{ backgroundImage: `url(${rect})` }}
            >
                {/* Background Line */}
                <img
                    src={line1}
                    alt="line"
                    className="
    absolute
    top-0
    left-1/2
    -translate-x-1/2

    w-[85%]
    sm:w-[75%]
    md:w-[65%]
    lg:w-[60%]

    h-auto
    opacity-40
    pointer-events-none
    select-none
    z-0
  "
                />

                {/* All Content Goes Inside */}
                <div
                    className="
    absolute
    inset-0

    flex
    flex-col
    justify-between

    px-5
    py-5

    sm:px-8
    sm:py-8

    md:px-10
    md:py-10

    lg:px-16
    lg:py-14
  "
                >

                    {/* Top */}
                    <div className="flex flex-col items-center">

                        <img
                            src={logosymbol1}
                            alt="Logo"
                            className="
        w-5
        sm:w-6
        md:w-8
        lg:w-10
      "
                        />

                        <p
                            className="
        mt-2
        sm:mt-3
        md:mt-3
        lg:mt-4

        text-white

        text-xs
        sm:text-sm
        md:text-base
        lg:text-lg
      "
                        >
                            👋 Say hello
                        </p>

                        <h2
                            className="
        mt-4
        sm:mt-5
        md:mt-6
        lg:mt-6

        max-w-4xl

        text-center
        text-white
        font-bold

        text-lg
        sm:text-2xl
        md:text-4xl
        lg:text-5xl

        leading-snug
      "
                        >
                            A design team building a curated marketplace for UI designers.
                        </h2>

                    </div>

                    {/* Bottom */}
                    <div
                        className="
      mt-4

      flex
      flex-col
      md:flex-row

      items-center
      justify-between

      gap-8
      sm:gap-9
      md:gap-10
      lg:gap-10
    "
                    >

                        {/* Left */}
                        <h3
                            className="
        text-white
        font-bold

        text-xl
        sm:text-2xl
        md:text-4xl
        lg:text-5xl

        text-center
        md:text-left
      "
                        >
                            Let's talk <br />
                            about your <br />
                            next project
                        </h3>

                        {/* Right */}
                        <div
                            className="
        flex
        flex-col

        items-center
        md:items-start
      "
                        >

                            {/* Green Icon */}
                            <div
                                className="
          w-14
          h-14

          sm:w-16
          sm:h-16

          md:w-20
          md:h-20

          lg:w-20
          lg:h-20

          mb-4
          sm:mb-5
        "
                            >
                                <img src={message} alt="" />
                            </div>

                            <p
                                className="
          text-white

          text-sm
          sm:text-base
          md:text-lg
          lg:text-xl

          text-center
          md:text-left
        "
                            >
                                Invest in your designs <br />
                                today!
                            </p>

                            <button
                                className="
          mt-4
          sm:mt-5
          md:mt-6
          lg:mt-6

          w-10
          h-10

          sm:w-11
          sm:h-11

          md:w-12
          md:h-12

          lg:w-12
          lg:h-12

          rounded-full
          border
          border-white

          flex
          items-center
          justify-center

          text-white
          text-lg
          sm:text-xl
          md:text-2xl
          lg:text-2xl
        "
                            >
                                →
                            </button>

                        </div>

                    </div>

                </div>
            </div>

            <div className="flex relative flex-col items-center text-center">
                <img
                    src={line1}
                    alt="line"
                    className="
      absolute
      top-1/2
      left-1/2
      -translate-x-1/2
      -translate-y-1/2

      w-[95%]
      sm:w-[85%]
      md:w-[75%]
      lg:w-[60%]

      opacity-20
      pointer-events-none
      z-0
    "
                />
                {/* Logo Row */}
                <div className="flex items-center mt-8 sm:mt-9 md:mt-10 lg:mt-10 gap-2">

                    <img
                        src={logosymbol}
                        alt="Logo"
                        className="w-7 sm:w-9 md:w-10 lg:w-12 h-auto"
                    />

                    <h1 className="font-bold text-lg sm:text-xl md:text-2xl lg:text-3xl">
                        folio
                    </h1>

                    <div className="w-2 h-2 mt-3 bg-blue-600"></div>

                </div>

                {/* Paragraph */}
                <p
                    className="
      mt-5
      sm:mt-6
      md:mt-6
      lg:mt-6

      max-w-2xl
      text-center
      text-gray-500

      text-xs
      sm:text-sm
      md:text-base
      lg:text-base

      leading-6
      sm:leading-7
    "
                >
                    Agency is a full-service agency, busy designing and building
                    beautiful digital products, brands, and experiences.
                </p>

                {/* Menu */}
                <ul
                    className="
      mt-6
      sm:mt-7
      md:mt-8
      lg:mt-8

      flex
      flex-wrap
      justify-center

      gap-4
      sm:gap-6
      md:gap-8
      lg:gap-10

      text-sm
      sm:text-base
      md:text-base
      lg:text-lg

      font-medium
    "
                >
                    <li>
                        <a href="#about" className="hover:text-blue-500">
                            About
                        </a>
                    </li>

                    <li>
                        <a href="#works" className="hover:text-blue-500">
                            Works
                        </a>
                    </li>

                    <li>
                        <a href="#services" className="hover:text-blue-500">
                            Services
                        </a>
                    </li>

                    <li>
                        <a href="#jobs" className="hover:text-blue-500">
                            Jobs
                        </a>
                    </li>
                </ul>

            </div>


            {/* Bottom Footer */}
            <div
                className="
    mt-12
    sm:mt-14
    md:mt-16
    lg:mt-16

    pt-6
    sm:pt-7
    md:pt-8
    lg:pt-8

    border-t border-gray-300

    flex
    flex-col
    md:flex-row

    items-center
    justify-between

    gap-5
    sm:gap-6
    md:gap-6
    lg:gap-6
  "
            >

                {/* Copyright */}
                <p
                    className="
      text-[#232340]

      text-xs
      sm:text-sm
      md:text-base
      lg:text-base
    "
                >
                    © 2020, UI8 LLC.
                </p>

                {/* Follow Us */}
                <div
                    className="
      flex
      items-center

      gap-4
      sm:gap-5
      md:gap-5
      lg:gap-5
    "
                >
                    <a

                        href="#"
                        className="
        text-[#232340]
        hover:text-[#5468E7]

        text-sm
        sm:text-base
        md:text-base
        lg:text-base

        font-medium
        duration-300
      "
                    >
                        Follow us
                    </a>

                    <img
                        src={footericon}
                        alt="Social Icons"
                        className="
        w-[100px]
        sm:w-[120px]
        md:w-[140px]
        lg:w-[160px]

        h-auto
      "
                    />

                </div>

            </div>

        </section>
    );
}

export default Footer;