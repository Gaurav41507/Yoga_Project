import React from "react";
import IndividualImg from "../../assets/Numero1.jpg";
import FamilyImg from "../../assets/Numero2.jpg";
import CoupleImg from "../../assets/Numero3.jpg";
import CareerImg from "../../assets/Numero4.jpg";
import FinancialImg from "../../assets/Numero5.jpg";
import Vastu from "../../assets/Numero6.jpg";
import LogoImg from "../../assets/Numero7.jpg";
import NameImg from "../../assets/Numero8.png";
import VisitingCardImg from "../../assets/Numero9.jpg";
import Mind from "../../assets/mindfulness.png"


import { useNavigate } from "react-router-dom";

const counsellingData = [
  {
    title: "Business Basic",
    desc: "Foundational numerology analysis for business startups.",
    img: IndividualImg,
  },
  {
    title: "Business Premium",
    desc: "Advanced insights for established businesses.",
    img: FamilyImg,
  },
  {
    title: "Business Elite Package",
    desc: "Complete numerological overhaul for maximum success.",
    img: CoupleImg,
  },
  {
    title: "Mobile Numerology - Basic",
    desc: "Analysis of your primary mobile number energies.",
    img: CareerImg,
  },
  {
    title: "Mobile - Detailed",
    desc: "In-depth report on mobile numbervibrations.",
    img: FinancialImg,
  },
  {
    title: "Mobile Report & Guidance",
    desc: "Full report with corrective guidance.",
    img: Vastu,
  },

   {
    title: "Logo Consultation & Analysis",
    desc: "Energetic analysis of your brand symbol.",
    img: LogoImg,
  },
  {
    title: "Name Consultation & Analysis",
    desc: "Understanding the vibration of your name.",
    img: NameImg,
  },
  {
    title: "Visiting Card Consultation & Analysis",
    desc: "Optimize your business card layout for success.",
    img: VisitingCardImg,
  },
  {
    title: "Numerology Consultation",
    desc: "Advanced numerological insights for life, career, and decision-making.",
    img: Mind,
  },

];

export default function NumerologySection() {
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
  Numerology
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
         Decode life patterns through numbers and symbolic analysis.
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
