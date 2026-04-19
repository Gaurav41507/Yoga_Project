import React from "react";

// HERO IMAGE
import HeroImg from "../../assets/Med_Hero.jpg";

// CARD IMAGES
import AkashicRecordImg from "../../assets/Med1.jpg";
import TarotImg from "../../assets/Med2.jpg";
import AngelImg from "../../assets/Med3.jpg";
import ZibuImg from "../../assets/Med4.jpg";
import { useNavigate } from "react-router-dom";

export default function AkashicTarotSection() {
  const navigate = useNavigate();
  const cards = [
    {
      img: AkashicRecordImg,
      title: "Meditation Course",
      desc: "Guided practices for mindfulness and clarity.",
    },
    {
      img: TarotImg,
      title: "Pyramid Meditation",
      desc: "Amplify meditation depth using pyramid structures.",
    },
    {
      img: AngelImg,
      title: "Switchwords & Numbers",
      desc: "Simple words to switch your energy instantly.",
    },
    {
      img: ZibuImg,
      title: "Vedic Switchwords – Advanced",
      desc: "Powerful ancient sounds for manifestation.",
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
              Meditation & Spiritual Practices
            </h1>

            <p className="font-['Shantell_Sans']
    text-white
    text-[clamp(0.85rem,2.5vw,1rem)]
    leading-relaxed
    whitespace-normal
    max-w-full">
              Cultivating inner silence and focused intention.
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
                onClick={()=>navigate("/book")}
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
            hover:shadow-lg
            duration-300
            ease-in-out
            hover:scale-[1.05]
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
