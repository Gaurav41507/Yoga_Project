import React from "react";
import { FiShield, FiZap, FiHeadphones } from "react-icons/fi";

export default function StepDetails({ booking, setBooking, onNext, step = 1 }) {
  const steps = ["Details", "Service", "Mode & Time", "Confirm"];

  return (
    <div className="w-full flex flex-col items-center">

      {/* ================= INTRO SECTION (OUTSIDE CARD) ================= */}
      <section className="w-full px-[1rem] sm:px-[2rem] lg:px-[4rem] pt-[2.5rem] pb-[1.5rem] text-center">
        <p className="uppercase tracking-[0.18em] text-[0.65rem] text-[#9C6838] mb-[0.5rem]">
          Introduction
        </p>

        <h1 className="font-[Poly] text-[1.4rem] sm:text-[1.8rem] lg:text-[2.1rem] leading-tight mb-[0.75rem]">
          Book Your Wellness Session
        </h1>

        <p className="text-[0.8rem] sm:text-[0.9rem] lg:text-[0.95rem] text-gray-600 max-w-[36rem] mx-auto mb-[1.8rem]">
          Take the first step towards a healthier you. Secure your spot in minutes.
        </p>

        {/* Features */}
        <div className="flex flex-wrap justify-center gap-[1.2rem]">
          <div className="flex items-center gap-[0.4rem] text-[0.75rem] sm:text-[0.85rem]">
            <FiShield className="text-[#9C6838]" />
            <span>Secure Booking</span>
          </div>
          <div className="flex items-center gap-[0.4rem] text-[0.75rem] sm:text-[0.85rem]">
            <FiZap className="text-[#9C6838]" />
            <span>Instant Confirmation</span>
          </div>
          <div className="flex items-center gap-[0.4rem] text-[0.75rem] sm:text-[0.85rem]">
            <FiHeadphones className="text-[#9C6838]" />
            <span>24/7 Support</span>
          </div>
        </div>
      </section>

      {/* ================= STEPPER ================= */}
      <div className="w-full flex justify-center px-[1rem] sm:px-[2rem] mb-[2.5rem]">
        <div className="w-full max-w-[42rem] relative">
          <div className="absolute top-[0.85rem] left-0 right-0 h-[2px] bg-gray-300"></div>

          <div className="relative flex justify-between">
            {steps.map((label, i) => {
              const active = step === i + 1;
              const completed = step > i + 1;

              return (
                <div key={label} className="flex flex-col items-center text-center w-full">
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
                    {i + 1}
                  </div>

                  <span
                    className={`
                      mt-[0.45rem] text-[0.65rem] sm:text-[0.75rem]
                      ${active ? "text-[#9C6838] font-medium" : "text-gray-500"}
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

      {/* ================= FORM CARD ================= */}
      <div className="w-full px-[1rem] sm:px-[2rem] lg:px-[4rem] pb-[3rem]">
        <div
          className="max-w-[60rem] mx-auto bg-white rounded-[1rem]
                     border border-gray-200 shadow-[0_8px_30px_rgba(0,0,0,0.06)]
                     p-[1.5rem] sm:p-[2rem] lg:p-[2.5rem]"
        >
          <p className="text-[0.65rem] tracking-[0.12em] text-[#9C6838] mb-[0.3rem]">
            STEP 1 OF 4
          </p>

          <h2 className="font-[Poly] text-[1.2rem] sm:text-[1.4rem] mb-[0.3rem]">
            Your Details
          </h2>

          <p className="text-[0.8rem] sm:text-[0.9rem] text-gray-600 mb-[1.5rem]">
            Please provide your contact information to proceed.
          </p>

          {/* Member Discount Box */}
          <div className="border border-dashed border-gray-400 rounded-[0.8rem] bg-[#F3F9FF]
                          p-[1rem] mb-[1.5rem] flex items-start gap-[0.6rem]">
            <input
              type="checkbox"
              checked={booking.isMember}
              onChange={(e) =>
                setBooking({ ...booking, isMember: e.target.checked })
              }
              className="mt-[0.15rem]"
            />
            <div>
              <p className="text-[0.8rem] font-medium">
                Are you a Gubbi Gudu member?
              </p>
              <p className="text-[0.7rem] sm:text-[0.75rem] text-gray-600">
                Select this to instantly apply a{" "}
                <span className="bg-[#DFF5E5] text-green-700 px-[0.4rem] py-[0.1rem] rounded-[0.3rem]">
                  50% discount
                </span>{" "}
                on your session.
              </p>
            </div>
          </div>

          {/* Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[1rem]">
            <div className="sm:col-span-2">
              <label className="block text-[0.75rem] mb-[0.3rem]">Full Name</label>
              <input
                placeholder="John Doe"
                className="w-full border rounded-[0.5rem] px-[0.8rem] py-[0.6rem] text-[0.85rem]"
                value={booking.name}
                onChange={(e) =>
                  setBooking({ ...booking, name: e.target.value })
                }
              />
            </div>

            <div>
              <label className="block text-[0.75rem] mb-[0.3rem]">Email ID</label>
              <input
                placeholder="you@example.com"
                className="w-full border rounded-[0.5rem] px-[0.8rem] py-[0.6rem] text-[0.85rem]"
                value={booking.email}
                onChange={(e) =>
                  setBooking({ ...booking, email: e.target.value })
                }
              />
            </div>

            <div>
              <label className="block text-[0.75rem] mb-[0.3rem]">Mobile Number</label>
              <input
                placeholder="(555) 123-4567"
                className="w-full border rounded-[0.5rem] px-[0.8rem] py-[0.6rem] text-[0.85rem]"
                value={booking.phone}
                onChange={(e) =>
                  setBooking({ ...booking, phone: e.target.value })
                }
              />
            </div>
          </div>

          {/* ================= NEW DROPDOWN FIELD ================= */}
          <div className="mt-[1.2rem]">
            <label className="block text-[0.75rem] mb-[0.3rem]">
              How did you hear about us? <span className="text-gray-400">(Optional)</span>
            </label>
            <select
              className="w-full border rounded-[0.5rem] px-[0.8rem] py-[0.8rem] text-[0.85rem] bg-white"
              value={booking.source || ""}
              onChange={(e) =>
                setBooking({ ...booking, source: e.target.value })
              }
            >
              <option value="">Select an option</option>
              <option value="google">Google Search</option>
              <option value="instagram">Instagram</option>
              <option value="facebook">Facebook</option>
              <option value="friend">Friend / Family</option>
              <option value="advertisement">Advertisement</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Footer Buttons */}
          <div className="flex justify-between items-center mt-[2rem]">
            <button className="text-[0.8rem] text-gray-500 hover:underline">
              Cancel
            </button>

            <button
              onClick={onNext}
              className="bg-[#9C6838] text-white text-[0.8rem] sm:text-[0.9rem]
                         px-[1.6rem] py-[0.6rem] rounded-[0.5rem] hover:opacity-90 transition"
            >
              Continue to Services →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
