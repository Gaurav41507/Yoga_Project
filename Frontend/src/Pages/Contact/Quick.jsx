import React from "react";
import { FiPhone } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { HiOutlineMail, HiOutlineLocationMarker } from "react-icons/hi";

export default function QuickContact() {
  return (
    <section
      className="w-full px-4 md:px-10 lg:px-16 xl:px-24 py-12 md:py-20 font-inter"
      style={{
        background:
          "radial-gradient(101.48% 586.9% at 0% 0%, rgba(61, 161, 114, 0.12) 0%, rgba(61, 161, 114, 0) 60%)",
      }}
    >
      {/* Heading Row */}
      <div className="flex flex-col md:flex-row justify-between md:items-start gap-4 mb-10">
        <div>
          <p className="text-[0.8125rem] font-medium opacity-70 tracking-wide">
            QUICK CONTACT
          </p>
          <h2 className="text-[1.1rem] md:text-[1.2rem] font-medium leading-[100%] mt-1">
            Reach us in one tap
          </h2>
        </div>

        <p className="text-[0.8125rem] font-medium opacity-70 md:pt-3">
          Choose the channel that feels easiest today.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">

        {/* Phone */}
        <div className="group bg-[#F7F9F4] rounded-xl px-5 py-4 flex items-center gap-3 transition-all duration-300 ease-out shadow-[0_2px_6px_rgba(0,0,0,0.03)] hover:scale-[1.03] hover:shadow-[0_0_12px_rgba(61,161,114,0.4)]">
          <FiPhone className="text-[#3C5C49] text-[1.4rem] group-hover:text-green-700 transition-all duration-300" />
          <div className="flex flex-col">
            <p className="text-[0.8125rem] font-medium">Phone</p>
            <p className="text-[0.8125rem] font-medium opacity-70 leading-[100%]">
              +91-98765-12345
            </p>
          </div>
        </div>

        {/* WhatsApp */}
        <div className="group bg-[#F7F9F4] rounded-xl px-5 py-4 flex items-center gap-3 transition-all duration-300 ease-out shadow-[0_2px_6px_rgba(0,0,0,0.03)] hover:scale-[1.03] hover:shadow-[0_0_12px_rgba(61,161,114,0.4)]">
          <FaWhatsapp className="text-[#3C5C49] text-[1.4rem] group-hover:text-green-700 transition-all duration-300" />
          <div className="flex flex-col">
            <p className="text-[0.8125rem] font-medium">WhatsApp</p>
            <p className="text-[0.8125rem] font-medium opacity-70 leading-[100%]">
              Chat for quick queries
            </p>
          </div>
        </div>

        {/* Email */}
        <div className="group bg-[#F7F9F4] rounded-xl px-5 py-4 flex items-center gap-3 transition-all duration-300 ease-out shadow-[0_2px_6px_rgba(0,0,0,0.03)] hover:scale-[1.03] hover:shadow-[0_0_12px_rgba(61,161,114,0.4)]">
          <HiOutlineMail className="text-[#3C5C49] text-[1.4rem] group-hover:text-green-700 transition-all duration-300" />
          <div className="flex flex-col">
            <p className="text-[0.8125rem] font-medium">Email</p>
            <p className="text-[0.8125rem] font-medium opacity-70 leading-[100%]">
              info@samskruticlinic.world
            </p>
          </div>
        </div>

        {/* Location */}
        <div className="group bg-[#F7F9F4] rounded-xl px-5 py-4 flex items-center gap-3 transition-all duration-300 ease-out shadow-[0_2px_6px_rgba(0,0,0,0.03)] hover:scale-[1.03] hover:shadow-[0_0_12px_rgba(61,161,114,0.4)]">
          <HiOutlineLocationMarker className="text-[#3C5C49] text-[1.4rem] group-hover:text-green-700 transition-all duration-300" />
          <div className="flex flex-col">
            <p className="text-[0.8125rem] font-medium">Location</p>
            <p className="text-[0.8125rem] font-medium opacity-70 leading-[100%]">
              Koramangala, Bengaluru
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
