import React from "react";
import { LuLock, LuHeartHandshake, LuSchool } from "react-icons/lu";
import { GoVerified } from "react-icons/go"

export default function HowWeWorkInstitutions() {
  return (
    <>
      <section
        className="w-full py-[4rem] md:py-[5rem] xl:py-[6rem]"
        style={{
          background:
            "linear-gradient(200.84deg, rgba(255, 255, 255, 0.8) 7.36%, rgba(156, 104, 56, 0.3) 49.96%, #FFFFFF 98.08%)",
        }}
      >
        <div className="max-w-[90%] xl:max-w-[85%] mx-auto text-center">
          <h2 className="font-[Poly] text-[1.6rem] md:text-[2.2rem] text-[#243424] mb-[3.5rem]">
            How We Work With Institutions
          </h2>

          {/* TIMELINE */}
          <div className="relative flex justify-between items-start">
            {/* LINE */}
            <div className="absolute top-[1.2rem] left-0 w-full h-[0.1rem] bg-black/80" />

            {[
              ["1", "Understand", "We analyze the school environment."],
              ["2", "Identify", "Pinpointing specific student needs."],
              ["3", "Design", "Creating age-appropriate programs."],
              ["4", "Conduct", "Delivering sessions & workshops."],
              ["5", "Guide", "Continuous support & follow-up."],
            ].map(([num, title, desc], i) => (
              <div
                key={i}
                className="relative z-10 flex flex-col items-center w-[18%]"
              >
                <div className="w-[2.3rem] h-[2.3rem] rounded-full bg-[#9C6838] text-white border-[0.25rem] border-white flex items-center justify-center text-[0.9rem] mb-[1rem]">
                  {num}
                </div>

                <h4 className="font-[Poly]  text-[clamp(0.85rem,1.2vw,1.15rem)] md mb-[0.3rem]">
                  {title}
                </h4>

                <p className="text-[clamp(0.7rem,1vw,0.95rem)] leading-relaxed text-black/80">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

     
<section className="w-full bg-white py-[4rem] md:py-[5rem]">
  <div className="max-w-[90%] xl:max-w-[85%] mx-auto">

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1.25rem]">

      {[
        {
          icon: <LuLock />,
          title: "Confidential & Ethical",
          desc: "We strictly maintain student privacy and data security.",
        },
        {
          icon: <GoVerified />,
          title: "Trained Professionals",
          desc: "Certified child psychologists and special educators.",
        },
        {
          icon: <LuHeartHandshake />,
          title: "Student-Safe Approach",
          desc: "Methodologies designed to be gentle and supportive.",
        },
        {
          icon: <LuSchool />,
          title: "Respect for Values",
          desc: "We align with your institution’s core principles.",
        },
      ].map((item, i) => (
        <div
          key={i}
          className="
            bg-[#ebebeb]
            rounded-[1rem]
            px-[1.6rem]
            py-[2rem]
            flex
            flex-col
            gap-[0.75rem]
           
            shadow-[0_8px_20px_rgba(0,0,0,0.06)]
            hover:scale-105
            hover:shadow-2xl
            transition-all
            duration-300
          "
        >
          {/* ICON */}
          <div className="text-[1.35rem] text-black mb-[0.25rem]">
            {item.icon}
          </div>

          {/* TITLE */}
          <h5 className="font-[Poly] text-[1.2rem] text-[#2E3A33] text-center font-[Poly]">
            {item.title}
          </h5>

          {/* DESCRIPTION */}
          <p className="text-[0.95rem] leading-[1.6] text-[#2E3A33] text-center font-[Poly]">
            {item.desc}
          </p>
        </div>
      ))}

    </div>
  </div>
</section>
    </>
  );
}
