import React from "react";
import { useNavigate } from "react-router-dom";

// SECTION 2 ASSET
import LakeBG from "../../assets/lake-bg.png";


export default function WellnessSections() {
  const navigate = useNavigate();
  return (
    <section className="w-full font-inter overflow-hidden">

      <div
        className="
          relative w-full 
          min-h-[24rem] md:min-h-[30rem] 
          flex flex-col justify-center items-center 
          text-center px-[6%] py-[4rem]
        "
        style={{
          backgroundImage: `url(${LakeBG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/60"></div>

        <h2 className="relative z-10 text-white text-[1.5rem] md:text-[2rem] font-[Poly] leading-tight mb-[1rem]">
          Not sure which service is right for you?
        </h2>

        <button
           onClick={() => navigate("/book")}
          className="
            relative z-10
            bg-[#9C6838] text-white
            px-[2rem] py-[0.7rem]
            rounded-full
            font-medium text-[1rem]
            shadow-md
            hover:scale-[1.03] transition
          "
        >
          Talk To Our Team
        </button>
      </div>
    </section>
  );
}
