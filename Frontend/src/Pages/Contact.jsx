import React from "react";
import { LuEar, LuHeartHandshake, LuCompass } from "react-icons/lu";
import { FiArrowRight } from "react-icons/fi";
import Appoint from "../Pages/Contact/Appointment"

export default function ContactHero() {
  return (
    <>
    <section className="w-full bg-white px-[5%] py-[10rem] md:py-[10rem] xl:py-[10rem]">
      <div className="max-w-[60rem] mx-auto text-center">

        {/* HEADING */}
        <h1
          className="
            font-[Inter]
            font-normal
            text-[1.8rem]
            sm:text-[2.2rem]
            md:text-[2.6rem]
            xl:text-[3rem]
            leading-[1.25]
            text-[#2F3A35]
            mb-[1rem]
            text-center
          "
        >
          Let’s Begin With a Conversation
        </h1>

        {/* SUBTEXT */}
        <p
          className="
            font-[Inter]
            font-normal
            text-[1rem]
            md:text-[1.125rem]
            leading-[2rem]
            text-[#6B7570]
            max-w-[38rem]
            mx-auto
            mb-[3rem]
          "
        >
          Reach out in the way that feels most comfortable for you.
        </p>

        {/* STEPS */}
        <div
          className="
            flex
            flex-col
            sm:flex-row
            items-center
            justify-center
            gap-[2.5rem]
            sm:gap-[4rem]
          "
        >
          <Step icon={<LuEar />} label="We listen carefully" />
          <Arrow />
          <Step icon={<LuHeartHandshake />} label="We understand your needs" />
          <Arrow />
          <Step icon={<LuCompass />} label="We guide you" />
        </div>
      </div>
    </section>

    <Appoint/>

    </>
  );
}

/* STEP COMPONENT */
const Step = ({ icon, label }) => {
  return (
    <div className="flex flex-col items-center gap-[0.75rem]">
      <div
        className="
          w-[3rem]
          h-[3rem]
          rounded-full
          bg-[#FFF7F0]
          flex
          items-center
          justify-center
          text-[#B0723C]
          hover:scale-120
          transition-all
          duration-300
          hover:text-[#e8b23f]
        "
      >
        {React.cloneElement(icon, {
          size: "1.5rem",
        })}
      </div>

      <p
        className="
          font-[Inter]
          font-normal
          text-[1rem]
          leading-[2rem]
          text-[#2F3A35]
          text-center
          whitespace-nowrap
        "
      >
        {label}
      </p>
    </div>
  );
};

/* ARROW */
const Arrow = () => {
  return (
    <FiArrowRight
      className="
        hidden
        sm:block
        text-[#9AA3A0]
      "
      size="1.25rem"
    />
  );
};
