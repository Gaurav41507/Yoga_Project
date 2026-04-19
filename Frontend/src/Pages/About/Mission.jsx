import React from "react";
import Gradient2 from "../../assets/Gradient_Green.png";
import ForestBG from "../../assets/Sunrise.png";
import WhatsAppIcon from "../../assets/Whatup.png";
import { BiConversation } from "react-icons/bi";

export default function MissionAndFinalCTA() {
  return (
    <section className="w-full font-inter relative">

      {/* INTERSECTION GRADIENT (NEW POSITION) */}
      <img
  src={Gradient2}
  alt="Gradient Overlay"
  className="
    absolute
    right-0
    top-1/2
    -translate-y-1/2
    w-[4rem]
    md:w-[6rem]
    lg:w-[8rem]
    xl:w-[10rem]
    opacity-100
    pointer-events-none
    z-40
  "
/>


      {/* ------------------ TOP GRADIENT SECTION ------------------ */}
      <div
        className="w-full px-4 md:px-10 lg:px-20 py-16 md:py-24 relative overflow-visible"
        style={{
          background:
            "linear-gradient(180deg, #7DDDD1 0%, #FFFFFF 100%), radial-gradient(102.39% 465.14% at 100% 0%, rgba(255,240,200,0.7) 0%, rgba(255,240,200,0) 55%)",
        }}
      >
        {/* Mission Text */}
        <p className="text-[#1F1F1F] text-[0.9rem] md:text-[1rem] font-medium mb-3">
          Mission
        </p>

        <h2 className="text-[#1F1F1F] text-[1.7rem] md:text-[2.3rem] font-medium leading-tight mb-6">
          Why Saamskriti Exists
        </h2>

        <div className="inline-block bg-white px-5 py-3 rounded-full shadow-sm hover:shadow-md transition hover:scale-[1.02]">
          <p className="text-[#1F1F1F] text-[0.9rem] md:text-[1rem] font-medium">
            Guiding you back to inner steadiness.
            <br />
            <span className="opacity-80">
              Emotional balance, mental strength and gentle personal power.
            </span>
          </p>
        </div>
      </div>

      {/* ------------------ FOREST CTA SECTION ------------------ */}
      <div
        className="relative w-full py-16 md:py-24 px-4 md:px-10 lg:px-20 bg-cover bg-center"
        style={{ backgroundImage: `url(${ForestBG})` }}
      >
        {/* Dark overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(105.69deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.25) 100%)",
          }}
        ></div>

        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-10">
          {/* LEFT TEXT BLOCK */}
          <div>
            <p className="font-medium text-[0.9rem] text-white mb-2">
              Ready to begin?
            </p>

            <h2 className="font-medium text-[1.8rem] md:text-[2.2rem] text-white leading-none mb-3">
              Start Your Healing Journey
            </h2>

            <p className="font-medium text-[1rem] text-white/90 mb-8">
              One conversation can gently change your direction.
            </p>

            {/* BUTTONS */}
            <div className="flex flex-wrap gap-4">
              <button className="px-6 py-[0.65rem] bg-[#3DA172] hover:bg-white/20 text-white rounded-full font-medium text-[1rem] transition">
                Start Your Healing Journey
              </button>

              <button className="px-6 py-[0.65rem] bg-white/20 text-white border border-white/40 rounded-full flex items-center gap-2 font-medium text-[1rem] backdrop-blur-md hover:bg-[#3DA172] transition">
                <BiConversation className="w-5 h-5" /> WhatsApp
              </button>
            </div>
          </div>

          {/* RIGHT WHATSAPP CARD */}
          <div className="flex items-center justify-start md:justify-end">
            <div className="rounded-2xl p-4 md:p-5 flex flex-row items-center gap-5 ">
              {/* Contact Info */}
              <div className="flex flex-col justify-center">
                <p className="text-white text-[0.8rem] leading-none opacity-90">
                  Call us
                </p>
                <p className="text-white font-medium text-[1rem] leading-none">
                  +91-98765-12345
                </p>
              </div>

              {/* WhatsApp Icon */}
              <img
                src={WhatsAppIcon}
                alt="WhatsApp Contact"
                className="w-16 h-16 rounded-xl object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
