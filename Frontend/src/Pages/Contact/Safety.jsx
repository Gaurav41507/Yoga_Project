import React from "react";
import {
  FiLock,
  FiShield,
  FiCheckCircle,
  FiUserCheck,
} from "react-icons/fi";

const DATA = [
  {
    icon: FiLock,
    title: "Confidential care",
    desc: "Your stories stay private and are shared with no one without consent.",
  },
  {
    icon: FiShield,
    title: "Ethical practice",
    desc: "We follow professional guidelines, boundaries and clear agreements.",
  },
  {
    icon: FiCheckCircle,
    title: "Safe environment",
    desc: "Warm, non judgemental spaces online and in clinic for honest sharing.",
  },
  {
    icon: FiUserCheck,
    title: "Qualified support",
    desc: "Experienced professionals trained in both psychological and holistic care.",
  },
];

export default function PrivacySafety() {
  return (
    <section className="w-full bg-white py-[4rem] px-[1rem] sm:px-[2rem]">
      {/* Heading */}
      <div className="max-w-[90rem] mx-auto text-center mb-[3rem]">
        <h2 className="text-[1.5rem] sm:text-[1.75rem] font-medium text-gray-900">
          Privacy & safety
        </h2>
        <p className="mt-[0.75rem] text-[0.875rem] sm:text-[0.95rem] text-gray-500 font-medium">
          Foundations that keep your healing space protected and respectful.
        </p>
      </div>

      {/* Cards */}
      <div
        className="
          max-w-[90rem] mx-auto
          grid grid-cols-1
          md:grid-cols-2
          xl:grid-cols-4
          gap-[1.5rem]
        "
      >
        {DATA.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="
                group
                flex items-center gap-[1rem]
                rounded-[0.75rem]
                border border-gray-200
                px-[1.25rem] py-[1.25rem]
                bg-white
                transition-all duration-300 ease-out
                hover:scale-[1.03]
                hover:shadow-[0_0.75rem_2rem_rgba(218,165,32,0.25)]
              "
            >
              {/* Icon */}
              <div
                className="
                  flex items-center justify-center
                  w-[2.5rem] h-[2.5rem]
                  rounded-full
                  bg-[#FFF5DB]
                  flex-shrink-0
                  transition-all duration-300
                  group-hover:shadow-[0_0_1rem_rgba(218,165,32,0.6)]
                "
              >
                <Icon
                  size="1.25rem"
                  className="
                    text-[#8B6C2F]
                    transition-transform duration-300
                    group-hover:scale-110
                  "
                />
              </div>

              {/* Text */}
              <div className="flex flex-col justify-center">
                <h3
                  className="
                    text-[0.9rem]
                    font-medium
                    text-gray-900
                    leading-[100%]
                  "
                >
                  {item.title}
                </h3>
                <p
                  className="
                    mt-[0.4rem]
                    text-[0.8125rem]
                    font-medium
                    text-gray-500
                    leading-[1.25rem]
                  "
                >
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
