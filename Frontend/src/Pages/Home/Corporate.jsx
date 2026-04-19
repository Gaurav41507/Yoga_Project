import React from "react";
import corporateImg from "../../assets/corporate.jpg";
import { useNavigate } from "react-router-dom";

export default function CorporateWellness() {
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
          flex
          flex-col
          lg:flex-row
          items-center
          justify-between
          gap-[3rem]
        "
      >
        {/* LEFT CONTENT */}
        <div className="w-full lg:w-[45%] text-left">
          <h2
            className="
              font-semibold
              text-[1.6rem]
              sm:text-[1.8rem]
              md:text-[2rem]
              xl:text-[2.2rem]
              leading-tight
              text-[#0F172A]
            "
          >
            Wellness for Industries & Corporate
          </h2>

          <p
            className="
              mt-[1.2rem]
              text-[0.95rem]
              sm:text-[1rem]
              md:text-[1.05rem]
              xl:text-[1.1rem]
              leading-relaxed
              text-[#475569]
              max-w-[95%]
            "
          >
            Healthy employees create thriving organizations. We offer tailored
            workshops, stress management seminars, and emotional support
            programs designed specifically for the workplace environment.
          </p>

          <button
  onClick={() => navigate("/corporate")}
  className="
    mt-[2rem]
    inline-flex
    items-center
    justify-center
    rounded-full
    bg-[#EFE4D8]
    px-[2.5rem]
    py-[1rem]
    text-[0.9rem]
    sm:text-[0.95rem]
    md:text-[1rem]
    font-semibold
    text-[#1E293B]

    shadow-[0_6px_0_#CFC2B4,0_10px_20px_rgba(0,0,0,0.15)]
    
    transition-all
    duration-300
    hover:-translate-y-[2px]
    hover:shadow-[0_4px_0_#CFC2B4,0_14px_24px_rgba(0,0,0,0.18)]
    active:translate-y-[2px]
    active:shadow-[0_2px_0_#CFC2B4,0_6px_12px_rgba(0,0,0,0.92)]
  "
>
  Explore Corporate Wellness
</button>

        </div>

        {/* RIGHT IMAGE */}
        <div
          className="
            w-full
            lg:w-[50%]
            flex
            justify-center
            lg:justify-end
          "
        >
          <div
            className="
              w-full
              max-w-[32rem]
              sm:max-w-[36rem]
              md:max-w-[38rem]
              xl:max-w-[42rem]
              rounded-[1.2rem]
              overflow-hidden
            "
          >
            <img
              src={corporateImg}
              alt="Corporate wellness team"
              className="w-full
    h-full
    object-cover
    transform
    transition-transform
    duration-700
    ease-[cubic-bezier(0.4,0,0.2,1)]
    hover:scale-[1.12]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
