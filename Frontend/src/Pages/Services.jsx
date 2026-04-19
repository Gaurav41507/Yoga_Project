import React from "react";
import ServiceHero from "../assets/Service_Image.jpg";
import TherapyCounselingSection from "./Service_Page/Therapy";
import HealingTherapiesSection from "./Service_Page/HealingTherapiesSection";
import SpecialEducationSection from "./Service_Page/SpecialEducationSection";
import Whytrust from "./Service_Page/WhyTrustUs";
import LastSection from "./Service_Page/FinalCTASection";
import Akashic from "./Service_Page/AkashicHealing";
import NumerologySection from "./Service_Page/Numerology";
import ReikiSection from "./Service_Page/Reiki";
import AccessSection from "./Service_Page/AccessConsciousness";
import Vastu from "./Service_Page/Vastu";
import WatchAnalysis from "./Service_Page/WatchAnalysis.jsx";
import BatchFlower from "./Service_Page/BatchFlower";
import Consult from "./Service_Page/Consultation.jsx";

export default function ServicesSection() {
  return (
    <>
  <section
  className="w-full"
  style={{
    background:
      "linear-gradient(180deg, rgba(255, 255, 255, 0.8) 9.75%, rgba(156, 104, 56, 0.5) 87.22%)",
  }}
>
  <div
    className="
      max-w-[90%]
      xl:max-w-[85%]
      mx-auto
      py-[10rem]
      md:py-[10rem]
      xl:py-[10rem]
      flex
      flex-col
      lg:flex-row
      items-center
      justify-between
      gap-[4rem]
    "
  >
    {/* LEFT CONTENT */}
    <div className="w-full lg:w-[48%]">
      <h1
        className="
          font-[Poly]
          font-normal
          text-[2.4rem]
          sm:text-[2.8rem]
          md:text-[3.2rem]
          lg:text-[3.6rem]
          leading-tight
          text-black
        "
      >
        Our Services
      </h1>

      <p
        className="
          mt-[1.75rem]
          font-[Poly]
          font-normal
          text-[1.05rem]
          sm:text-[1.1rem]
          md:text-[1.15rem]
          lg:text-[1.2rem]
          leading-[1.7]
          text-black
          max-w-[36rem]
        "
      >
        A holistic approach to mental, emotional, and spiritual well-being.
        We offer tailored sessions designed to help you heal and thrive in
        every aspect of life.
      </p>
    </div>

    {/* RIGHT IMAGE — SQUARE */}
    <div className="w-full lg:w-[50%] flex justify-center lg:justify-end">
      <div
        className="
          w-[18rem]
          h-[18rem]
          sm:w-[22rem]
          sm:h-[22rem]
          md:w-[26rem]
          md:h-[26rem]
          lg:w-[30rem]
          lg:h-[30rem]
          xl:w-[34rem]
          xl:h-[34rem]
          rounded-[1.75rem]
          overflow-hidden
          shadow-[0_14px_36px_rgba(156,104,56,1.85)]
        "
      >
        <img
          src={ServiceHero}
          alt="Our Services"
          className="w-full h-full object-cover transform
    transition-transform
    duration-700
    ease-[cubic-bezier(0.4,0,0.2,1)]
    hover:scale-[1.12]"
        />
      </div>
    </div>
  </div>
</section>



    <TherapyCounselingSection />
    <HealingTherapiesSection />
    <SpecialEducationSection />
    <Whytrust />
    <Akashic />
    <NumerologySection />
    <ReikiSection />
    <AccessSection />
    <Vastu />
    <WatchAnalysis />
    <BatchFlower />
    <Consult />
    <LastSection />
    </>
  );
}
