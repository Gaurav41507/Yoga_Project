import React from "react";
import { FaWhatsapp } from "react-icons/fa";

export default function FloatingWhatsApp() {
  const handleClick = () => {
    // WhatsApp redirect (replace with your number)
    window.open(
      "https://wa.me/+917829751515?text=Hello%20I%20want%20a%20demo",
      "_blank"
    );
  };

  return (
    <div className="fixed bottom-[5.5rem] right-[1.5rem] z-[9999] flex items-center gap-[0.75rem]">
      
      {/* Optional text bubble (like Zoho) */}
      <div className="hidden md:block bg-white px-[1rem] py-[0.6rem] rounded-full shadow-lg text-[0.85rem] font-medium text-[#333]">
        Request a demo
      </div>

      {/* WhatsApp Button */}
      <button
        onClick={handleClick}
        className="
          w-[3.5rem]
          h-[3.5rem]
          rounded-full
          bg-[#25D366]
          flex
          items-center
          justify-center
          shadow-xl
          hover:scale-110
          transition-all
          duration-300
        "
      >
        <FaWhatsapp className="text-white text-[1.6rem]" />
      </button>
    </div>
  );
}
