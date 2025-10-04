import React from 'react';
import Navbar from "./Navbar";
import Home from "./Home";
import Features from "./Features";
import HowItWorks from "./HowItWorks";
import Pricing from "./Pricing";
import FaqSectionBootstrap from "./sections/FaqSectionBootstrap.jsx";
import Downloads from "./Downloads";
import Footer from "./Footer";
import { Reveal } from "./Reveal";
import AuroraBlob from "./AuroraBlob";

const MainLayout = () => {
  return (
    <>
      <Navbar />
      <main>
        <Home />
        <Reveal>
          <Features />
        </Reveal>
        <Reveal>
          <HowItWorks />
        </Reveal>
        <Reveal>
          <Pricing />
        </Reveal>
        <Reveal>
          <FaqSectionBootstrap />
        </Reveal>
        <Reveal>
          <Downloads />
        </Reveal>
      </main>
      <Footer />
      
      {/* Aurora Blobs for decorative background */}
      <AuroraBlob className="absolute top-20 left-10 w-96 h-96 -z-10" />
      <AuroraBlob className="absolute top-40 right-20 w-80 h-80 -z-10" />
      <AuroraBlob className="absolute bottom-40 left-20 w-72 h-72 -z-10" />
    </>
  );
};

export default MainLayout; 