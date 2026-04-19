import React from "react";
import Booking from "../../assets/Booking.jpg";

export default function BookingSection() {
  return (
    <section className="w-full bg-white font-inter py-24 px-4 flex justify-center">
      {/* CENTERED TEAL BOX */}
      <div
        className="w-full max-w-[85rem] bg-[#7EE4D8] rounded-2xl 
                      px-6 md:px-10 lg:px-12 
                      py-12 flex flex-col md:flex-row 
                      items-center justify-between 
                      gap-10"
      >
        {/* LEFT TEXT */}
        <div className="text-left md:w-1/3 leading-tight">
          <h2 className="text-[1.3rem] lg:text-[1.4rem] font-medium">
            Ready to book your session?
          </h2>

          <p className="mt-2 text-[1rem] font-medium">
            Reach us instantly by call or QR code.
          </p>

          <p className="mt-1 text-[1rem] font-medium">Call: +91-98765-12345</p>
        </div>

        <div className="flex flex-col md:items-center items-center justify-center md:w-1/3">
          <button
            className="px-6 py-3 bg-green-600 hover:bg-green-700 
               text-white rounded-lg text-[1rem] font-medium hover:scale-105 transition-all"
          >
            Book appointment
          </button>

          <p className="mt-2 text-[0.9rem] text-center font-medium">
            Details can open in a gentle modal view.
          </p>
        </div>

        <div className="flex flex-col items-center md:w-1/3">
          <img
            src={Booking}
            alt="booking qr"
            className="w-28 h-28 md:w-32 md:h-32 object-contain"
          />

          <p className="mt-2 text-[0.95rem] font-medium">
            Scan to open booking link
          </p>
        </div>
      </div>
    </section>
  );
}
