import React from "react";
import { Heart, BookOpen, Sun, Shield, Smile } from "lucide-react";
import { FiUsers, FiAward, FiUserCheck } from "react-icons/fi";
import { LuShieldCheck } from "react-icons/lu";

export default function ApproachAndTrust() {
  return (
    <section className="w-full font-[Poly] text-[#243424]">
      <div className="w-full bg-white py-[4rem] md:py-[5rem] xl:py-[6rem] px-[10%]">
        <div className="max-w-[85rem] mx-auto text-center">
          <h2 className="text-[1.6rem] md:text-[2rem] xl:text-[2.2rem] mb-[0.75rem]">
            Our Approach
          </h2>

          <p className="text-[1.125rem] leading-[1.8rem] tracking-[-0.0225rem] max-w-[38rem] mx-auto mb-[3rem]">
            We blend professional expertise with genuine human warmth to support
            your unique journey.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1.5rem]">
            {approachCards.map((item, i) => (
              <div
                key={i}
                className="
    group
    bg-[#e1d1c3]
    border-2 border-[#000000]
    rounded-[0.75rem]
    p-[2rem]
    flex flex-col items-center
    text-center
    transition-all duration-300 ease-out
    hover:scale-[1.03]
    hover:-translate-y-[4px]
    hover:shadow-[0_20px_50px_rgba(156,104,56,0.45)]
  "
              >
                <span
  className="
    w-[3rem] h-[3rem]
    bg-white
    rounded-full
    flex items-center justify-center
    mb-[1rem]
    transition-all duration-300
    group-hover:bg-[#946530]
    hover:shadow-[0_20px_50px_rgba(156,104,56,0.65)]
  "
>
  <item.icon
    size={20}
    className="text-[#243424] transition-colors duration-300 group-hover:text-white"
  />
</span>


                <h3 className="mb-[0.5rem] text-[1.125rem]">{item.title}</h3>

                <p className="text-[1.125rem] leading-[1.8rem] tracking-[-0.0225rem]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* WHY PEOPLE TRUST US */}
      <div className="w-full bg-[#CDB49C] py-[4rem] md:py-[5rem] xl:py-[6rem] px-[10%]">
        <div className="max-w-[85rem] mx-auto text-center">
          <h2 className="text-[1.6rem] md:text-[2rem] xl:text-[2.2rem] mb-[3rem]">
            Why People Trust Us
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1.5rem]">
            {trustCards.map((item, i) => (
              <div
                key={i}
                className="
    group
    bg-[#e1d1c3]
    border-2 border-[#000000]
    rounded-[0.75rem]
    p-[2rem]
    flex flex-col items-center
    text-center
    transition-all duration-300 ease-out
    hover:scale-[1.03]
    hover:-translate-y-[4px]
    hover:shadow-[0_20px_50px_rgba(156,104,56,0.65)]
  "
              >
                <span
  className="
    w-[3rem] h-[3rem]
    bg-white
    rounded-full
    flex items-center justify-center
    mb-[1rem]
    transition-all duration-300
    group-hover:bg-[#946530]
    hover:shadow-[0_20px_50px_rgba(156,104,56,0.65)]
  "
>
  <item.icon
    size={20}
    className="text-[#243424] transition-colors duration-300 group-hover:text-white"
  />
</span>


                <h3 className="mb-[0.5rem] text-[1.125rem]">{item.title}</h3>

                <p className="text-[1.125rem] leading-[1.8rem] tracking-[-0.0225rem]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/*  DATA  */

const approachCards = [
  {
    icon: Heart,
    title: "Compassionate Care",
    desc: "We lead with empathy, ensuring you feel respected and valued at every step.",
  },
  {
    icon: BookOpen,
    title: "Evidence-Based",
    desc: "Our methods are grounded in proven therapeutic and educational practices.",
  },
  {
    icon: Sun,
    title: "Holistic Healing",
    desc: "We address the mind, body, and spirit for comprehensive well-being.",
  },
  {
    icon: LuShieldCheck,
    title: "Safe Environment",
    desc: "Your privacy and emotional safety are our absolute highest priorities.",
  },
];

const trustCards = [
  {
    icon: FiUsers,
    title: "Experienced",
    desc: "Years of professional practice in clinical and holistic fields.",
  },
  {
    icon: FiAward,
    title: "Ethical",
    desc: "Strict adherence to professional codes of conduct and ethics.",
  },
  {
    icon: FiUserCheck,
    title: "Personalized",
    desc: "Treatment plans designed specifically for your unique needs.",
  },
  {
    icon: Smile,
    title: "Positive Impact",
    desc: "Hundreds of lives transformed through our supportive care.",
  },
];
