import React from "react";
import ExpertImg from "../assets/MrsBalarama.png"; 
import ExpertSupportSection from "../Pages/About/ExpertSupportSection";
import RealWorldImpact from "../Pages/About/RealWorldImpact"

export default function HealingExpertSection() {
  return (
    <>
    {/* SECTION HEADING */}
<div className="w-full bg-white text-center px-[5%] pt-[10rem] md:pt-[10rem]">
  <h1
    className="
      font-[Poly]
      text-[1.8rem]
      sm:text-[2rem]
      md:text-[2.4rem]
      xl:text-[2.6rem]
      leading-[1.25]
      text-[#1F2937]
      
    "
  >
    Meet the People Behind Your Healing Journey
  </h1>

  <p
    className="
      font-[Poly]
      text-[0.95rem]
      sm:text-[1rem]
      md:text-[1.05rem]
      text-[#4B5563]
      max-w-[42rem]
      mx-auto
      leading-[1.65]
    "
  >
    A compassionate team of professionals dedicated to guiding you towards
    balance, clarity, and inner peace in a safe and supportive space.
  </p>
</div>

      {/* HERO SECTION */}
      <section className="w-full bg-white px-[5%] py-[4rem] md:py-[5rem] xl:py-[6rem]">
        <section className="w-full bg-white overflow-hidden">
      <section className="w-full bg-white overflow-hidden">
  <div
    className="
      max-w-[95rem]
      mx-auto
      px-[8%]
      py-[4rem]
      md:py-[5rem]
      xl:py-[3rem]
      grid
      grid-cols-1
      md:grid-cols-2
      gap-[2rem] md:gap-[1.5rem]
      items-start
    "
  >
    {/* LEFT IMAGE */}
    <div className="flex justify-center md:justify-start">
      <img
        src={ExpertImg}
        alt="Balarama Namrata"
        className="
          w-[18rem]
          sm:w-[22rem]
          md:w-[24rem]
          lg:w-[26rem]
          xl:w-[28rem]
          h-auto
          object-contain
        "
      />
    </div>

    {/* RIGHT CONTENT CARD */}
    <div
      className="
        relative
        bg-white
        border
        border-[#E5E7EB]
        rounded-[0.75rem]
        px-[2rem]
        sm:px-[2.5rem]
        py-[2.25rem]
        max-w-[36rem]
      "
    >
      {/* LEFT VERTICAL LINE */}
      <span
        className="
          absolute
          left-0
          top-[1.5rem]
          bottom-[1.5rem]
          w-[0.2rem]
          bg-[#9C6838]
          rounded-full
        "
      />

      <div className="flex flex-col gap-[1.1rem] font-inter text-[1rem] leading-[1.8rem] font-normal tracking-normal
">
        {/* NAME */}
        <h2
          className="
           
            text-[1.6rem]
            md:text-[1.8rem]
            text-[#1F2937]
            font-semibold
          "
        >
          Namaratha B Reddy
        </h2>

        {/* ROLE */}
        <p
          className="
            
            text-[0.75rem]
            tracking-[0.08em]
            uppercase
            text-[#1F2937]
            font-bold
          "
        >
          Psychologist | Healer | Founder – Saamskriti Wellness
        </p>

        {/* PARAGRAPHS */}
        <p className=" text-[0.95rem] leading-[1.65] text-[#374151]">
          17+ years experience, With a profound vision to integrate traditional wisdom with modern
          psychological practices, Namrata has dedicated her life to holistic
          healing and education. Her journey is defined by a deep compassion for
          individuals seeking balance and a commitment to empowering them
          through knowledge and self-awareness.
        </p>

        <p className=" text-[0.95rem] leading-[1.65] text-[#374151]">
          As the founder of Charita Family Wellness and subsequently the launch
          of Saamskriti Therapy & Healing Clinic in Koramangala, she has
          established a sanctuary for healing that addresses the mind, body,
          and spirit. With over 14 years of experience, she has been recognized
          with numerous awards for her contributions.
        </p>

        <p className=" text-[0.95rem] leading-[1.65] text-[#374151]">
          Her expertise spans a diverse range of healing modalities, allowing
          for truly personalized care:
        </p>

        {/* TAGS */}
        <div className="flex flex-wrap gap-[0.6rem]">
          {[
            "Access Bars",
            "Access Facelift",
            "Akashic Record Reading",
            "Tarot Card Reading",
            "Bach Flower Remedies",
          ].map((item, i) => (
            <span
              key={i}
              className="
                bg-[#9C6838]
                text-white
                text-[0.75rem]
                px-[0.9rem]
                py-[0.4rem]
                rounded-full
                font-[Poly]
              "
            >
              {item}
            </span>
          ))}
        </div>

        <p className="font-[Poly] text-[0.95rem] leading-[1.65] text-[#374151]">
          Beyond clinical practice, Namrata is a passionate educator. She
          actively teaches students in colleges, leads faculty development
          programs, and conducts corporate training sessions.
        </p>
      </div>
    </div>
  </div>
</section>

    </section>

        {/* OUR STORY CARD */}

        <div className="relative mt-[4rem] flex justify-center px-4">
          {/* BROWN HORIZONTAL LINE */}
          <div
            className="
      absolute
      top-1/2
      left-1/2
      -translate-x-1/2
      w-screen
      h-[0.14rem]
      bg-[#9C6838]
      opacity-60
    "
          />

          {/* CARD */}
          <div
            className="
      relative
      z-10
      w-full
      max-w-[40rem]
      bg-[#E7D9C9]
      rounded-[1.25rem]
      px-[2rem]
      sm:px-[2.5rem]
      py-[2.25rem]
      text-center
      border
      
    "
          >
            <h3
              className="
        font-[Poly]
        font-normal
        text-[1.25rem]
        text-[#243424]
        mb-[0.75rem]
      "
            >
              Our Story
            </h3>

            <div className="w-[1.5rem] h-[0.125rem] bg-[#243424] mx-auto mb-[1.25rem]" />

            <p
              className="
        font-[Poly]
        font-normal
        text-[0.95rem]
        leading-[1.65]
        text-[#243424]
      "
            >
              Saamskriti Wellness was founded with a simple yet profound
              intention: to create a sanctuary where healing is not just a
              clinical process, but a human connection. We believe that everyone
              deserves a space to be heard, understood, and supported without
              judgment. Over the years, we have grown into a diverse community
              of practitioners, united by our shared commitment to holistic
              well-being and compassionate care.
            </p>
          </div>
        </div>
      </section>

      
      <ExpertSupportSection />
      <RealWorldImpact />
      {/* <MissionAndFinalCTA /> */}
    </>
  );
}
