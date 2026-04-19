import React, { useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { IoClose } from "react-icons/io5";

import {
  FiGrid,
  FiCalendar,
  FiUsers,
  FiBriefcase,
  FiCreditCard,
  FiSettings,
} from "react-icons/fi";
import { TbPhysotherapist } from "react-icons/tb";

import Logo from "../../assets/image.jpg";

export default function SideBar({ isSidebarOpen, setIsSidebarOpen }) {
  const location = useLocation();

  useEffect(() => {
    if (window.innerWidth < 1024) setIsSidebarOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  const closeOnMobile = () => {
    if (window.innerWidth < 1024) setIsSidebarOpen(false);
  };

  return (
    <>
      <aside
        className={`fixed top-0 left-0 h-screen z-40 flex flex-col bg-black text-white shadow-lg
        transition-transform duration-200 ease-in-out
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
        style={{ width: 260 }}   // ⬅ slightly wider for better logo
      >
        {/* Mobile close */}
        <div className="lg:hidden absolute right-3 top-3">
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="p-2 rounded-md text-white/90 hover:bg-white/5"
          >
            <IoClose className="text-2xl" />
          </button>
        </div>

        {/* LOGO SECTION (IMPROVED) */}
        <div className="flex items-center gap-4 px-5 py-6 border-b border-white/10">
          <div className="w-16 h-16 rounded-xl  flex items-center justify-center overflow-hidden">
            <img
              src={Logo}
              alt="logo"
              className="w-full h-full object-contain p-1"
            />
          </div>

          <div className="leading-tight">
            <div className="text-base font-semibold tracking-wide">
              Saamskriti
            </div>
            <div className="text-xs text-white/70 mt-0.5">
              Admin Panel
            </div>
          </div>
        </div>

        {/* NAVIGATION */}
        <nav className="flex-1 overflow-y-auto px-2 py-4 space-y-1">
          <SidebarItem to="/" label="Dashboard" Icon={FiGrid} onClick={closeOnMobile} />
          <SidebarItem to="/appointmentmanagement" label="Appointments" Icon={FiCalendar} onClick={closeOnMobile} />
          <SidebarItem to="/patients" label="Patients" Icon={FiUsers} onClick={closeOnMobile} />
          <SidebarItem to="/services" label="Services" Icon={FiBriefcase} onClick={closeOnMobile} />
          <SidebarItem to="/reports" label="Payments And Reports" Icon={FiCreditCard} onClick={closeOnMobile} />
          <SidebarItem to="/slots" label="Slots" Icon={FiCalendar} onClick={closeOnMobile} />
          <SidebarItem to="/therapists" label="Therapist" Icon={TbPhysotherapist} onClick={closeOnMobile} />
          <SidebarItem to="/admin-settings" label="Admin Profile" Icon={FiSettings} onClick={closeOnMobile} />
        </nav>
      </aside>

      {/* Mobile overlay */}
      {isSidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </>
  );
}

/* Sidebar item */
function SidebarItem({ to, label, Icon, onClick }) {
  return (
    <NavLink
      to={to}
      end
      onClick={onClick}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-md transition-colors mx-2
        ${
          isActive
            ? "bg-white/10 text-emerald-400 font-semibold"
            : "text-white/80 hover:bg-white/5"
        }`
      }
    >
      <Icon className="text-lg" />
      <span className="text-sm">{label}</span>
    </NavLink>
  );
}
