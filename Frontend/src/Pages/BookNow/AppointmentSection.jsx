import React, { useEffect } from "react";
import { FiPhone, FiMail } from "react-icons/fi";
import { BsWhatsapp } from "react-icons/bs";
import { GoLocation } from "react-icons/go";
import { FiStar } from "react-icons/fi";
import { HiOutlineShieldCheck } from "react-icons/hi";
import { LuHeart } from "react-icons/lu";

export default function AppointmentPage() {


  useEffect(() => {
  
    const hash = window.location.hash;
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 300); 
      }
    }
  }, []);

  return (
    <div className="font-inter font-medium text-[0.813rem] leading-[1] text-black">

     
      {/* TOP HEADER SECTION */}
     
      <section
        className="w-full px-[5%] py-10"
        style={{
          background:
            "linear-gradient(90deg, #FFF5D9 0%, #FFFFFF 60%, #FFFFFF 100%)",
        }}
      >
        <div className="w-full max-w-[90rem] mx-auto flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">

          {/* LEFT TEXT */}
          <div>
            <h2 className="text-[1.4rem] font-semibold">
              You're in safe, experienced hands
            </h2>
            <p className="opacity-70">
              Calm, private spaces with psychological and holistic support.
            </p>
          </div>

          {/* RIGHT ICON TEXT ITEMS */}
          <div className="flex flex-wrap gap-6 text-[0.85rem]">
            <div className="flex items-center gap-2">
              <FiStar className="text-[#2CA46C]" />
              <span>14+ Years Experience</span>
            </div>

            <div className="flex items-center gap-2">
              <HiOutlineShieldCheck className="text-[#2CA46C]" />
              <span>Confidential Sessions</span>
            </div>

            <div className="flex items-center gap-2">
              <LuHeart className="text-[#2CA46C]" />
              <span>Holistic + Psychological Care</span>
            </div>
          </div>
        </div>
      </section>

      
      {/* MAIN APPOINTMENT SECTION */}
      
      <section
        className="
          w-full relative overflow-hidden bg-white
          px-[5%] py-16
        "
        style={{
          background:
            "linear-gradient(0deg, #FFFFFF, #FFFFFF), radial-gradient(100.38% 1147.22% at 0% 100%, rgba(242, 211, 107, 0.25) 0%, rgba(242, 211, 107, 0) 60%)",
        }}
      >
        <div className="w-full max-w-[90rem] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* LEFT FORM SECTION */}
         
<div id="appointment-details"  className="w-full">
  <h2 className="text-[1.45rem] mb-6 font-semibold">Appointment details</h2>

  {/* First Row */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    <input
      placeholder="Name"
      className="w-full px-4 py-3 rounded-lg 
                 placeholder:text-black/50 text-[0.9rem] outline-none"
                 style={{
                    background: "linear-gradient(96.57deg, rgba(125, 221, 209, 0.28) 0%, rgba(250, 250, 243, 0.9) 100%)"

                 }}
    />

    <input
      placeholder="Phone"
      className="w-full px-4 py-3 rounded-lg 
                 placeholder:text-black/50 text-[0.9rem] outline-none"
                 style={{
                    background: "linear-gradient(96.57deg, rgba(125, 221, 209, 0.28) 0%, rgba(250, 250, 243, 0.9) 100%)"

                 }}
    />
  </div>

  {/* More Inputs */}
  <input
    placeholder="Email (optional)"
    className="w-full px-4 py-3 rounded-lg 
               placeholder:text-black/50 text-[0.9rem] outline-none mt-4"
               style={{
                    background: "linear-gradient(96.57deg, rgba(125, 221, 209, 0.28) 0%, rgba(250, 250, 243, 0.9) 100%)"

                 }}
  />

  <input
    placeholder="Select service"
    className="w-full px-4 py-3 rounded-lg 
               placeholder:text-black/50 text-[0.9rem] outline-none mt-4"
               style={{
                    background: "linear-gradient(96.57deg, rgba(125, 221, 209, 0.28) 0%, rgba(250, 250, 243, 0.9) 100%)"

                 }}
  />

  <input
    placeholder="Preferred date"
    className="w-full px-4 py-3 rounded-lg
               placeholder:text-black/50 text-[0.9rem] outline-none mt-4"
               style={{
                    background: "linear-gradient(96.57deg, rgba(125, 221, 209, 0.28) 0%, rgba(250, 250, 243, 0.9) 100%)"

                 }}
  />

  <p className="mt-4 opacity-70">
    We confirm personally within a few hours.
  </p>

  <button className="bg-[#2CA46C] text-white px-10 py-3 rounded-full mt-6 text-[1rem] hover:scale-105 transition-all duration-300 hover:bg-[#176c40]">
    Book appointment
  </button>

  {/* Badges */}
  <div className="flex flex-wrap gap-3 mt-6">
    <span className="px-4 py-2 bg-[#E2F7E7] text-[#2F9E44] rounded-full text-[0.75rem]">
      Success: You’ll receive a confirmation message.
    </span>

    <span className="px-4 py-2 bg-[#FFF1D8] text-[#AA7A2E] rounded-full text-[0.75rem]">
      If your slot is full, we’ll suggest nearby times.
    </span>
  </div>
</div>


          {/* RIGHT CONTACT SECTION */}
          <div className="w-full">
            <h3 className="text-[1.25rem] font-semibold mb-6">Prefer to talk first?</h3>

            <div className="flex flex-col gap-5">
              <div className="flex items-start gap-4">
                <FiPhone className="text-[1.3rem] text-[#2CA46C]" />
                <p><strong>Phone</strong><br />+91 78297 51515</p>
              </div>

              <div className="flex items-start gap-4">
                <BsWhatsapp className="text-[1.3rem] text-[#2CA46C]" />
                <p><strong>WhatsApp</strong><br />Chat for quick questions</p>
              </div>

              <div className="flex items-start gap-4">
                <FiMail className="text-[1.3rem] text-[#2CA46C]" />
                <p><strong>Email</strong><br />info@samskruticlinic.world</p>
              </div>

              <div className="flex items-start gap-4">
                <GoLocation className="text-[1.3rem] text-[#2CA46C]" />
                <p><strong>Clinic</strong><br />Koramangala, Bengaluru</p>
              </div>
            </div>

            <p className="mt-4 opacity-70">
              Choose the channel that feels easiest today.
            </p>

            {/* QR BOX */}
            <div className="w-full mt-8 flex items-center gap-4 bg-[#EEF5EC] rounded-xl px-4 py-4">
              <div className="w-16 h-16 bg-[#D0DCCF] rounded-lg"></div>

              <div>
                <p className="font-semibold text-[1rem]">Scan QR to book instantly</p>
                <p className="opacity-70">Save our details or share with someone who needs help.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM CONFIRM SECTION */}
      
      <section className="w-full bg-[#2CA46C] text-white px-[5%] py-8">
        <div className="w-full max-w-[90rem] mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">

          {/* LEFT TEXT */}
          <div>
            <h3 className="text-[1.2rem] font-semibold">Confirm your appointment</h3>
            <p className="opacity-80">
              We respond quickly and gently guide you to the next step.
            </p>
          </div>

          {/* RIGHT BUTTONS */}
          <div className="flex flex-wrap gap-4 items-center">

  {/* Confirm Button */}
  <button className="bg-white text-black px-6 py-3 rounded-full text-[0.9rem] leading-none">
    Confirm Appointment
  </button>

  {/* Scan QR Div */}
  <div className="flex items-center gap-3 bg-[#255D47] text-white px-6 py-3 rounded-xl text-[0.9rem] leading-none">
    <div className="w-10 h-10 rounded bg-[#F2D16B]"></div>
    Scan QR to book in seconds
  </div>

</div>

        </div>
      </section>


      <section
  className="w-full px-4 md:px-10 lg:px-16 xl:px-24 py-16 flex flex-col lg:flex-row items-start justify-between gap-12"
  style={{
    background:
      "radial-gradient(103.82% 371.91% at 100% 0%, rgba(125, 221, 209, 0.22) 0%, rgba(125, 221, 209, 0) 60%)",
  }}
>
  {/* LEFT SIDE — TEXT (NO FORM) */}
  <div className="w-full lg:w-1/2">
    <p className="text-[0.75rem] font-medium tracking-wide opacity-70">
      VISIT US
    </p>

    <h2 className="text-[1.4rem] md:text-[1.65rem] font-medium mt-2 leading-[120%]">
      Koramangala, Bengaluru
    </h2>

    <p className="text-[0.9rem] opacity-70 mt-3 leading-[150%] max-w-md">
      Centrally located, easy to reach, thoughtfully designed for privacy.
    </p>
  </div>

  {/* RIGHT SIDE — MAP BLOCK */}
  <div className="w-full lg:w-1/2">
    <div className="flex justify-between items-center mb-3">
      <p className="text-[0.95rem] font-medium opacity-80">
        Find us on the map
      </p>

      <p className="text-[0.85rem] flex items-center gap-1 opacity-70">
        <span className="text-[1rem]">📍</span>
        Koramangala, Bengaluru
      </p>
    </div>

    <iframe
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.566290625181!2d77.62520717454602!3d12.935573515668223!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae15e7bd614f2b%3A0x9323933a32961a20!2sSaamskriti%20wellness!5e0!3m2!1sen!2sin!4v1765599877383!5m2!1sen!2sin"
      className="w-full h-[260px] sm:h-[300px] md:h-[340px] lg:h-[380px] rounded-xl shadow-sm"
      style={{ border: 0 }}
      allowFullScreen=""
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    ></iframe>
  </div>
</section>

    </div>
  );
}
