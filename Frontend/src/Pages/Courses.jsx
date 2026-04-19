import React from "react";
import AkashicTarotSection from "./Courses/AkashicTarot";
import NumerologySection from "./Courses/Numerology";
import AstrologySection from "./Courses/Astrology";
import Healing from "./Courses/Healing"
import MeditationSection from "./Courses/Meditation"
import AdvanceSection from "./Courses/Advanced"
import { useNavigate } from "react-router-dom";

export default function CourseHero() {
  const navigate = useNavigate();
  return (
    <>
    <section
      className="
        w-full
        min-h-[60vh]
        flex
        items-center
        justify-center
        text-center
        px-[6%]
        bg-white
      "
    >
      <div
        className="
          max-w-[52rem]
          mx-auto
          flex
          flex-col
          items-center
          gap-[1.25rem]
        "
      >
        {/* HEADING */}
        <h1
          className="
            font-[Poly]
            font-normal
            text-[#243424]
            text-[1.8rem]
            sm:text-[2.2rem]
            md:text-[2.6rem]
            lg:text-[2.9rem]
            xl:text-[3.2rem]
            leading-[1.25]
            tracking-[-0.04rem]
          "
        >
          Wellness & Holistic Learning
        </h1>

        {/* SUBTITLE */}
        <p
          className="
            font-[Poly]
            font-normal
            text-[#3A4A3A]
            text-[0.95rem]
            sm:text-[1rem]
            md:text-[1.05rem]
            lg:text-[1.1rem]
            leading-[1.7]
            max-w-[40rem]
          "
        >
          Explore our carefully curated learning paths designed for personal
          growth, healing mastery, and spiritual awakening.
        </p>
      </div>
    </section>

    <AkashicTarotSection/>
    <NumerologySection/>
    <AstrologySection/>
    <Healing/>
    <MeditationSection/>
    <AdvanceSection/>
    </>
  );
}
