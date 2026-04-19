// src/components/OneOnOneConsultation.jsx
import React from "react";
import consultationImg from "../../assets/consultation.jpg";
import { useNavigate } from "react-router-dom";

export default function OneOnOneConsultation() {
    const navigate = useNavigate();
  return (
    <section
      className="w-full py-[3rem] md:py-[4rem] xl:py-[5rem]
      bg-[linear-gradient(244.84deg,rgba(255,255,255,0.8)_7.36%,rgba(156,104,56,0.3)_49.96%,#ffffff_97.08%)]"
    >
      <div className="max-w-[85rem] mx-auto px-[6%]">
        <div className="flex flex-col md:flex-row items-center gap-[2.5rem] md:gap-[4rem]">

          {/* LEFT IMAGE */}
          <div className="w-full md:w-[45%]">
            <div className="w-full overflow-hidden ">
              <img
                src={consultationImg}
                alt="One-on-One Consultation"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="w-full md:w-[50%]">
            <h2 className="text-[1.6rem] sm:text-[1.8rem] md:text-[2rem] xl:text-[2.2rem] font-semibold text-[#2E2A27] mb-[0.75rem]">
              One-on-One Consultation with Balarama Namrata
            </h2>

            <p className="text-[1rem] md:text-[1.05rem] xl:text-[1.1rem] leading-[1.7em] text-[#6B625B] max-w-[36rem] mb-[1.75rem]">
              Personal healing consultation with Balarama Namrata. A dedicated session to
              explore your needs and find the right path forward.
            </p>

            <button
            onClick={()=>navigate("/book")}
             className="bg-[#A06A3B] hover:bg-[#8C5C32] transition-colors text-white text-[0.95rem] md:text-[1rem] px-[2rem] py-[0.65rem] rounded-[0.5rem]">
              Book Now
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
