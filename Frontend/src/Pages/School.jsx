import React from "react";

// IMAGES — replace with your actual paths
import HeroImg from "../assets/your-main-image.png";
import GradientTop from "../assets/gradient-top.png";
import GradientBottom from "../assets/gradient-bottom.png";
import Glance from "./School/Glance";
import DevelopmentPrograms from "./School/Development";
import LastSection from "./School/LastSchool";
import OfficeImg from "../assets/Nuture.jpg";
import { useNavigate } from "react-router-dom";
import {
  LuBuilding,
  LuGraduationCap,
  LuStethoscope,
  LuRocket,
  LuHeartHandshake,
} from "react-icons/lu";
import { CgDanger } from "react-icons/cg";

export default function StudentHero() {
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
              Nurturing Strong Minds in Learning Spaces
            </h1>

            <p
              className="
                  font-['Shantell_Sans']
                  text-[#6B7280]
                  text-[1.1rem]
                  md:text-[1.2rem]
                  max-w-[30rem]
                  leading-[1.6]
                "
            >
              Supporting students emotionally, mentally, and socially — at every
              stage of education, from early years to university.
            </p>

            {/* BUTTONS */}
            <div className="flex gap-[1.25rem] mt-[0.75rem] flex-wrap">
              <button
              onClick={()=>navigate("/book")}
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
                onClick={()=>navigate("/about")}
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
      </section>
      <Glance />
      <DevelopmentPrograms />
      <LastSection />
    </>
  );
}


/*

            <div className="relative w-[2.75rem] h-[2.75rem] flex items-center justify-center">
  
  <style>
    {`
      @keyframes ripple {
        0% {
          transform: scale(1);
          opacity: 0.5;
        }
        100% {
          transform: scale(2.4);
          opacity: 0;
        }
      }

      .ripple-ring {
        position: absolute;
        inset: 0;
        border-radius: 9999px;
        background-color: rgba(61, 161, 114, 0.35);
        animation: ripple 2s ease-out infinite;
      }

      .ripple-ring.delay {
        animation-delay: 0.8s;
      }
    `}
  </style>

  
  <span className="ripple-ring"></span>
  <span className="ripple-ring delay"></span>

  
  <span className="relative z-10 w-[2.5rem] h-[2.5rem] rounded-full bg-[#3DA172] flex items-center justify-center shadow-lg">
    <Check className="text-white w-[1.25rem] h-[1.25rem]" />
  </span>
</div>

*/