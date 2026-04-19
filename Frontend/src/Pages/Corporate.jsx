import React from "react";
import CorporateServices from "./Corporate/CorporateServices";
import LastSection from "./Corporate/Last";
import OfficeImg from "../assets/office.jpg";
import { useNavigate } from "react-router-dom";
import WhoWeWorkWith from "./Corporate/WhoWeWorkWith";
import {
  LuBuilding,
  LuGraduationCap,
  LuStethoscope,
  LuRocket,
  LuHeartHandshake,
} from "react-icons/lu";

export default function CorporateWellness() {
  const navigate = useNavigate();
  return (
    <>
      <section className="w-full bg-white">
        <div
          className="
          max-w-[90%]
          xl:max-w-[80%]
          mx-auto
          py-[10rem]
          md:py-[10rem]
          xl:py-[10rem]
          grid
          grid-cols-1
          lg:grid-cols-2
          gap-[3rem]
          items-center
        "
        >
          {/* LEFT CONTENT */}
          <div className="flex flex-col gap-[1.5rem]">
            <h1
              className="
              font-[Poly]
              text-[2rem]
              sm:text-[2.2rem]
              md:text-[2.5rem]
              xl:text-[2.8rem]
              leading-[1.2]
              text-[#243424]
              max-w-[32rem]
            "
            >
              Wellness Solutions for Industries & Corporates
            </h1>

            <p
              className="
              text-[#6B7280]
              text-[0.95rem]
              md:text-[1rem]
              max-w-[30rem]
              leading-[1.6]
            "
            >
              Supporting healthier, happier, and more productive workplaces
              through comprehensive mental wellness programs.
            </p>

            {/* BUTTONS */}
            <div className="flex gap-[1.25rem] mt-[0.75rem] flex-wrap">
              <button
              onClick={() => navigate("/book")}
                className="
                bg-[#9C6838]
                text-white
                font-medium
                text-[1rem]
                px-[2.5rem]
                py-[0.85rem]
                rounded-full
                shadow-[0_10px_20px_rgba(156,104,56,0.45)]
                hover:shadow-[0_14px_28px_rgba(156,104,56,0.55)]
                transition-all
                hover:scale-[1.05]
                duration-300
                ease-in-out
              "
              >
                Book Now
              </button>

              <button
                onClick={() => navigate("/about")}
                className="
                bg-white
                text-[#111827]
                font-medium
                text-[1rem]
                px-[2.5rem]
                py-[0.85rem]
                rounded-full
                border-[0.12rem]
                border-[#9C6838]
                shadow-[0_10px_20px_rgba(0,0,0,0.12)]
                hover:shadow-[0_14px_28px_rgba(0,0,0,0.18)]
                transition-all
              "
              >
                Learn More
              </button>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="w-full flex justify-center lg:justify-end">
            <div
              className="
              w-full
              max-w-[30rem]
              sm:max-w-[34rem]
              md:max-w-[38rem]
              xl:max-w-[42rem]
              rounded-[1.25rem]
              overflow-hidden
              shadow-[0_18px_40px_rgba(0,0,0,0.18)]
              
            "
            >
              <img
                src={OfficeImg}
                alt="Corporate Wellness"
                className="w-full h-full object-cover hover:scale-110 transition-all duration-300"
              />
            </div>
          </div>
        </div>

        {/* WHO WE WORK WITH */}
        
      </section>
      <WhoWeWorkWith />
      <CorporateServices />
       <LastSection />
    </>
  );
}

