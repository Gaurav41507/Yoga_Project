import React from "react";
import IndividualImg from "../../assets/Access1.jpg";
import FamilyImg from "../../assets/Access2.jpg";
import CoupleImg from "../../assets/Access3.jpg";
import CareerImg from "../../assets/Access4.jpg";
import Namrata from "../../assets/Namrata.png"



import { useNavigate } from "react-router-dom";

const counsellingData = [
  {
    title: "Access Bars",
    desc: "Releasing mental blockages through gentle touch points.",
    img: IndividualImg,
  },
  {
    title: "Access Facelift",
    desc: "Energetic facelift to rejuvenate face and body.",
    img: FamilyImg,
  },
  {
    title: "Access Body Process",
    desc: "Hands-on process to unlock tension in the body.",
    img: CoupleImg,
  },
  {
    title: "Healing by Namrata",
    desc: "Personalized intuitive healing session.",
    img: Namrata,
  },
  
];

export default function AccessSection() {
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
  Access Consciousness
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
         Awareness-based healing for mind and body freedom.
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
                  className={`w-full h-full object-cover ${
    item.title === "Healing by Namrata" ? "object-[center_20%]" : ""
  }`}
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
