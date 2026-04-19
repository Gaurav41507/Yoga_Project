import React from "react";

import IndividualImg from "../../assets/individual.jpg";
import FamilyImg from "../../assets/family.jpg";
import CoupleImg from "../../assets/Couple_counselling.png";
import CareerImg from "../../assets/career.jpg";
import FinancialImg from "../../assets/financial.jpg";
import Marital from "../../assets/Marital.png"

import { useNavigate } from "react-router-dom";

const counsellingData = [
  {
    title: "Individual Counselling",
    desc: "Focused guidance for personal issues and decision making.",
    img: IndividualImg,
  },
  {
    title: "Family Counselling",
    desc: "Resolving conflicts and strengthening bonds within the family unit.",
    img: FamilyImg,
  },
  {
    title: "Couple Counselling",
    desc: "Building better communication and understanding with your partner.",
    img: CoupleImg,
  },
  {
    title: "Career Counselling",
    desc: "Professional advice to navigate your career path and goals.",
    img: CareerImg,
  },
  {
    title: "Financial Counselling",
    desc: "Strategies for managing financial stress and planning for the future.",
    img: FinancialImg,
  },

  {
    title: "Marital (Pre / Post)",
    desc: "Strengthen your relationship foundation with clarity, trust, and understanding.",
    img: Marital,
  },
];

export default function CounsellingSection() {
  const navigate = useNavigate();
  return (
    <section
      className="w-full"
      style={{
        background:
          "linear-gradient(244.84deg, rgba(255, 255, 255, 0.8) 7.36%, rgba(156, 104, 56, 0.3) 49.96%, #FFFFFF 97.08%)",
      }}
    >
      <div
        className="
          max-w-[90%]
          xl:max-w-[85%]
          mx-auto
          py-[4rem]
          md:py-[5rem]
          xl:py-[6rem]
        "
      >
        {/* HEADING */}
        <h2
  className="
    font-[Poly]
    font-normal
    text-[28px]
    leading-[42px]
    tracking-[-0.56px]
    text-black
  "
>
  Counselling
</h2>


        <p
          className="
            mt-[0.75rem]
            max-w-[40rem]
            font-[Poly]
            text-[0.95rem]
            leading-[1.6]
            text-gray-700
          "
        >
          Guidance for life challenges, relationships, and transitions.
        </p>

        {/* CARDS GRID */}
        <div
          className="
            mt-[3rem]
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3
            gap-[2rem]
          "
        >
          {counsellingData.map((item, index) => (
            <div
              key={index}
              className="
                bg-white
                border
                border-gray-200
                rounded-[1.25rem]
                overflow-hidden
                flex
                flex-col
              "
            >
              {/* IMAGE */}
              <div className="w-full h-[14rem]">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* CONTENT */}
              <div className="p-[1.5rem] flex flex-col flex-grow">
                <h3
                  className="
                    font-[Poly]
                    text-[1.125rem]
                    leading-[1.6]
                    text-black
                  "
                >
                  {item.title}
                </h3>

                <p
                  className="
                    mt-[0.5rem]
                    font-['Shantell_Sans']
                    text-[0.875rem]
                    leading-[1.6]
                    text-[#9B9B9B]
                    flex-grow
                  "
                >
                  {item.desc}
                </p>

                <button
      onClick={() => navigate('/book')}
        className="
          mt-[1.5rem]
          w-full
          py-[0.6rem]
          rounded-full
          bg-[#9C6838]
          text-white
          text-[14px]
          font-medium
          hover:bg-[#84572f]
          hover:shadow-md
          hover:scale-105
          transition-all
          duration-300
        "
      >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
