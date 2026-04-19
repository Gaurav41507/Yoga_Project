import React from "react";
import { FaArrowTrendUp } from "react-icons/fa6";
import { LuUsers , LuLock , LuShieldAlert , LuWallet , LuBrainCircuit  } from "react-icons/lu";
import { BsChat } from "react-icons/bs";
import { TbHeartHandshake } from "react-icons/tb";





export default function StudentWellbeingJourney() {
  const items = [
    {
      title: "Personal Empowerment",
      desc: "Building confidence and self-worth from within.",
      icon: <TbHeartHandshake />,
    },
    {
      title: "Relationship Conflicts",
      desc: "Navigating family dynamics and peer pressure.",
      icon: <LuUsers />,
    },
    {
      title: "Trauma Support",
      desc: "Safe processing of emotional and childhood trauma.",
      icon: <LuShieldAlert />,
    },
    {
      title: "Emotional Safety",
      desc: "Creating secure spaces for mental wellbeing.",
      icon: <LuLock />,
    },
    {
      title: "Life Skills",
      desc: "Financial awareness and practical decision making.",
      icon: <LuWallet />,
    },
    {
      title: "Stress & Anxiety",
      desc: "Coping mechanisms for academic pressure.",
      icon: <LuBrainCircuit />,
    },
  ];

  return (
    <section className="w-full bg-white">
      <div className="max-w-[90%] xl:max-w-[88%] mx-auto py-[4rem] md:py-[5rem]">

        {/* HEADING */}
        <h2 className="text-center font-[Inter] font-semibold text-[1.5rem] md:text-[2rem] text-[#243424] mb-[3rem]">
          Supporting Students Through Real Challenges
        </h2>

        {/* GRID */}
        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3
            xl:grid-cols-4
            gap-[1.5rem]
          "
        >
          {items.map((item) => (
            <div
              key={item.title}
              className="
                bg-white
                rounded-[1rem]
                p-[1.5rem]
                min-h-[9rem]
                shadow-[0_4px_20px_rgba(0,0,0,0.08)]
                transition-all
                duration-300
                hover:-translate-y-[0.25rem]
                hover:shadow-[0_12px_30px_rgba(0,0,0,0.12)]
                flex
                gap-[1rem]
              "
            >
              {/* ICON BOX */}
              <div
                className="
                  w-[3rem]
                  h-[3rem]
                  rounded-[0.75rem]
                  bg-[#EAE6DA]
                  flex
                  items-center
                  justify-center
                  text-[#243424]
                  text-[1.25rem]
                  shrink-0
                "
              >
                {item.icon}
              </div>

              {/* TEXT */}
              <div className="flex flex-col gap-[0.35rem]">
                <h4 className="font-[Inter] font-semibold text-[1rem] text-[#111827]">
                  {item.title}
                </h4>
                <p className="text-[0.9rem] text-[#6B7280] leading-[1.5] font-[Inter]">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
