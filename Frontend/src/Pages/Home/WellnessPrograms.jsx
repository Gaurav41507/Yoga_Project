import React from "react";
import mindfulnessImg from "../../assets/mindfulness.png";
import reikiImg from "../../assets/reiki.jpg";
import stressImg from "../../assets/stress.jpg";
import { useNavigate } from "react-router-dom";
const programs = [
  {
    tag: "Popular",
    title: "Numerology",
    desc: "Advanced numerological insights for life, career, and decision-making.",
    img: mindfulnessImg,
  },
  {
    tag: "Certification",
    title: "Akashic Record Reading & Reiki",
    desc: "Access the library of your soul's journey for clarity.",
    img: reikiImg,
  },
  {
    tag: "Workshop",
    title: "Stress Management",
    desc: "Practical tools and strategies to manage workplace and personal stress effectively.",
    img: stressImg,
  },
];

export default function WellnessPrograms() {

  const navigate = useNavigate();
  return (
    <section
      className="w-full py-[4rem] md:py-[5rem] xl:py-[6rem]"
      style={{
        background:
          "linear-gradient(200.84deg, rgba(255, 255, 255, 0.9) 2.36%, rgba(156, 104, 56, 0.3) 50.96%, #FFFFFF 97.08%)",
      }}
    >
      {/* CONTAINER */}
      <div className="w-[90%] max-w-[90rem] mx-auto">
        {/* HEADER */}
        <div className="text-center mb-[3rem] md:mb-[4rem]">
          <h2 className="text-[1.4rem] md:text-[1.75rem] xl:text-[2rem] font-semibold text-[#2E2E2E]">
            Wellness Programs & Courses
          </h2>
          <p className="mt-[0.5rem] text-[0.95rem] md:text-[1rem] text-[#8A8A8A]">
            Empower yourself with knowledge and practices for lifelong wellbeing.
          </p>
        </div>

        {/* CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-[1.5rem] xl:gap-[2rem]">
          {programs.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-[0.75rem] overflow-hidden shadow-[0_16px_40px_rgba(0,0,0,0.08)] flex flex-col  transition-transform
    duration-300
    ease-out
    hover:scale-[1.08]"
            >
              {/* IMAGE */}
              <div className="w-full h-[12rem] sm:h-[14rem] md:h-[15rem] xl:h-[16rem] overflow-hidden">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover
    transition-transform
    duration-500
    ease-out
    hover:scale-[1.12] "
                />
              </div>

              {/* CONTENT */}
              <div className="p-[1.5rem] flex flex-col flex-grow">
                {/* TAG */}
                <span className="inline-block w-fit px-[0.75rem] py-[0.3rem] rounded-full bg-[#9C683833] text-[0.7rem] font-medium text-[#0A0A0A] font-semibold">
                  {item.tag}
                </span>

                {/* TITLE */}
                <h3 className="mt-[0.75rem] text-[1.05rem] md:text-[1.1rem] font-normal text-[#111827] font-[Poly]">
                  {item.title}
                </h3>

                {/* DESC */}
                <p className="mt-[0.5rem] text-[0.9rem] text-[#6B7280] leading-relaxed flex-grow font-['Shantell_Sans']">
                  {item.desc}
                </p>

                {/* CTA */}
                <button
  onClick={() => navigate("/courses")}
  className="
    mt-[1.25rem]
    inline-flex
    items-center
    gap-[0.5rem]
    px-[1.25rem]
    py-[0.6rem]
    text-[0.65rem]
    md:text-[0.9rem]
    font-medium
    text-[#111827]
    border
    border-[#111827]
    rounded-full
    transition-all
    duration-300
    w-[54%]
    ease-out
    hover:bg-[#111827]
    hover:text-white
    hover:gap-[0.75rem]
  "
>
  View Course Details
  <span className="text-[1rem]">→</span>
</button>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
