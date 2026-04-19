import React from "react";

// IMPORT YOUR IMAGES FROM ASSETS
import Img1 from "../../assets/U1.png";
import Img2 from "../../assets/U2.png";
import Img3 from "../../assets/U3.png";
import Img4 from "../../assets/U4.png";
import Img5 from "../../assets/U5.png";
import Img6 from "../../assets/U6.png";
import Img7 from "../../assets/U7.png";
import Img8 from "../../assets/U8.png";
import Img9 from "../../assets/U9.png";

import { CiStar } from "react-icons/ci";
import { FaRegStar } from "react-icons/fa";

import { useNavigate } from "react-router-dom";

import LakeBG from "../../assets/lake-bg.png";

const Card = ({ image, quote, name, role, dark }) => {
  return (
    <div
      className={`
    w-full
    rounded-[0.75rem]
    border
    px-[1.5rem]
    py-[2rem]
    flex
    flex-col
    items-center
    text-center
    gap-[1.25rem]

    transition-all
    duration-300
    ease-out
    transform-gpu
    hover:scale-[1.05]
    hover:-translate-y-[4px]
    hover:shadow-[0_14px_40px_rgba(156,104,56,0.6)]

    ${
      dark
        ? "bg-[#9C683859] text-black border-[#000000] border-2"
        : "bg-white text-black border-[#000000] border-2"
    }
  `}
    >
      {/* AVATAR */}
      <div className="w-[3.5rem] h-[3.5rem] rounded-full border-[2px] border-[#9C6838] overflow-hidden">
        <img src={image} alt={name} className="w-full h-full object-cover" />
      </div>

      {/* QUOTE */}
      <p className="text-[0.95rem] md:text-[1rem] leading-[1.6] max-w-[20rem]">
        “{quote}”
      </p>

      {/* NAME */}
      <div className="mt-[0.5rem]">
        <p className="font-semibold text-[0.95rem]">{name}</p>
        <p className="text-[0.75rem] tracking-wide uppercase opacity-80">
          {role}
        </p>
      </div>
    </div>
  );
};

export default function TestimonialsSection() {
  const navigate = useNavigate();
  return (
    <>
      <section className="w-full bg-white px-[6%] py-[2rem] md:py-[2rem] xl:py-[2rem]">
        <div className="max-w-[75rem] mx-auto flex flex-col gap-[4rem]">
          <div className="flex flex-col gap-[2.5rem]">
            <h2 className="text-center font-[Poly] text-[1.5rem] md:text-[1.75rem]">
              Individual Therapy
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[2rem]">
              <Card
                dark
                image={Img1}
                quote="I’ve been there twice.. Once for facelift where I truly could feel the energy shift and 2nd time for Akashic record reading where I could clearly make my life decisions. Namratha is magic and the universe is so kind to her which reflects in every action of hers Keep Growing and Glowing Stay blessed 🌸 Be 🌸 Breathe 🌸 Blossom 🌸"
                name="Rahul V."
                role="Facelift & Akashic Record"
              />

              <Card
                dark
                image={Img2}
                quote="I received excellent treatment at Samskruti – Therapy and Healing Clinic. The doctors and physiotherapists provided exceptional care during my scheduled medical procedure. The fees were reasonable at 2000. Highly recommended!"
                name="Priya S."
                role="Psychotherapy"
              />

              <Card
                dark
                image={Img3}
                quote="I got Aura scanning and analysis done, with chakra healing also. It was an insightful experience, the process helped me understand about myself and after the healing session, I had a huge Positive impact in life, like I could feel the good difference 🙌🙌"
                name="Anjali R."
                role="Healing & Aura Scan"
              />
            </div>
          </div>

          <div className="flex flex-col gap-[2.5rem]">
            <h2 className="text-center font-[Poly] text-[1.5rem] md:text-[1.75rem]">
              Healing & Energy Work
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[2rem]">
              <Card
                image={Img4}
                quote="The Reiki sessions helped release tension I didn't know I was holding. I left feeling lighter and more grounded."
                name="Vikram S."
                role="Reiki Healing"
              />

              <Card
                image={Img5}
                quote="I was skeptical at first, but the Chakra Balancing session brought a sense of calm I hadn't felt in months."
                name="Meera N."
                role="Chakra Healing"
              />

              <Card
                image={Img6}
                quote="Crystal healing was a subtle but powerful experience. The environment is so peaceful and welcoming."
                name="Sneha P."
                role="Crystal Therapy"
              />
            </div>
          </div>

          <div className="flex flex-col gap-[2.5rem]">
            <h2 className="text-center font-[Poly] text-[1.5rem] md:text-[1.75rem]">
              Courses & Learning
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[2rem]">
              <Card
                dark
                image={Img7}
                quote="I had an excellent experience at Samskruti Therapy And Healing Clinic. Ms. Balarama Namrata provided a beacon of healing and compassion during my scheduled medical procedure. The in-house chemist and testing made the process convenient, and the short wait time was a plus. Highly recommend! A beacon of healing."
                name="Karthi V."
                role="Reiki Level 1 Course"
              />

              <Card
                dark
                image={Img8}
                quote="Learning numerology here completely changed how I look at numbers and life patterns. The sessions were practical, detailed, and easy to understand. I now use numerology confidently in my daily and professional decisions."
                name="Sunita M."
                role="Numerology Mastery"
              />

              <Card
                dark
                image={Img9}
                quote="This meditation course brought discipline and clarity into my daily routine. The step-by-step guidance made meditation easy to follow and sustain. I feel more focused, calm, and mentally balanced than before."
                name="Rohan D."
                role="Meditation Course"
              />
            </div>
          </div>
        </div>

        <div className="relative mt-[8rem] mb-10 px-4 py-10 flex justify-center">
          <div
            className="
    absolute
    top-1/2
    left-1/2
    -translate-x-1/2
    w-screen
    h-[0.07rem]
    bg-[#9C6838]
    opacity-60
    z-0
  "
          />

          {/* TESTIMONIAL CARD */}
          <div
            className="
      relative
      z-10
      w-full
      max-w-[50rem]
      bg-[#E6D6C6]
      rounded-[1.2rem]
      px-[2rem]
      sm:px-[3rem]
      py-[5.5rem]
      text-center
    "
          >
            {/* STARS */}
            <div className="flex justify-center gap-[0.3rem] mb-[1.25rem]">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className="text-[1rem] text-[#243424]">
                  <FaRegStar />
                </span>
              ))}
            </div>

            {/* QUOTE */}
            <p
              className="
        font-[Poly]
        text-[1rem]
        sm:text-[1.25rem]
        leading-[1.7]
        text-[#000000]
        max-w-[40rem]
        mx-auto
        mb-[1.5rem]
      "
            >
              "BloomWellness isn't just a clinic; it's a sanctuary. From the
              moment you walk in, you feel safe. The holistic approach helped me
              heal not just my mind, but my spirit too."
            </p>

            {/* AUTHOR */}
            <p
              className="
        font-[Poly]
        text-[0.9rem]
        text-[#243424]
        opacity-90
      "
            >
              — Priya Sharma, Long-term Client
            </p>
          </div>
        </div>
      </section>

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
    </>
  );
}
