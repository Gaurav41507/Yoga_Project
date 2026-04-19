import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";
import { CiGlobe } from "react-icons/ci";
import { FaAngleUp, FaAngleDown } from "react-icons/fa";
import Logo from "../assets/SAAMSKRITI.jpg";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../i18n/translations";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const location = useLocation();

  const languages = [
    { label: "English", code: "en" },
    { label: "Hindi", code: "hi" },
    { label: "Kannada", code: "kn" },
    { label: "Telugu", code: "te" },
  ];

  const { language, setLanguage } = useLanguage();
  const t = translations[language];

  const menuItems = [
    { label: t.navbar.home, to: "/" },
    { label: t.navbar.services, to: "/services" },
    { label: t.navbar.about, to: "/about" },
    { label: t.navbar.courses, to: "/courses" },
    { label: t.navbar.testimonials, to: "/testimonials" },
    { label: t.navbar.corporate, to: "/corporate" },
    { label: t.navbar.schools, to: "/schools" },
    { label: t.navbar.contact, to: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full bg-white z-50">
      <nav className="w-[92%] mx-auto flex items-center justify-between py-[1rem]">
        {/* LOGO */}
        <div className="flex items-center gap-[0.75rem]">
          <img
            src={Logo}
            alt="logo"
            className="w-[5rem] h-[5rem] object-contain"
          />
          <div style={{ fontFamily: "Poly" }}>
            <h1 className="nav-logo-fluid font-medium text-[#035C02]">
  Saamskriti Wellness
</h1>
{/* <p className="nav-subtext-fluid opacity-80">
  Therapy & Healing
</p> */}

          </div>
        </div>

        {/* DESKTOP MENU */}
        <ul
          className="hidden lg:flex items-center gap-[2.5rem] text-[0.95rem] nav-text-fluid"
          style={{ fontFamily: "Poly" }}
        >
          {menuItems.map((item) => (
            <li key={item.to}>
              <Link
  to={item.to}
  className={`transition ${
    location.pathname === item.to
      ? "font-semibold text-[#9C6838]"
      : "hover:opacity-80"
  } nav-text-fluid`}
>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-[1.25rem]">
          {/* Language */}
          <div className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center justify-between w-[9rem] px-[0.75rem] py-[0.5rem]  rounded-md hover:bg-gray-100"
              style={{ fontFamily: "Poly" }}
            >
              <span className="flex items-center gap-[0.5rem]">
                <CiGlobe />
                {t.navbar.language}
              </span>
              {langOpen ? <FaAngleUp /> : <FaAngleDown />}
            </button>

            {langOpen && (
              <ul className="absolute right-0 top-[2.75rem] w-[10rem] bg-[#e29c5c] rounded-md shadow-md">
                {languages.map((lang) => (
                  <li
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code); //  THIS changes whole website
                      setLangOpen(false);
                    }}
                    className={`px-[1rem] py-[0.5rem] cursor-pointer ${
                      language === lang.code
                        ? "bg-[#9C6838] text-white"
                        : "hover:bg-gray-100"
                    }`}
                  >
                    {lang.label}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Book Now */}
          <Link
  to="/book"
  className="
    bg-[#9C6838] text-white
    px-[1.75rem] py-[0.5rem]
    rounded-full
    nav-text-fluid
    transition-all
    hover:scale-105
  "
>
  {t.navbar.book}
</Link>
        </div>

        {/* HAMBURGER */}
        <button
          className="lg:hidden text-[2rem]"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <HiX /> : <HiMenu />}
        </button>
      </nav>

      {/* MOBILE / TABLET MENU */}
      {menuOpen && (
        <div className="lg:hidden bg-[#9C6838] w-full h-[calc(100vh-80px)] flex flex-col">
          <ul
            className=" flex
    flex-col
    items-center
    gap-[1.25rem]
    text-white
    flex-1
    overflow-y-auto
    pt-[1rem]
    pb-[6rem]"
            style={{ fontFamily: "Poly" }}
          >
            {menuItems.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className={`transition ${
                    location.pathname === item.to
                      ? "text-[#FFA500] font-semibold"
                      : "text-white hover:opacity-80"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}

            {/* Mobile Language Dropdown */}
            <div className="relative w-[70%]">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="
      w-full
      flex
      items-center
      justify-between
      bg-white
      text-[#9C6838]
      px-[1rem]
      py-[0.6rem]
      rounded-md
      font-medium
    "
              >
                <span className="flex items-center gap-[0.5rem]">
                  <CiGlobe />
                  {t.navbar.language}
                </span>
                {langOpen ? <FaAngleUp /> : <FaAngleDown />}
              </button>

              {langOpen && (
                <div className="mt-[0.5rem] w-full bg-white rounded-md shadow-lg overflow-hidden">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        setLangOpen(false);
                      }}
                      className={`w-full px-[1rem] py-[0.6rem] text-left ${
                        language === lang.code
                          ? "bg-[#9C6838] text-white"
                          : "text-black hover:bg-gray-100"
                      }`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/book"
              onClick={() => setMenuOpen(false)}
              className="bg-white text-[#9C6838] px-[2rem] py-[0.5rem] 
              rounded-full 
              shadow-[0_10px_25px_rgba(156,104,56,0.95)]
              hover:shadow-[0_14px_30px_rgba(156,104,56,0.45)]
              hover:scale-105
              transition-all
              duration-300"
            >
              {t.navbar.book}
            </Link>
          </ul>
        </div>
      )}
    </header>
  );
}
