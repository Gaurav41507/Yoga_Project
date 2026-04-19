import React from "react";
import { useNavigate } from "react-router-dom";
import LakeBG from "../../assets/lake-bg.png";

export default function WellnessSections() {
  const navigate = useNavigate();

  return (
    <section className="w-full font-inter overflow-hidden">
      <div
        className="
          relative w-full
          min-h-[22rem] sm:min-h-[26rem] md:min-h-[30rem] xl:min-h-[34rem]
          flex flex-col justify-center items-center
          text-center px-[6%]
        "
        style={{
          backgroundImage: `url(${LakeBG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
       
        <div className="absolute inset-0 bg-black/60"></div>

        {/* CONTENT */}
        <div className="relative z-10 max-w-[48rem] mx-auto">
          <h2
            className="
              font-[Poly]
              text-white
              text-[1.5rem]
              sm:text-[1.75rem]
              md:text-[2rem]
              xl:text-[2.25rem]
              leading-[1.25]
              mb-[1.25rem]
            "
          >
            Let’s build a healthier workplace together
          </h2>

          <p
            className="
              text-white/90
              text-[0.9rem]
              sm:text-[1rem]
              md:text-[1.05rem]
              max-w-[38rem]
              mx-auto
              mb-[1.75rem]
            "
          >
            Invest in your team’s well-being today for a more resilient tomorrow.
          </p>

          <button
            onClick={() => navigate("/book")}
            className="
              inline-flex items-center justify-center
              bg-[#9C6838]
              text-white
              px-[2.2rem] py-[0.75rem]
              rounded-full
              text-[0.95rem] sm:text-[1rem]
              font-medium
              shadow-[0_10px_30px_rgba(156,104,56,0.45)]
              hover:scale-[1.04]
              transition-all duration-300
            "
          >
            Talk To Our Team
          </button>
        </div>
      </div>
    </section>
  );
}
