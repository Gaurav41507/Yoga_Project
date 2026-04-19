import React, { useEffect, useState } from "react";
import { FiEdit2 } from "react-icons/fi";
import SideBar from "../Components/bars/SideBar";
import {
  useGetAdminProfile,
  useUpdateAdminProfile,
} from "../Services/AdminapiHook";

export default function AdminSettings() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const { data: admin, isLoading } = useGetAdminProfile();
  const { mutate: updateProfile, isPending } = useUpdateAdminProfile();

  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  /* Populate form when profile loads */
  useEffect(() => {
    if (admin) {
      setForm({
        name: admin.name || "",
        email: admin.email || "",
        phone: admin.phone || "",
      });
    }
  }, [admin]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Loading admin profile...
      </div>
    );
  }

  /* ---------------- HANDLERS ---------------- */

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCancel = () => {
    setForm({
      name: admin.name || "",
      email: admin.email || "",
      phone: admin.phone || "",
    });
    setIsEditing(false);
  };

  const handleSave = () => {
    updateProfile(form, {
      onSuccess: () => {
        setIsEditing(false);
      },
    });
  };

  /* ---------------- UI ---------------- */

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* SIDEBAR */}
        <SideBar
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
        />

        {/* PAGE CONTENT */}
        <div className="flex-1 p-6 lg:p-10 space-y-6">

          {/* PROFILE CARD */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 max-w-6xl">

            {/* TITLE + EDIT */}
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="font-medium">Profile Information</h3>
                <p className="text-xs text-gray-500">
                  View and update your basic details
                </p>
              </div>

              {!isEditing && (
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center gap-1 text-sm text-emerald-600 hover:underline"
                >
                  <FiEdit2 />
                  Edit
                </button>
              )}
            </div>

            {/* FORM */}
            <div className="space-y-4">
              <Input
                label="Full Name"
                name="name"
                value={form.name}
                disabled={!isEditing}
                onChange={handleChange}
              />

              <Input
                label="Email"
                name="email"
                value={form.email}
                disabled={!isEditing}
                onChange={handleChange}
              />

              <Input
                label="Mobile Number"
                name="phone"
                value={form.phone}
                disabled={!isEditing}
                onChange={handleChange}
              />

              <Input
                label="Role"
                value="Clinic Admin"
                disabled
              />
            </div>

            {/* ACTION BUTTONS */}
            {isEditing && (
              <div className="flex gap-4 mt-6">
                <button
                  onClick={handleCancel}
                  className="text-sm text-gray-500"
                >
                  Cancel
                </button>

                <button
                  onClick={handleSave}
                  disabled={isPending}
                  className="px-4 py-2 rounded-full bg-emerald-500 text-white text-sm disabled:opacity-60"
                >
                  {isPending ? "Saving..." : "Save Changes"}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- REUSABLE INPUT ---------------- */

function Input({ label, value, disabled, onChange, name }) {
  return (
    <div>
      <label className="text-xs text-gray-500 mb-1 block">
        {label}
      </label>
      <input
        name={name}
        value={value || ""}
        onChange={onChange}
        disabled={disabled}
        className={`w-full px-4 py-2.5 rounded-lg text-sm outline-none border
          ${
            disabled
              ? "bg-gray-100 text-gray-500 border-gray-200"
              : "bg-emerald-50 border-emerald-200"
          }`}
      />
    </div>
  );
}
