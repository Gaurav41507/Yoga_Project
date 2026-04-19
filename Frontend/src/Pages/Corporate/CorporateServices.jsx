import React from "react";
import { LuUsers, LuScale, LuShieldCheck, LuTrendingUp } from "react-icons/lu";
import {
  HiOutlineUserGroup,
  HiOutlineSun,
  HiOutlineAcademicCap,
  HiOutlineExclamationTriangle,
} from "react-icons/hi2";
import { PiBrainLight } from "react-icons/pi";
import { RiTimerLine } from "react-icons/ri";

export default function CorporateWellness() {
  return (
    <section className="w-full font-[Poly] text-[#1F2937]">
      <div
        className="w-full py-[4rem] md:py-[5rem] xl:py-[6rem] px-[5%]"
        style={{
          background:
            "linear-gradient(244.84deg, rgba(255,255,255,0.8) 7.36%, rgba(156,104,56,0.3) 49.96%, #FFFFFF 97.08%)",
        }}
      >
        <div className="max-w-[75rem] mx-auto text-center">
          <h2 className="text-[1.8rem] md:text-[2.2rem] xl:text-[2.5rem] mb-[0.75rem]">
            Our Corporate Wellness Offerings
          </h2>

          <p className="max-w-[36rem] mx-auto text-[0.95rem] md:text-[1rem] text-gray-600 mb-[3rem] font-[Poly]">
            Comprehensive solutions designed to foster resilience and emotional
            well-being in your teams.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[1.5rem]">
            {[
              {
                icon: <HiOutlineUserGroup />,
                title: "Employee Counselling",
                desc: "Confidential 1-on-1 support for personal and professional challenges.",
              },
              {
                icon: <HiOutlineSun />,
                title: "Stress Management",
                desc: "Practical tools to manage burnout and high-pressure environments.",
              },
              {
                icon: <PiBrainLight />,
                title: "Mental Health Workshops",
                desc: "Interactive sessions to raise awareness and reduce stigma.",
              },
              {
                icon: <HiOutlineAcademicCap />,
                title: "Leadership Training",
                desc: "Developing emotional intelligence for empathetic leadership.",
              },
              {
                icon: <RiTimerLine />,
                title: "Work-Life Balance",
                desc: "Strategies to maintain healthy boundaries and productivity.",
              },
              {
                icon: <HiOutlineExclamationTriangle />,
                title: "Crisis Support",
                desc: "Immediate emotional aid during organizational changes or crises.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-[0.75rem] border-2 border-[#9C6838] p-[1.75rem] text-left transition-all duration-300 ease-out
  hover:scale-[1.03]
  hover:shadow-[0_18px_45px_rgba(156,104,56,0.25)]"
              >
                <div className="w-[2.5rem] h-[2.5rem] mb-[1rem] rounded-md bg-[#9C683833] flex items-center justify-center text-[#000000] text-[1.25rem]">
                  {item.icon}
                </div>

                <h4 className="text-[1.1rem] mb-[0.4rem]">{item.title}</h4>
                <p className="text-[0.9rem] text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full bg-white py-[4rem] md:py-[5rem] px-[5%]">
        <div className="max-w-[70rem] mx-auto text-center">
          <h3 className="text-[1.7rem] md:text-[2rem] mb-[0.75rem]">
            How It Works
          </h3>
          <p className="text-gray-500 text-[0.95rem] mb-[3rem]">
            A seamless process to integrate wellness into your company culture.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1.5rem]">
            {[
              "Understand Needs",
              "Customize Program",
              "Deliver Sessions",
              "Continuous Support",
            ].map((step, i) => (
              <div
                key={i}
                className="
  rounded-[0.75rem]
  border border-[#9C6838]
  p-[2rem]
  transition-all duration-300 ease-out
  hover:scale-[1.03]
  hover:shadow-[0_16px_40px_rgba(156,104,56,0.22)]
"
              >
                <div className="w-[2rem] h-[2rem] mx-auto mb-[1rem] rounded-full bg-[#9C6838] text-white flex items-center justify-center text-[0.9rem] font-['Shantell_Sans']">
                  {i + 1}
                </div>
                <h4 className="text-[1rem] mb-[0.5rem]">{step}</h4>
                <p className="text-[0.85rem] text-gray-500">
                  {i === 0 &&
                    "We analyze your team's specific challenges and goals."}
                  {i === 1 &&
                    "Tailored workshops and support plans are designed."}
                  {i === 2 &&
                    "Our experts conduct engaging and impactful sessions."}
                  {i === 3 &&
                    "Ongoing follow-ups to ensure lasting positive change."}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full bg-white py-[4rem] md:py-[5rem] px-[5%]">
        <div className="max-w-[70rem] mx-auto text-center">
          <h3 className="text-[1.7rem] md:text-[2rem] mb-[3rem]">
            Why Organizations Trust Us
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1.5rem]">
            {[
              {
                icon: <LuUsers />,
                title: "Experienced Pros",
                desc: "Certified therapists and trainers with years of practice.",
              },
              {
                icon: <LuShieldCheck />,
                title: "Confidential & Safe",
                desc: "Strict ethical standards ensuring employee privacy.",
              },
              {
                icon: <LuScale />,
                title: "Custom Programs",
                desc: "Solutions tailored for your industry and company size.",
              },
              {
                icon: <LuTrendingUp />,
                title: "Measurable Impact",
                desc: "Focused on tangible morale and productivity improvements.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="border border-[#9C6838] rounded-[0.75rem] p-[1.75rem] text-left transition-all duration-300 ease-out
  hover:scale-[1.03]
  hover:shadow-[0_18px_45px_rgba(156,104,56,0.25)]"
              >
                <div className="w-[2.5rem] h-[2.5rem] mb-[1rem] rounded-md bg-[#9C6838] flex items-center justify-center text-[#ffffff] text-[1.25rem]">
                  {item.icon}
                </div>
                <h4 className="text-[1rem] mb-[0.4rem]">{item.title}</h4>
                <p className="text-[0.85rem] text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
