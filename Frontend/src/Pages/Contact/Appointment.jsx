import React from "react";
import {
  LuPhone,
  LuMessageCircle,
  LuMail,
  LuMapPin,
  LuClock,
  LuZap,
  LuUsers,
} from "react-icons/lu";

export default function ContactSupportSection() {
  return (
    <section className="w-full bg-white">

      {/* TOP SUPPORT CARDS */}
      <section
        className="w-full py-[4rem] md:py-[5rem]"
        style={{
          background:
            "linear-gradient(200.84deg, rgba(255, 255, 255, 0.8) 7.36%, rgba(156, 104, 56, 0.3) 49.96%, #FFFFFF 97.08%)",
        }}
      >
        <div className="max-w-[90%] xl:max-w-[85%] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1.5rem]">

          {[
            {
              icon: <LuPhone />,
              title: "Call Us",
              desc: "Speak directly with our warm support team.",
            },
            {
              icon: <LuMessageCircle />,
              title: "WhatsApp Chat",
              desc: "Quick, comfortable conversation anytime.",
            },
            {
              icon: <LuMail />,
              title: "Email Support",
              desc: "Write to us at your own pace and time.",
            },
            {
              icon: <LuMapPin />,
              title: "Visit the Center",
              desc: "Meet us in a calm, welcoming space.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="
                group
                bg-white/70
                backdrop-blur
                rounded-[1rem]
                px-[1.75rem]
                py-[2.25rem]
                text-center
                shadow-[0_10px_40px_rgba(0,0,0,0.08)]
                flex
                flex-col
                items-center
                gap-[1rem]
                transition-all
                duration-300
                ease-out
                hover:-translate-y-[0.35rem]
                hover:scale-[1.03]
                hover:shadow-[0_20px_60px_rgba(0,0,0,0.15)]
              "
            >
              <div className="w-[3.2rem] h-[3.2rem] rounded-full border border-[#9C6838] flex items-center justify-center text-[#9C6838] text-[1.4rem] transition-all
    duration-300
    group-hover:bg-[#9C6838]
    group-hover:text-white
    group-hover:scale-[1.1]">
                {item.icon}
              </div>
              <h3 className="font-[Poly] text-[1.1rem] text-[#1F2937]">
                {item.title}
              </h3>
              <p className="text-[0.95rem] text-[#4B5563] leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* INFO STRIP */}
     
<div className="w-full px-[5%] mt-[3rem] md:mt-[3.5rem]">
  <div className="
    max-w-[85%]
    mx-auto
    bg-white
    rounded-[1rem]
    shadow-[0_15px_60px_rgba(0,0,0,0.15)]
    px-[2rem]
    py-[1.75rem]
    grid
    grid-cols-1
    md:grid-cols-3
    gap-[1.5rem]
    text-left
  ">
    <div className="flex items-center justify-center gap-[0.75rem]">
      <LuClock className="text-[#9C6838] text-[1.3rem]" />
      <div>
        <p className="font-medium text-[#1F2937]">Working Hours</p>
        <p className="text-[0.9rem] text-[#6B7280]">
          Mon – Sat, 9am – 7pm
        </p>
      </div>
    </div>

    <div className="flex items-center justify-center gap-[0.75rem]">
      <LuZap className="text-[#9C6838] text-[1.3rem]" />
      <div>
        <p className="font-medium text-[#1F2937]">Typical Response</p>
        <p className="text-[0.9rem] text-[#6B7280]">
          Within 2 hours
        </p>
      </div>
    </div>

    <div className="flex items-center justify-center gap-[0.75rem]">
      <LuUsers className="text-[#9C6838] text-[1.3rem]" />
      <div>
        <p className="font-medium text-[#1F2937]">Support</p>
        <p className="text-[0.9rem] text-[#6B7280]">
          Online & In-Person
        </p>
      </div>
    </div>
  </div>
</div>


      {/* OUR CENTER */}
      <section className="w-full px-[5%] py-[4rem] md:py-[5rem]">
        <div className="max-w-[85%] mx-auto bg-white border border-[#9C6838]  rounded-[1.25rem] p-[2rem] md:p-[3rem] grid grid-cols-1 lg:grid-cols-2 gap-[2rem] items-center">

          {/* LEFT CONTENT */}
          <div>
            <h2 className="font-[Poly] text-[1.6rem] md:text-[1.9rem] text-[#111827] mb-[0.75rem]">
              Our Center
            </h2>
            <p className="text-[0.95rem] text-[#4B5563] leading-relaxed mb-[1.25rem] max-w-[28rem]">
              A peaceful sanctuary in the heart of the city, designed for your comfort and privacy.
            </p>

            <p className="font-medium text-[#111827]">
              Wellness Center HQ
            </p>
            <p className="text-[0.95rem] text-[#4B5563] mt-[0.3rem]">
              105 4th block, 80, 16th Main Rd, Koramangala 3 Block, Koramangala, <br />
              Bengaluru, Karnataka 560034, India
            </p>
            <p className="text-[0.95rem] text-[#4B5563] mt-[0.3rem]">
              Contact details
              8904456759 / 7829751515
            </p>

            <a
              href="https://www.google.com/maps/place/Saamskriti+wellness"
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-block
                mt-[1.75rem]
                px-[1.75rem]
                py-[0.8rem]
                rounded-[0.6rem]
                border
                border-[#9C6838]
                text-[#9C6838]
                font-medium
                text-[0.95rem]
                bg-white
                shadow-[0_10px_25px_rgba(156,104,56,0.35)]
                hover:bg-[#9C6838]
                hover:text-white
                transition-all
              "
            >
              Get Directions on Google Maps
            </a>
          </div>

          {/* MAP */}
          <div className="
  w-full
  overflow-hidden
  rounded-[1rem]
  border
  
  transition-transform
  duration-300
  hover:scale-[1.01]
">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.566290625181!2d77.62520717454602!3d12.935573515668223!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae15e7bd614f2b%3A0x9323933a32961a20!2sSaamskriti%20wellness!5e0!3m2!1sen!2sin!4v1765599877383!5m2!1sen!2sin"
              className="w-full h-[18rem] sm:h-[20rem] md:h-[22rem] lg:h-[24rem]"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </section>
  );
}
