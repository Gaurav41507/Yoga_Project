import React from "react";
import ServicesSection from "./Home/Glance";
import WellbeingPrograms from "./Home/WellnessPrograms";
import BookingSection from "./Home/BookingSection";
import Corporate from "./Home/Corporate";
import School from "./Home/SchoolProgram";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../i18n/translations";

import imgLeft from "../assets/hero-left.png";
import imgCenter from "../assets/hero-center.png";
import imgRight from "../assets/hero-right.png";
import { FiSun } from "react-icons/fi";

export default function Home() {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <>
      {/* HERO SECTION */}
      <section
        className="
    w-full
    min-h-screen
    py-36
    mt-4 sm:mt-5 md:mt-7
    flex flex-col items-center
    text-center
    bg-[linear-gradient(180deg,#D9D9D9_0%,rgba(156,104,56,0.5)_86.1%)]
  "
      >
        {/* TAG */}
        <span
          className="
            mb-4
            inline-flex items-center gap-2
            rounded-full
            bg-[#e0dede]
            px-4 py-2
            text-sm md:text-base
            text-[#9C6838]
          "
        >
          <FiSun /> {t.home.badge}
        </span>

        {/* HEADING */}
        <h1
          className="
            max-w-[60rem]
            text-[#173F35]
            font-serif
            font-medium
            leading-tight
            text-[2.2rem]
            sm:text-[2.6rem]
            md:text-[3.2rem]
            lg:text-[3.8rem]
          "
        >
          {t.home.heroTitleLine1}
<br className="hidden sm:block" />
{t.home.heroTitleLine2}
        </h1>

        {/* SUBTITLE */}
        <p
          className="
            mt-4
            max-w-[42rem]
            text-[#7B7B7B]
            text-[1rem]
            md:text-[1.1rem]
            leading-relaxed
          "
        >
          Discover a sanctuary for your mind and soul. We provide professional
          care with a gentle touch, helping you find balance in a busy world.
        </p>

        {/* CTA */}
        <button
          onClick={() => navigate("/book")}
          className="
            mt-6
            rounded-full
            bg-[#9C6838]
            px-8 py-3
            text-white
            text-[1rem]
            hover:bg-[#84572f]
            hover:scale-105
            transition-all
            duration-300
          "
        >
          Book Now
        </button>

        {/* IMAGE STRIP */}
        <div
          className="
    mt-16
    w-full
    grid
    grid-cols-1
    md:grid-cols-[1fr_1.6fr_1fr]
    gap-y-5
    md:gap-y-0
    gap-x-6
    items-end
    px-[6vw]
  "
        >
          {/* LEFT IMAGE */}
          <div
  className="
    w-full
    max-w-[22rem]
    sm:max-w-[46rem]
    md:max-w-[22rem]
    aspect-square
    rounded-2xl
    overflow-hidden
  "
>
  <img
    src={imgLeft}
    alt="Nature"
    className="
      w-full
      h-full
      object-cover
      transition-transform
      duration-500
      ease-out
      hover:scale-[1.15]
    "
  />
</div>

          {/* CENTER IMAGE */}
          <div
  className="
    w-full
    max-w-[22rem]
    sm:max-w-[46rem]
    md:max-w-[42rem]
    aspect-[4/3]
    rounded-2xl
    overflow-hidden
  "
>
  <img
    src={imgCenter}
    alt="Sunset"
    className="
      w-full
      h-full
      object-cover
      transition-transform
      duration-500
      ease-out
      hover:scale-[1.12]
    "
  />
</div>

          {/* RIGHT IMAGE */}
          <div
  className="
    w-full
    max-w-[22rem]
    sm:max-w-[46rem]
    md:max-w-[22rem]
    aspect-square
    rounded-2xl
    overflow-hidden
  "
>
  <img
    src={imgRight}
    alt="Water"
    className="
      w-full
      h-full
      object-cover
      transition-transform
      duration-500
      ease-out
      hover:scale-[1.12]
    "
  />
</div>

        </div>
      </section>

      <ServicesSection />
      <WellbeingPrograms />
      <Corporate />
      <School />
    </>
  );
}
