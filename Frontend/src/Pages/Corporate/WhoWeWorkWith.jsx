import React from "react";
import {
  LuBuilding2,
  LuGraduationCap,
  LuStethoscope,
  LuRocket,
  LuHeartHandshake,
} from "react-icons/lu";
import { FaArrowTrendUp } from "react-icons/fa6";
import { LuUsers } from "react-icons/lu";
import { LuAward } from "react-icons/lu";
import { IoAlertCircleOutline } from "react-icons/io5";
import { BsChat } from "react-icons/bs";
import { GiHistogram } from "react-icons/gi";
import { PiScales } from "react-icons/pi";
import { TbRouteSquare } from "react-icons/tb";
import { FaHeartbeat } from "react-icons/fa";





export default function WhoWeWorkWith() {
  const items = [
    { label: "Promoting employee Wellbeing", icon: <FaArrowTrendUp /> },
    { label: "Team Effectiveness", icon: <LuUsers /> },
    { label: "Overall Organizational Health", icon: <LuBuilding2 /> },
    { label: "Employee Stress & Burnout", icon: <IoAlertCircleOutline /> },
    { label: "Conflict Resolution", icon: <BsChat /> },
    { label: "Leadership Development", icon: <LuAward /> },
    { label: "Performance Management", icon: <GiHistogram /> },
    { label: "Work Life Balance", icon: <PiScales /> },
    { label: "Organizational change and Transition", icon: <TbRouteSquare /> },
    { label: "Team Building", icon: <LuUsers /> },
    { label: "Training and Development", icon: <LuGraduationCap /> },
    { label: "Mental Health Support", icon: <FaHeartbeat /> },
    
  ];

  return (
    <section className="w-full bg-white">
      <div className="max-w-[90%] xl:max-w-[90%] mx-auto py-[4rem] md:py-[5rem]">

        {/* HEADING */}
        <h2 className="text-center font-[Inter] text-[1.6rem] md:text-[2rem] text-[#243424] mb-[0.6rem] font-bold">
          Key Challenges We Address
        </h2>

        <p className="text-center font-[Inter] font-normal text-[0.95rem] md:text-[1rem] text-[#6B7280] mb-[3rem] max-w-[40rem] mx-auto leading-[1.6]">
          We help organizations navigate the complex landscape of modern workplace mental health.
        </p>

        {/* GRID – 3 ROW STYLE */}
        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            md:grid-cols-3
            lg:grid-cols-4
            xl:grid-cols-4
            gap-[1.5rem]
          "
        >
          {items.map((item) => (
            <div
              key={item.label}
              className="
                flex
                items-center
                gap-[0.9rem]
                px-[1.4rem]
                py-[1.6rem]
                min-h-[5.5rem]
                bg-white
                border
                border-[#E5E7EB]
                rounded-[0.75rem]
                shadow-[0_4px_14px_rgba(0,0,0,0.15)]
                transition-all
                duration-300
                hover:shadow-[0_10px_26px_rgba(0,0,0,0.08)]
                hover:-translate-y-[0.15rem]
              "
            >
              {/* ICON */}
              <div className="text-[#9C6838] text-[1.25rem] shrink-0">
                {item.icon}
              </div>

              {/* TEXT */}
              <p className="text-[0.9rem] font-medium text-[#111827] leading-[1.4]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
