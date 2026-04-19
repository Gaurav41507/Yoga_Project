import React from "react";
import { FiCheck } from "react-icons/fi";
import { LuBrainCircuit ,LuSparkles } from "react-icons/lu";


export default function StepService({ booking, setBooking, onNext, onBack, step = 2 }) {
  const steps = ["Details", "Service", "Mode & Time", "Confirm"];

  return (
    <div className="w-full flex flex-col items-center">

      {/* INTRO SECTION */}
      <section className="w-full px-[1rem] sm:px-[2rem] lg:px-[4rem] pt-[2.5rem] pb-[1.5rem] text-center">
        <h1 className="font-[Poly] text-[1.4rem] sm:text-[1.8rem] lg:text-[2.1rem] leading-tight mb-[0.5rem]">
          Select a Service
        </h1>

        <p className="text-[0.8rem] sm:text-[0.9rem] lg:text-[0.95rem] text-gray-600 max-w-[38rem] mx-auto">
          Choose the type of wellness journey you'd like to embark on today.
          We offer specialized sessions tailored to your needs.
        </p>
      </section>

      {/*  STEPPER */}
      <div className="w-full flex justify-center px-[1rem] sm:px-[2rem] mb-[2.5rem]">
        <div className="w-full max-w-[42rem] relative">

          {/* Base Line */}
          <div className="absolute top-[0.85rem] left-0 right-0 h-[3px] bg-gray-300"></div>

          {/* Active Line (1 → 2) */}
          <div className="absolute top-[0.85rem] left-0 w-[36%] h-[3px] bg-green-500"></div>

          <div className="relative flex justify-between">
            {steps.map((label, i) => {
              const index = i + 1;
              const active = step === index;
              const completed = step > index;

              return (
                <div key={label} className="flex flex-col items-center text-center w-full">

                  {/* Circle */}
                  <div
                    className={`
                      w-[1.6rem] h-[1.6rem] sm:w-[1.8rem] sm:h-[1.8rem]
                      rounded-full flex items-center justify-center
                      text-[0.7rem] sm:text-[0.8rem] z-10
                      ${completed ? "bg-green-500 text-white" : ""}
                      ${active ? "bg-[#9C6838] text-white" : ""}
                      ${!active && !completed ? "bg-gray-200 text-gray-600" : ""}
                    `}
                  >
                    {completed ? <FiCheck /> : index}
                  </div>

                  {/* Label */}
                  <span
                    className={`
                      mt-[0.45rem] text-[0.65rem] sm:text-[0.75rem]
                      ${completed ? "text-green-600 font-medium" : ""}
                      ${active ? "text-[#9C6838] font-medium" : ""}
                      ${!active && !completed ? "text-gray-500" : ""}
                    `}
                  >
                    {label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/*  SERVICE CARDS */}
      <div className="w-full px-[1rem] sm:px-[2rem] lg:px-[4rem] pb-[3rem]">
        <div className="max-w-[60rem] mx-auto">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[1.2rem] mb-[2rem]">

            {/* Therapy Card */}
            <button
              onClick={() => setBooking({ ...booking, category: "therapy" })}
              className={`
                w-full border rounded-[1rem] p-[1.5rem] sm:p-[2rem]
                text-center transition hover:shadow-md
                ${booking.category === "therapy"
                  ? "border-[#9C6838] bg-[#f6ede5]"
                  : "border-gray-300 bg-white"}
              `}
            >
              <div className="text-[1.5rem] mb-[0.8rem] flex justify-center items-center"><LuBrainCircuit/></div>
              <h3 className="font-[Poly] text-[1.1rem] mb-[0.4rem]">
                Therapy Services
              </h3>
              <p className="text-[0.8rem] sm:text-[0.85rem] text-gray-600">
                Professional guidance for mental health, counseling,
                and physical rehabilitation.
              </p>
            </button>

            {/* Healing Card */}
            <button
              onClick={() => setBooking({ ...booking, category: "healing" })}
              className={`
                w-full border rounded-[1rem] p-[1.5rem] sm:p-[2rem]
                text-center transition hover:shadow-md
                ${booking.category === "healing"
                  ? "border-[#9C6838] bg-[#f6ede5]"
                  : "border-gray-300 bg-white"}
              `}
            >
              <div className="text-[1.5rem] mb-[0.8rem] flex justify-center items-center"><LuSparkles/></div>
              <h3 className="font-[Poly] text-[1.1rem] mb-[0.4rem]">
                Healing Services
              </h3>
              <p className="text-[0.8rem] sm:text-[0.85rem] text-gray-600">
                Holistic approaches including Reiki, Tarot, Numerology,
                and Vastu consultation.
              </p>
            </button>

          </div>

          {/*  FOOTER BUTTONS */}
          <div className="flex justify-between items-center">
            <button
              onClick={onBack}
              className="text-[0.8rem] text-gray-500 hover:text-gray-700 transition"
            >
              ← Back
            </button>

            <button
              onClick={onNext}
              disabled={!booking.category}
              className={`text-[0.8rem] sm:text-[0.9rem]
                          px-[1.6rem] py-[0.6rem] rounded-[0.5rem] transition
                          ${booking.category
                            ? "bg-[#9C6838] text-white hover:opacity-90"
                            : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}
            >
              Continue →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
