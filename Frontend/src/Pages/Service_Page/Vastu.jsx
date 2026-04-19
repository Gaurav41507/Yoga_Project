import React from "react";
import IndividualImg from "../../assets/Vastu1.png";
import FamilyImg from "../../assets/Vastu2.png";
import CoupleImg from "../../assets/Vastu3.png";
import CareerImg from "../../assets/Vastu4.png";
import FinancialImg from "../../assets/Vastu5.png";



import { useNavigate } from "react-router-dom";

const counsellingData = [
  {
    title: "Business / Commercial Vastu",
    desc: "Optimize office energy for productivity and growth.",
    img: IndividualImg,
  },
  {
    title: "Residential Vastu",
    desc: "Harmonize your home for peace and well-being.",
    img: FamilyImg,
  },
  {
    title: "Property Vastu",
    desc: "Assessment before buying new land or property.",
    img: CoupleImg,
  },
  {
    title: "Layout Vastu",
    desc: "Planning floor plans according to Vastu Shastra.",
    img: CareerImg,
  },
  {
    title: "Factory / Industrial Vastu",
    desc: "Balancing energies in large industrial spaces.",
    img: FinancialImg,
  },
  

];

export default function VastuSection() {
  const navigate = useNavigate();
  return (
    <section
      className="w-full bg-white"
      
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
 Vastu Consultation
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
         Align spaces with natural energies for harmony and success.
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
