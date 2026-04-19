import React from "react";
import { Link } from "react-router-dom";
import Logo from "../assets/SAAMSKRITI.jpg";

// SOCIAL ICON IMAGES
import Youtube from "../assets/Youtubee.svg";
import Facebook from "../assets/Facebook.svg";
import Instagram from "../assets/Instagram.svg";
import LinkTree from "../assets/LinkTree.svg";
import LinkedIn from "../assets/LinkedIn.svg";

// SOCIAL LINKS CONFIG
const socialRowOne = [
  {
    img: Instagram,
    link: "https://www.instagram.com/namratha.saamskritiwellness/links/",
    alt: "Instagram",
  },
  {
    img: LinkedIn,
    link: "https://www.linkedin.com/in/balarama-namratha-a9b2b676?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    alt: "LinkedIn",
  },
  {
    img: LinkTree,
    link: "https://linktr.ee/yourusername",
    alt: "Linktree",
  },
];

const socialRowTwo = [
  {
    img: Facebook,
    link: "https://www.facebook.com/share/1K1Lt9oULW/",
    alt: "Facebook",
  },
  {
    img: Youtube,
    link: "https://youtube.com/@namrata.saamskritiwellness?si=YQy8SqkzEZDsm0PL",
    alt: "YouTube",
  },
];

export default function Footer() {
  return (
    <footer className="w-full bg-white font-[Arimo] text-black">
      {/* MAIN GRID */}
      <div
        className="
          max-w-[85%]
          mx-auto
          py-[3rem]
          grid
          grid-cols-1
          md:grid-cols-2
          lg:grid-cols-[1.4fr_1fr_1fr_1fr]
          gap-x-[7rem]
          gap-y-[3rem]
        "
      >
        {/* LOGO + TEXT */}
        <div>
          <div className="flex items-start gap-[1rem]">
            <img
              src={Logo}
              alt="Saamskriti Wellness"
              className="w-[4.5rem] h-auto"
            />
            <div>
              <h3 className="text-[1.2rem] font-[Poly] font-medium text-[#018C00]">Saamskriti Wellness</h3>
              <span className="text-[0.95rem] font-[Poly] text-[#018C00]">Therapy & Healing</span>
            </div>
          </div>

          <p className="text-[1rem] leading-[1.6rem] font-[Poly] max-w-[22rem] mt-[1.25rem] ">
            Providing hope, healing, and professional support to help you live
            your best life.
          </p>
        </div>

        {/* COMPANY */}
        <div className="flex flex-col gap-[0.9rem]">
          <h4 className="text-[0.95rem] font-[Poly] font-black">Company</h4>
          <Link to="/about" className="text-[0.9rem] hover:text-[#9C6838]">
            About Us
          </Link>
          <Link to="/courses" className="text-[0.9rem] hover:text-[#9C6838]">
            Courses
          </Link>
          <Link to="/contact" className="text-[0.9rem] hover:text-[#9C6838]">
            Contact
          </Link>
          {/* <Link to="/privacy" className="text-[0.9rem] hover:text-[#9C6838]">
            Privacy Policy
          </Link> */}
        </div>

        {/* SERVICES */}
        <div className="flex flex-col gap-[0.9rem]">
          <h4 className="text-[0.95rem] font-[Poly] font-black">Services</h4>
          <Link to="/services" className="text-[0.9rem] hover:text-[#9C6838]">
            Psychotherapy
          </Link>
          <Link to="/services" className="text-[0.9rem] hover:text-[#9C6838]">
            Counseling
          </Link>
          <Link to="/services" className="text-[0.9rem] hover:text-[#9C6838]">
            Special Education
          </Link>
          <Link to="/corporate" className="text-[0.9rem] hover:text-[#9C6838]">
            Corporate
          </Link>
        </div>

        {/* CONNECT */}

       <div className="flex flex-col gap-[1rem]">
  <h4 className="text-[0.95rem] font-[Poly] font-black">
    Connect With Us
  </h4>

  {/* GRID CONTAINER */}
  <div className="grid grid-cols-3 gap-[0.7rem] w-fit">
    {[...socialRowOne, ...socialRowTwo].map((item, index) => (
      <a
        key={index}
        href={item.link}
        target="_blank"
        rel="noopener noreferrer"
        className="
          w-[3.8rem]
          h-[3.8rem]
          flex
          items-center
          justify-center
          transition-all
          duration-300
          hover:scale-[1.15]
          hover:-translate-y-[2px]
        "
      >
        <img
          src={item.img}
          alt={item.alt}
          className="aspect-1/2 object-contain "
        />
      </a>
    ))}
  </div>
</div>

      </div>

      {/* DIVIDER */}
      <div className="w-full flex justify-center">
        <div className="w-[88%] border-t border-black my-[1.5rem]" />
      </div>

      {/* COPYRIGHT */}
      <p className="text-center text-[0.85rem] pb-[1.25rem]">
        © 2025 Saamskriti Wellness. All rights reserved.
      </p>
    </footer>
  );
}
