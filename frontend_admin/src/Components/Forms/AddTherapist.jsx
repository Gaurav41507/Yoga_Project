import React, { useState } from "react";
import { FaPlus, FaTrash } from "react-icons/fa";
import {
  useCreateTherapist,
  useUploadFile,
  useGetServices,
} from "../../Services/AdminapiHook";

export default function AddTherapistForm({ isOpen, onClose }) {
  const { mutateAsync: createTherapistApi, isLoading } =
    useCreateTherapist();

  const { mutateAsync: uploadFileApi } = useUploadFile();
  const { data: servicesList = [] } = useGetServices();

  const [formData, setFormData] = useState({
    profilePhotoUrl: "",
    name: "",
    roleType: "",
    services: [""],
    experience: "",
    mobile: "",
    email: "",
    gender: "",
    languages: "",
    modes: [],
    availability: [
      {
        day: "Monday",
        start: "09:00",
        end: "18:00",
        duration: "60",
        fee: "1500",
      },
    ],
    shortBio: "",
    privateNotes: "",
  });

  if (!isOpen) return null;

  /* ================= IMAGE ================= */

  const handleProfilePhotoChange = async (file) => {
    const res = await uploadFileApi(file);
    setFormData((p) => ({
      ...p,
      profilePhotoUrl: res?.url || "",
    }));
  };

  /* ================= SERVICES ================= */

  const updateService = (index, value) => {
    const copy = [...formData.services];
    copy[index] = Number(value);
    setFormData({ ...formData, services: copy });
  };

  const addService = () =>
    setFormData((p) => ({
      ...p,
      services: [...p.services, ""],
    }));

  const removeService = (i) =>
    setFormData((p) => ({
      ...p,
      services: p.services.filter((_, idx) => idx !== i),
    }));

  /* ================= AVAILABILITY ================= */

  const addSlot = () =>
    setFormData((p) => ({
      ...p,
      availability: [
        ...p.availability,
        {
          day: "Monday",
          start: "09:00",
          end: "18:00",
          duration: "60",
          fee: "1500",
        },
      ],
    }));

  const updateSlot = (i, key, value) => {
    const copy = [...formData.availability];
    copy[i][key] = value;
    setFormData({ ...formData, availability: copy });
  };

  const removeSlot = (i) =>
    setFormData((p) => ({
      ...p,
      availability: p.availability.filter((_, idx) => idx !== i),
    }));

  /* ================= SUBMIT ================= */

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      full_name: formData.name,
      mobile: formData.mobile,
      email: formData.email,
      gender: formData.gender.toLowerCase(),
      role_type: formData.roleType,
      years_of_experience: Number(formData.experience || 0),

      consultation_mode:
        formData.modes[0]?.toLowerCase() || "clinic",

      session_duration: Number(
        formData.availability[0]?.duration || 60
      ),
      consultation_fee: Number(
        formData.availability[0]?.fee || 0
      ),

      short_bio: formData.shortBio,
      internal_notes: formData.privateNotes,
      profile_image: formData.profilePhotoUrl,

      services: formData.services.filter(Boolean),

      languages: formData.languages
        ? formData.languages.split(",").map((l) => l.trim())
        : [],

      availability: formData.availability.map((s) => ({
        day: s.day.slice(0, 3),
        start_time: `${s.start}:00`,
        end_time: `${s.end}:00`,
      })),
    };

    await createTherapistApi(payload);
    onClose();
  };

  /* ================= UI ================= */

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-6xl rounded-2xl p-8 overflow-y-auto max-h-[95vh]">

        {/* IMAGE */}
        <input
          type="file"
          accept="image/*"
          onChange={(e) =>
            handleProfilePhotoChange(e.target.files[0])
          }
        />

        {formData.profilePhotoUrl && (
          <img
            src={formData.profilePhotoUrl}
            className="w-24 h-24 rounded-xl mt-3"
            alt=""
          />
        )}

        {/* BASIC INFO */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">

          <input
            placeholder="Full Name"
            className="border rounded-xl px-4 py-3"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
          />

          <input
            placeholder="Mobile"
            className="border rounded-xl px-4 py-3"
            value={formData.mobile}
            onChange={(e) =>
              setFormData({ ...formData, mobile: e.target.value })
            }
          />

          <input
            placeholder="Email"
            className="border rounded-xl px-4 py-3"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />

          <select
            className="border rounded-xl px-4 py-3"
            value={formData.gender}
            onChange={(e) =>
              setFormData({ ...formData, gender: e.target.value })
            }
          >
            <option value="">Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>

          <input
            placeholder="Role Type"
            className="border rounded-xl px-4 py-3"
            value={formData.roleType}
            onChange={(e) =>
              setFormData({ ...formData, roleType: e.target.value })
            }
          />

          {/* ✅ CONSULTATION MODE DROPDOWN */}
          <select
            className="border rounded-xl px-4 py-3"
            value={formData.modes[0] || ""}
            onChange={(e) =>
              setFormData({
                ...formData,
                modes: [e.target.value],
              })
            }
          >
            <option value="">Consultation Mode</option>
            <option value="online">Online</option>
            <option value="clinic">In-Clinic</option>
            <option value="both">
              Both Online & In-Clinic
            </option>
          </select>

          <input
            placeholder="Languages (English, Tamil)"
            className="border rounded-xl px-4 py-3"
            value={formData.languages}
            onChange={(e) =>
              setFormData({
                ...formData,
                languages: e.target.value,
              })
            }
          />
        </div>

        {/* SERVICES */}
        <h3 className="font-semibold mt-8 mb-3">Services</h3>

        {formData.services.map((id, index) => (
          <div key={index} className="flex gap-3 mb-3">
            <select
              className="w-full border rounded-xl px-4 py-3"
              value={id}
              onChange={(e) =>
                updateService(index, e.target.value)
              }
            >
              <option value="">Select service</option>
              {servicesList.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.service_name}
                </option>
              ))}
            </select>

            {index > 0 && (
              <button
                type="button"
                onClick={() => removeService(index)}
                className="text-red-500"
              >
                <FaTrash />
              </button>
            )}
          </div>
        ))}

        <button
          type="button"
          onClick={addService}
          className="text-emerald-600 flex gap-2 items-center"
        >
          <FaPlus /> Add other services
        </button>

        {/* AVAILABILITY */}
        <h3 className="font-semibold mt-8 mb-3">Availability</h3>

        {formData.availability.map((slot, i) => (
          <div key={i} className="grid grid-cols-5 gap-3 mb-3">
            <select
              value={slot.day}
              onChange={(e) =>
                updateSlot(i, "day", e.target.value)
              }
              className="border rounded"
            >
              {[
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
              ].map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>

            <input
              type="time"
              value={slot.start}
              onChange={(e) =>
                updateSlot(i, "start", e.target.value)
              }
              className="border rounded"
            />

            <input
              type="time"
              value={slot.end}
              onChange={(e) =>
                updateSlot(i, "end", e.target.value)
              }
              className="border rounded"
            />

            <input
              type="number"
              value={slot.fee}
              onChange={(e) =>
                updateSlot(i, "fee", e.target.value)
              }
              className="border rounded"
            />

            <button
              type="button"
              onClick={() => removeSlot(i)}
              className="text-red-500"
            >
              <FaTrash />
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={addSlot}
          className="text-emerald-600 flex gap-2 items-center"
        >
          <FaPlus /> Add Slot
        </button>

        {/* BIO */}
        <textarea
          placeholder="Short Bio"
          value={formData.shortBio}
          onChange={(e) =>
            setFormData({
              ...formData,
              shortBio: e.target.value,
            })
          }
          className="w-full border rounded-xl px-4 py-3 mt-6"
        />

        <textarea
          placeholder="Internal Notes"
          value={formData.privateNotes}
          onChange={(e) =>
            setFormData({
              ...formData,
              privateNotes: e.target.value,
            })
          }
          className="w-full border rounded-xl px-4 py-3 mt-4"
        />

        {/* ACTIONS */}
        <div className="flex justify-end gap-4 mt-8">
          <button
            onClick={onClose}
            className="border px-6 py-3 rounded-xl"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            disabled={isLoading}
            className="bg-emerald-600 text-white px-6 py-3 rounded-xl"
          >
            Save Therapist
          </button>
        </div>
      </div>
    </div>
  );
}
