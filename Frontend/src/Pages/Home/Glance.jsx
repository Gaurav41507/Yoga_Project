import React from "react";
import { RiBrainLine } from "react-icons/ri";
import { GoPeople } from "react-icons/go";
import { LuLeaf } from "react-icons/lu";
import { PiGraduationCapBold } from "react-icons/pi";
import { LuHeartHandshake } from "react-icons/lu";
import { BsChatHeart } from "react-icons/bs";
import { LuSparkles, LuBookOpenCheck, LuBrainCircuit} from "react-icons/lu";


export default function ServicesSection() {
  return (
    <section className="w-full bg-white px-[6%] py-[4rem] md:py-[5rem] xl:py-[6rem] ">

      {/* TOP BADGE */}
      <div className="flex justify-center mb-[2rem]">
  <div
    className="
      group
      flex
      items-center
      gap-[0.75rem]
      bg-[#F2F2F2]
      px-[3rem]
      py-[1.75rem]
      rounded-lg
      transition-all
      duration-300
      hover:scale-105
       hover:shadow-[0_14px_36px_rgba(156,104,56,0.45)]
    "
  >
    {/* ICON CIRCLE */}
    <span
      className="
        w-[2.25rem]
        h-[2.25rem]
        rounded-full
        bg-white
        flex
        items-center
        justify-center
        text-xl
        text-[#1E1E1E]
        transition-all
        duration-300
        group-hover:bg-[#ffd7b2]
        group-hover:text-[#774c23]
      "
    >
      <LuHeartHandshake />
    </span>

    {/* TEXT */}
    <span
      style={{
        fontFamily: "'Shantell Sans', cursive",
        fontWeight: 500,
        fontSize: "18px",
        lineHeight: "27px",
        letterSpacing: "0px",
        verticalAlign: "middle",
      }}
      className="
        !font-shantell
        font-medium
        text-[1.125rem]
        leading-[1.6875rem]
        tracking-[0]
        align-middle
        text-[#1E1E1E]
        opacity-80
        transition-colors
        duration-300
        group-hover:text-[#774c23]
      "
    >
      Today we supported <b>142+</b> people on their wellness journey
    </span>
  </div>
</div>


      {/* HEADING */}
      <div style={{ fontFamily: "Poly" }} className="text-center max-w-[40rem] mx-auto">
        <p className="uppercase tracking-[0.15em] text-[0.7rem] md:text-[1rem] text-black mb-[0.6rem]">
          Holistic Care
        </p>

        <h2 className="text-[1.6rem] md:text-[2rem] xl:text-[2.2rem] font-medium text-[#1E3A34]">
          Wellness Services for You
        </h2>

        <p className="mt-[0.8rem] text-[0.9rem] md:text-[1rem] text-[#9B9B9B]">
          Comprehensive support tailored to your unique needs, delivered with
          kindness and expertise.
        </p>
      </div>

      {/* SERVICES GRID */}
      <div className="mt-[3rem] grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-[1.5rem] ">
        {[
          {
            icon: <BsChatHeart />,
            title: "Counseling",
            desc: "Compassionate listening and professional advice for life's daily challenges.",
          },
          {
            icon: <LuSparkles />,
            title: "Numerology",
            desc: "Numerology Alternative therapies focused on restoring your energy, balance, and inner peace.",
          },
          {
            icon: <LuBookOpenCheck />,
            title: "Akashik Record reading",
            desc: "Access soul-level guidance through the Akashic Records to gain clarity on life purpose, challenges, relationships, and spiritual growth.",
          },
          {
            icon: <LuBrainCircuit />,
            title: "Healing services",
            desc: "Holistic healing practices designed to restore balance, release emotional blocks, and support deep inner transformation for mind, body, and energy.",
          },
        ].map((item, idx) => (
          <div
            key={idx}
            className="
              group rounded-[1.2rem] border border-[#E5E7EB] bg-white
              px-[1.5rem] py-[2rem] text-center
              transition-all duration-300
              hover:shadow-[0_14px_36px_rgba(156,104,56,0.45)]
              hover:-translate-y-[0.3rem]
            "
          >
            <div className="mx-auto mb-[1.2rem] w-[3rem] h-[3rem] rounded-full 
                            bg-[#F3F6F5] flex items-center justify-center
                            text-[1.4rem] text-[#1E3A34]
                            group-hover:bg-[#f0dac5]
                            group-hover:text-[#774c23]
                            ">
              {item.icon}
            </div>

            <h3 className="text-[1rem] md:text-[1.05rem] font-medium text-[#1E3A34] font-[Poly]">
              {item.title}
            </h3>

            <p className="mt-[0.5rem] text-[0.85rem] md:text-[0.9rem] text-gray-500 leading-relaxed font-['Shantell_Sans']">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
