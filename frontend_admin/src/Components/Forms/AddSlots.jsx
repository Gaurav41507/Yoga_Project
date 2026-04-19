import React, { useState, useEffect } from "react";
import { FiX, FiChevronDown } from "react-icons/fi";
import {
  useCreateSlot,
  useGetTherapists,
  useGetTherapistById,
  useGetServices,
} from "../../Services/AdminapiHook";
import toast from "react-hot-toast";

export default function AddSlotModal({ onClose }) {
  const { mutate: createSlot, isPending } = useCreateSlot();
  const { data: therapists = [] } = useGetTherapists();
  const { data: allServices = [] } = useGetServices();

  const today = new Date().toISOString().split("T")[0];

  const [selectedTherapist, setSelectedTherapist] = useState(null);
  const [selectedService, setSelectedService] = useState("");

  const { data: therapistData } = useGetTherapistById(
    selectedTherapist?.id,
    Boolean(selectedTherapist)
  );

  const therapistServices = therapistData?.services || [];
  const availability = therapistData?.availability || [];
  const consultationFee = Number(therapistData?.therapist?.consultation_fee || 0);

  const [form, setForm] = useState({
    slot_date: "",
    start_time: "",
    end_time: "",
    max_bookings: "",
  });

  const [errors, setErrors] = useState({});

  // Reset service when therapist changes
  useEffect(() => {
    if (selectedTherapist) {
      setSelectedService("");
    }
  }, [selectedTherapist]);

  /* ---------------- VALIDATION ---------------- */
  const validate = () => {
    const e = {};

    if (!selectedTherapist) e.therapist = "Therapist is required";
    if (!selectedService) e.service = "Service is required";
    if (!form.slot_date) e.slot_date = "Date is required";
    if (!form.start_time) e.start_time = "Start time is required";
    if (!form.end_time) e.end_time = "End time is required";

    if (
      form.start_time &&
      form.end_time &&
      form.start_time >= form.end_time
    ) {
      e.end_time = "End time must be after start time";
    }

    if (!form.max_bookings || Number(form.max_bookings) <= 0) {
      e.max_bookings = "Must be at least 1";
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (name, value) => {
    setErrors((p) => ({ ...p, [name]: "" }));
    setForm((p) => ({ ...p, [name]: value }));
  };

  /* ---------------- SUBMIT ---------------- */
  const handleSubmit = () => {
    if (!validate()) {
      toast.error("Please fill all mandatory fields");
      return;
    }

    createSlot(
      {
        service_id: Number(selectedService),
        slot_date: form.slot_date,
        start_time: form.start_time,
        end_time: form.end_time,
        max_bookings: Number(form.max_bookings),
      },
      {
        onSuccess: () => {
          toast.success("Slot created successfully");
          onClose();
        },
      }
    );
  };

  // Get selected service name
  const selectedServiceObj = therapistServices.find(
    (s) => s.id === Number(selectedService)
  );
  const selectedServiceName = selectedServiceObj?.service_name || "";

  // Build display text
  const getDisplayText = () => {
    if (!selectedTherapist) return "";
    const parts = [selectedTherapist.full_name];
    if (selectedServiceName) {
      parts.push(selectedServiceName);
    }
    return parts.join(" ");
  };

  /* ---------------- UI ---------------- */
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />

      <div className="relative bg-white w-full max-w-lg rounded-2xl shadow-xl max-h-[90vh] flex flex-col">
        {/* HEADER */}
        <div className="flex justify-between items-center px-6 py-4 border-b">
          <h2 className="text-xl font-semibold text-gray-900">Create Slot</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <FiX size={24} />
          </button>
        </div>

        {/* BODY */}
        <div className="p-6 space-y-4 overflow-y-auto flex-1">
          {/* THERAPIST SELECTOR */}
          <div className="relative">
            <select
              value={selectedTherapist?.id || ""}
              onChange={(e) => {
                const therapist = therapists.find(
                  (t) => t.id === Number(e.target.value)
                );
                setSelectedTherapist(therapist || null);
                setErrors((p) => ({ ...p, therapist: "" }));
              }}
              className="w-full px-4 py-3 pr-10 border border-gray-300 rounded-lg text-base appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            >
              <option value="">Select Therapist</option>
              {therapists.map((therapist) => (
                <option key={therapist.id} value={therapist.id}>
                  {therapist.full_name}
                </option>
              ))}
            </select>
            <FiChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            {errors.therapist && (
              <p className="text-xs text-red-600 mt-1">{errors.therapist}</p>
            )}
          </div>

          {/* SERVICE SELECTOR */}
          {selectedTherapist && (
            <div className="relative">
              <select
                value={selectedService}
                onChange={(e) => {
                  setSelectedService(e.target.value);
                  setErrors((p) => ({ ...p, service: "" }));
                }}
                className="w-full px-4 py-3 pr-10 border border-gray-300 rounded-lg text-base appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              >
                <option value="">Select Service</option>
                {therapistServices.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.service_name}
                  </option>
                ))}
              </select>
              <FiChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              {errors.service && (
                <p className="text-xs text-red-600 mt-1">{errors.service}</p>
              )}
            </div>
          )}

          {/* DISPLAY SELECTED THERAPIST + SERVICE */}
          {getDisplayText() && (
            <div className="text-base text-gray-700 font-medium">
              {getDisplayText()}
            </div>
          )}

          {/* CONSULTATION FEE */}
          {consultationFee > 0 && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-3">
              <p className="text-sm text-emerald-900">
                Consultation Fee: ₹{consultationFee.toFixed(2)}
              </p>
            </div>
          )}

          {/* THERAPIST AVAILABILITY */}
          {availability.length > 0 && (
            <div className="border border-gray-300 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-2">
                Therapist Availability (click to select)
              </p>
              <div className="space-y-2">
                {availability.map((slot, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center bg-emerald-50 rounded-lg px-4 py-2.5 cursor-pointer hover:bg-emerald-100 transition-colors"
                    onClick={() => {
                      handleChange("start_time", slot.start_time);
                      handleChange("end_time", slot.end_time);
                    }}
                  >
                    <span className="text-sm font-medium text-gray-700">
                      {slot.day_of_week}
                    </span>
                    <span className="text-sm text-gray-600">
                      {slot.start_time.slice(0, 5)} -{" "}
                      {slot.end_time.slice(0, 5)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* DATE */}
          <div>
            <input
              type="date"
              min={today}
              value={form.slot_date}
              onChange={(e) => handleChange("slot_date", e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
            {errors.slot_date && (
              <p className="text-xs text-red-600 mt-1">{errors.slot_date}</p>
            )}
          </div>

          {/* TIME */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <input
                type="time"
                value={form.start_time}
                onChange={(e) => handleChange("start_time", e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
              {errors.start_time && (
                <p className="text-xs text-red-600 mt-1">
                  {errors.start_time}
                </p>
              )}
            </div>

            <div>
              <input
                type="time"
                value={form.end_time}
                onChange={(e) => handleChange("end_time", e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
              {errors.end_time && (
                <p className="text-xs text-red-600 mt-1">{errors.end_time}</p>
              )}
            </div>
          </div>

          {/* MAX BOOKINGS */}
          <div>
            <label className="block text-sm text-gray-600 mb-2">
              Max bookings
            </label>
            <input
              type="number"
              placeholder="Enter max bookings"
              min="1"
              value={form.max_bookings}
              onChange={(e) => handleChange("max_bookings", e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
            {errors.max_bookings && (
              <p className="text-xs text-red-600 mt-1">
                {errors.max_bookings}
              </p>
            )}
          </div>
        </div>

        {/* FOOTER */}
        <div className="px-6 py-4 border-t">
          <button
            onClick={handleSubmit}
            disabled={isPending}
            className="w-full py-3 bg-white border border-gray-300 text-gray-900 rounded-lg font-medium hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPending ? "Creating..." : "Create Slot"}
          </button>
        </div>
      </div>
    </div>
  );
}
