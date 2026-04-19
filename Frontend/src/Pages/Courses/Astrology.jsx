import React from "react";

// HERO IMAGE
import HeroImg from "../../assets/Astrology.jpg";

// CARD IMAGES
import AkashicRecordImg from "../../assets/Astro1.jpg";
import TarotImg from "../../assets/Astro2.jpg";
import AngelImg from "../../assets/Astro3.jpg";
import ZibuImg from "../../assets/Astro4.jpg";
import { useNavigate } from "react-router-dom";

export default function AstrologySection() {
  const navigate = useNavigate();
  const cards = [
    {
      img: AkashicRecordImg,
      title: "Nadi Astrology",
      desc: "Traditional leaf reading insights for life's journey.",
    },
    {
      img: TarotImg,
      title: "Graphology Course",
      desc: "Understand personality through handwriting patterns.",
    },
    {
      img: AngelImg,
      title: "Face Reading",
      desc: "Analyze character and potential via facial features.",
    },
    {
      img: ZibuImg,
      title: "Signature Analysis",
      desc: "Craft a signature that projects success and stability.",
    },
  ];

  return (
    <section className="w-full bg-white px-[5%] py-[1rem] md:py-[2rem]">
      <div className="max-w-[80rem] mx-auto flex flex-col gap-[3rem]">
        {/* HERO */}
        <div className="relative w-full rounded-[1.25rem] overflow-hidden group cursor-pointer">
          <img
            src={HeroImg}
            alt="Akashic & Tarot"
            className="
              w-full
              h-[12rem]
              sm:h-[14rem]
              md:h-[16rem]
              xl:h-[18rem]
              object-cover
              transform-gpu
              transition-transform
              duration-700
              ease-out
              group-hover:scale-[1.12]
            "
          />

          {/* OVERLAY */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(0deg, rgba(46, 58, 51, 0.7) 0%, rgba(46, 58, 51, 0) 60%)",
            }}
          />

          {/* TEXT */}
          <div className="absolute inset-0 flex flex-col justify-end px-[6%] pb-[2rem] md:pb-[2.5rem] gap-[0.5rem]">
            <h1 className="font-[Poly] text-white text-[2rem] md:text-[2.25rem] leading-[3.2rem]">
              Astrology & Symbol Sciences
            </h1>

            <p className="font-['Shantell_Sans']
    text-white
    text-[clamp(0.85rem,2.5vw,1rem)]
    leading-relaxed
    whitespace-normal
    max-w-full">
              Interpreting the subtle signs written in nature, face, and script.
            </p>
          </div>
        </div>

        {/* CARDS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[2rem]">
          {cards.map((card, index) => (
            <div
              key={index}
              className="
        group
        bg-white
        rounded-[1.25rem]
        overflow-hidden
        flex
        flex-col
        transform-gpu
        transition-all
        duration-300
        ease-out
        hover:scale-[1.04]
        hover:shadow-[0_20px_50px_rgba(156,104,56,0.45)]
      "
            >
              {/* IMAGE WRAPPER */}
              <div className="overflow-hidden">
                <img
                  src={card.img}
                  alt={card.title}
                  className="
            w-full
            h-[10rem]
            object-cover
            transform-gpu
            transition-transform
            duration-500
            ease-out
            group-hover:scale-[1.12]
          "
                />
              </div>

              <div className="flex flex-col gap-[0.75rem] p-[1.25rem] flex-1">
                <h3 className="font-[Poly] text-[1.1rem] text-[#1F2937]">
                  {card.title}
                </h3>

                <p className="font-['Shantell_Sans'] text-[0.95rem] text-[#4B5563] leading-[1.5rem]">
                  {card.desc}
                </p>

                <button
                  onClick={() => navigate("/book")}
                  className="
            mt-auto
            self-center
            bg-[#A8733A]
            text-white
            font-[Poly]
            text-[0.9rem]
            px-[2.5rem]
            py-[0.5rem]
            rounded-full
            hover:bg-[#946530]
            transition
            duration-300
            ease-out
            hover:shadow-lg
            hover:scale-105
          "
                >
                  Enquire Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
