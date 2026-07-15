import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";

import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import WhatWeAre from "./components/WhatWeAre/WhatWeAre";
import WhatWeDo from "./components/WhatWeDo/WhatWeDo";
import Partnerships from "./components/Partnerships/Partnerships";
import JoinTeam from "./components/JoinTeam/JoinTeam";
import Jobs from "./components/Jobs/Jobs";
import Footer from "./components/Footer/Footer";

import CaseStudy from "./pages/CaseStudy";

import pathImg from "./assets/images/Path.svg";


function ScrollToHash() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 50);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  return null;
}


function Home() {
  return (
    <div className="bg-brand-cream text-brand-dark overflow-x-hidden">

      <div className="relative overflow-hidden">
        <img
          src={pathImg}
          alt=""
          className="
            absolute
            -top-24
            left-1/2
            -translate-x-1/2
            w-[1200px]
            opacity-100
            z-0
            pointer-events-none
            select-none
          "
        />

        <div className="relative z-10">
          <Navbar />
          <Hero />
        
        </div>
      </div>

      <main>
        <WhatWeAre id="about" />
        <WhatWeDo id="services" />
        <Partnerships id="work" />
        <JoinTeam />
        <Jobs id="jobs" />
      </main>

      <Footer />
    </div>
  );
}


function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />
      <Routes>

        <Route path="/" element={<Home />} />

         <Route path="/case-study" element={<CaseStudy />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;