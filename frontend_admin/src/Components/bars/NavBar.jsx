// src/Components/bars/NavBar.jsx
import React, { useState } from "react";
import { FaBars } from "react-icons/fa";
import { useLocation, useNavigate } from "react-router-dom";
import { CgProfile } from "react-icons/cg";
import { FiLogOut, FiX } from "react-icons/fi";
import { useGetAdminProfile } from "../../Services/AdminapiHook";

/* Route-based titles */
const routeTitles = {
  "/": "Clinic Dashboard",
  "/appointmentmanagement": "Appointments Management",
  "/patients": "Patients",
  "/services": "Services",
  "/reports": "Payments & Reports",
  "/admin-settings": "Admin Profile Settings",
  "/slots": "Manage Slots",
  "/therapists": "Therapists Management",
};

export default function NavBar({ onToggleSidebar }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { data: admin } = useGetAdminProfile();

  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const matchedRoute = Object.keys(routeTitles).find(
    (r) => pathname === r || pathname.startsWith(r + "/")
  );

  const title = routeTitles[matchedRoute] || "Clinic Dashboard";

  /* ---------- LOGOUT ---------- */
  const confirmLogout = () => {
    localStorage.removeItem("Admintoken");
    localStorage.removeItem("AdminId");
    navigate("/login", { replace: true });
  };

  return (
    <>
      {/* 🔥 FIX: lg:ml-[260px] matches sidebar width */}
      <nav className="bg-white sticky top-0 z-20 border-b border-gray-100 lg:ml-[10px]">
        <div className="px-6 py-4 flex items-center justify-between">

          {/* LEFT */}
          <div className="flex items-center gap-4">
            <button
              onClick={onToggleSidebar}
              className="lg:hidden text-lg text-gray-600 hover:text-gray-800"
            >
              <FaBars />
            </button>

            <div>
              <h1 className="text-lg font-semibold text-gray-900">
                {title}
              </h1>
              <p className="text-xs text-gray-500">
                Today at a glance for Saamskriti Wellness.
              </p>
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-4">

            {/* Logout */}
            <button
              onClick={() => setShowLogoutModal(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-red-50 text-red-600 text-sm hover:bg-red-100"
            >
              <FiLogOut />
              Logout
            </button>

            {/* PROFILE */}
            <div
              onClick={() => navigate("/admin-settings")}
              className="flex items-center gap-2 border-l pl-4 border-gray-200 cursor-pointer hover:opacity-80"
            >
              <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-gray-600">
                <CgProfile className="text-xl" />
              </div>
              <span className="hidden sm:block text-sm font-medium text-gray-700">
                {admin?.name || "Admin"}
              </span>
            </div>
          </div>
        </div>
      </nav>

      {/* ---------- LOGOUT CONFIRM MODAL ---------- */}
      {showLogoutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/30"
            onClick={() => setShowLogoutModal(false)}
          />

          <div className="relative bg-white rounded-xl shadow-xl w-full max-w-sm p-6 z-10">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Confirm Logout
              </h3>
              <button
                onClick={() => setShowLogoutModal(false)}
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
              >
                <FiX />
              </button>
            </div>

            <p className="text-sm text-gray-600 mb-6">
              Are you sure you want to log out?
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowLogoutModal(false)}
                className="px-4 py-2 rounded-full text-sm text-gray-600 bg-gray-100"
              >
                Cancel
              </button>

              <button
                onClick={confirmLogout}
                className="px-4 py-2 rounded-full text-sm text-white bg-red-600"
              >
                Yes, Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
