import React from "react";
// IMPORT YOUR ASSETS
import ImgOne from "../assets/testimonial-1.jpg";
import ImgTwo from "../assets/testimonial-2.jpg";
import ImgThree from "../assets/testimonial-3.jpg";
import StartSection from "../Pages/Testimonials/Start"

export default function TestimonialsSection() {
  return (
    <>
    <section className="w-full bg-white px-[6%] py-[10rem] md:py-[10rem] xl:py-[10rem]">
      <div className="max-w-[75rem] mx-auto text-center">

        {/* HEADING */}
        <h2
          className="
            font-[Poly]
            text-[2rem]
            sm:text-[2.3rem]
            md:text-[2.5rem]
            xl:text-[2.8rem]
            leading-[1.2]
            text-[#243424]
            mb-[0.75rem]
          "
        >
          Real Stories. Real Healing.
        </h2>

        {/* SUBTEXT */}
        <p
          className="
            max-w-[35rem]
            font-['Shantell_Sans']
            mx-auto
            text-[1rem]
            md:text-[1.2rem]
            text-[#9B9B9B]
            leading-relaxed
            mb-[4rem]
          "
        >
          Words from the people who have trusted us with their journey towards
          balance, clarity, and peace.
        </p>

        {/* IMAGES GRID */}
         <div
  className="
    grid
    grid-cols-1
    sm:grid-cols-2
    lg:grid-cols-3
    gap-y-[2rem]
    gap-x-[1.25rem]
    md:gap-x-[2rem]
    place-items-center
  "
>
  {/* IMAGE 1 */}
  <div
    className="
      w-full
      max-w-[17rem]
      md:max-w-[18.5rem]
      xl:max-w-[25rem]
      h-[14rem]
      md:h-[16rem]
      xl:h-[22rem]
      overflow-hidden
      rounded-tl-[1.25rem]
      rounded-bl-[1.25rem]
    "
  >
    <img
      src={ImgOne}
      alt="Client testimonial"
      className="
        w-full
        h-full
        object-cover
        transition-transform
        duration-500
        ease-out
        hover:scale-120
      "
    />
  </div>

  {/* IMAGE 2 */}
  <div
    className="
      w-full
      max-w-[17rem]
      md:max-w-[18.5rem]
      xl:max-w-[25rem]
      h-[14rem]
      md:h-[16rem]
      xl:h-[22rem]
      overflow-hidden
    "
  >
    <img
      src={ImgTwo}
      alt="Client testimonial"
      className="
        w-full
        h-full
        object-cover
        transition-transform
        duration-500
        ease-out
        hover:scale-120
      "
    />
  </div>

  {/* IMAGE 3 */}
  <div
    className="
      w-full
      max-w-[17rem]
      md:max-w-[18.5rem]
      xl:max-w-[25rem]
      h-[14rem]
      md:h-[16rem]
      xl:h-[22rem]
      overflow-hidden
      rounded-tr-[1.25rem]
      rounded-br-[1.25rem]
    "
  >
    <img
      src={ImgThree}
      alt="Client testimonial"
      className="
        w-full
        h-full
        object-cover
        transition-transform
        duration-500
        ease-out
        hover:scale-120
      "
    />
  </div>
</div>

      </div>
    </section>

    <StartSection/>
    </>
  );
}
