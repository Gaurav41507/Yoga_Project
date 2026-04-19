import React from "react";
import TherapyImg from "../../assets/Adults.jpg";
import TherapyImg1 from "../../assets/groupp.jpg"
import { useNavigate } from "react-router-dom";

export default function PsychotherapySection() {
  const navigate = useNavigate();
  return (
    <section className="w-full bg-white">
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
            text-[1.75rem]
            md:text-[2rem]
            lg:text-[2.2rem]
            text-black
          "
        >
          Special Education
        </h2>

        <p
          className="
            font-[Poly]
            mt-[0.75rem]
            text-[0.95rem]
            md:text-[1rem]
            text-gray-600
            max-w-[36rem]
          "
        >
          Dedicated learning strategies for unique developmental needs.
        </p>

        {/* CARDS */}
        <div
          className="
    mt-[3rem]
    grid
    grid-cols-1
    md:grid-cols-2
    gap-[2.5rem]
    justify-start
    max-w-[56rem]
  "
        >
          {/* CARD 1 */}
          <div
            className="
      w-full
      max-w-[26rem]
      border
      border-gray-200
      rounded-[1.25rem]
      overflow-hidden
      bg-white
    "
          >
            {/* IMAGE */}
            <div className="w-full h-[14rem]">
              <img
                src={TherapyImg1}
                alt="Individual Therapy"
                className="w-full h-full object-cover"
              />
            </div>

            {/* CONTENT */}
            <div className="p-[1.5rem]">
              <h3
                className="
          font-[Poly]
          font-normal
          text-[18px]
          leading-[28.8px]
          text-black
        "
              >
                Adults
              </h3>

              <p
                className="
          mt-[0.5rem]
          font-['Shantell_Sans']
          font-normal
          text-[14px]
          leading-[22.4px]
          text-[#9B9B9B]
        "
              >
                Skill development and learning support tailored for adult
                challenges.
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

          {/* CARD 2 */}
          <div
            className="
      w-full
      max-w-[26rem]
      border
      border-gray-200
      rounded-[1.25rem]
      overflow-hidden
      bg-white
    "
          >
            {/* IMAGE */}
            <div className="w-full h-[14rem]">
              <img
                src={TherapyImg}
                alt="Group Therapy"
                className="w-full h-full object-cover"
              />
            </div>

            {/* CONTENT */}
            <div className="p-[1.5rem]">
              <h3
                className="
          font-[Poly]
          font-normal
          text-[18px]
          leading-[28.8px]
          text-black
        "
              >
                Special Children
              </h3>

              <p
                className="
          mt-[0.5rem]
          font-['Shantell_Sans']
          font-normal
          text-[14px]
          leading-[22.4px]
          text-[#9B9B9B]
        "
              >
                Nurturing educational support for children with unique learning
                needs.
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
        </div>
      </div>
    </section>
  );
}
