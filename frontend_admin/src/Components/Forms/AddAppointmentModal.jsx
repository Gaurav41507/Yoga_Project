// src/Components/Forms/AddAppointment.jsx
import React, { useState, useEffect, useMemo } from "react";
import { FiX } from "react-icons/fi";
import {
  useCreateAppointment,
  useGetSlotsByDate,
  useGetTherapists,
  useGetTherapistById,
} from "../../Services/AdminapiHook";
import toast from "react-hot-toast";

export default function AppointmentModal({ open, onClose }) {
  const { mutate: createAppointment, isPending } = useCreateAppointment();

  const today = new Date().toISOString().split("T")[0];

  /* ================= STATE ================= */

  const [selectedTherapist, setSelectedTherapist] = useState(null);
  const [serviceId, setServiceId] = useState("");
  const [slotId, setSlotId] = useState("");

  const [form, setForm] = useState({
    patient: "",
    mobile: "",
    date: "",
    payment_method: "",
  });

  const [errors, setErrors] = useState({});

  /* ================= API ================= */

  const { data: therapists = [] } = useGetTherapists();

  const { data: therapistDetails } = useGetTherapistById(
    selectedTherapist?.id,
    !!selectedTherapist
  );

  const { data: slots = [] } = useGetSlotsByDate(form.date, !!form.date);

  /* ================= DERIVED ================= */

  const services = therapistDetails?.services || [];

  const consultationFee = Number(
    therapistDetails?.therapist?.consultation_fee || 0
  );

  const selectedService = useMemo(
    () => services.find((s) => Number(s.id) === Number(serviceId)),
    [services, serviceId]
  );

  const servicePrice = selectedService
    ? Number(selectedService.price || 0)
    : 0;

  const totalAmount = servicePrice + consultationFee;

  const serviceSlots = useMemo(() => {
    return slots.filter(
      (s) =>
        s.service_id === Number(serviceId) &&
        s.is_active &&
        s.booked_count < s.max_bookings
    );
  }, [slots, serviceId]);

  const selectedSlot = useMemo(
    () => serviceSlots.find((s) => s.id === Number(slotId)),
    [serviceSlots, slotId]
  );

  /* ================= RESET ================= */

  useEffect(() => {
    if (!open) {
      setSelectedTherapist(null);
      setServiceId("");
      setSlotId("");
      setForm({
        patient: "",
        mobile: "",
        date: "",
        payment_method: "",
      });
      setErrors({});
    }
  }, [open]);

  // Debug: Log service selection
  useEffect(() => {
    if (serviceId) {
      console.log("Service ID changed:", serviceId);
      console.log("Selected Service:", selectedService);
      console.log("Service Price:", servicePrice);
    }
  }, [serviceId, selectedService, servicePrice]);

  if (!open) return null;

  /* ================= VALIDATION ================= */

  const validate = () => {
    const e = {};
    if (!form.patient.trim()) e.patient = "Required";
    if (!/^\d{10}$/.test(form.mobile)) e.mobile = "Invalid mobile number";
    if (!selectedTherapist) e.therapist = "Required";
    if (!serviceId) e.service = "Required";
    if (!form.date) e.date = "Required";
    if (!slotId) e.slot = "Required";
    if (!form.payment_method) e.payment_method = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  /* ================= SUBMIT ================= */

  const handleSubmit = () => {
    if (!validate()) {
      toast.error("Please fill all required fields");
      return;
    }

    createAppointment(
      {
        name: form.patient,
        phone: form.mobile,
        service_id: Number(serviceId),
        preferred_date: form.date,
        preferred_time: selectedSlot.start_time,
        slot_id: Number(slotId),
        payment_method: form.payment_method,
        payment_status: "PAID",
        payment_details: { amount: totalAmount },
      },
      {
        onSuccess: () => {
          toast.success("Appointment created");
          onClose();
        },
      }
    );
  };

  const inputClass = (field) =>
    `w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all ${errors[field] ? "border-red-500" : "border-gray-300"
    }`;

  const labelClass = "block text-sm font-medium text-gray-700 mb-1.5";

  /* ================= UI ================= */

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex justify-center items-center p-4">
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-lg max-h-[90vh] overflow-y-auto">
        {/* HEADER */}
        <div className="flex justify-between items-center p-5 border-b sticky top-0 bg-white z-10">
          <h3 className="text-lg font-semibold text-gray-800">
            Create Appointment
          </h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <FiX size={20} />
          </button>
        </div>

        {/* FORM */}
        <div className="p-6 grid grid-cols-2 gap-5">
          {/* Patient Name */}
          <div>
            <label className={labelClass}>
              Patient Name <span className="text-red-500">*</span>
            </label>
            <input
              placeholder="Enter patient name"
              value={form.patient}
              onChange={(e) => setForm({ ...form, patient: e.target.value })}
              className={inputClass("patient")}
            />
            {errors.patient && (
              <p className="text-red-500 text-xs mt-1">{errors.patient}</p>
            )}
          </div>

          {/* Mobile */}
          <div>
            <label className={labelClass}>
              Mobile Number <span className="text-red-500">*</span>
            </label>
            <input
              placeholder="Enter 10-digit mobile"
              value={form.mobile}
              onChange={(e) => setForm({ ...form, mobile: e.target.value })}
              className={inputClass("mobile")}
              maxLength={10}
            />
            {errors.mobile && (
              <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>
            )}
          </div>

          {/* Therapist Dropdown */}
          <div className="col-span-2">
            <label className={labelClass}>
              Select Therapist <span className="text-red-500">*</span>
            </label>
            <select
              value={selectedTherapist?.id || ""}
              onChange={(e) => {
                const therapist = therapists.find(
                  (t) => t.id === Number(e.target.value)
                );
                setSelectedTherapist(therapist || null);
                setServiceId("");
                setSlotId("");
              }}
              className={inputClass("therapist")}
            >
              <option value="">-- Choose a therapist --</option>
              {therapists.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.full_name}
                </option>
              ))}
            </select>
            {errors.therapist && (
              <p className="text-red-500 text-xs mt-1">{errors.therapist}</p>
            )}
          </div>

          {/* Service */}
          <div>
            <label className={labelClass}>
              Service <span className="text-red-500">*</span>
            </label>
            <select
              value={serviceId}
              onChange={(e) => {
                setServiceId(e.target.value);
                setSlotId("");
              }}
              disabled={!selectedTherapist}
              className={inputClass("service")}
            >
              <option value="">-- Select service --</option>
              {services.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.service_name}
                </option>
              ))}
            </select>
            {errors.service && (
              <p className="text-red-500 text-xs mt-1">{errors.service}</p>
            )}
            {!selectedTherapist && (
              <p className="text-gray-500 text-xs mt-1">
                Please select a therapist first
              </p>
            )}
          </div>

          {/* Date */}
          <div>
            <label className={labelClass}>
              Appointment Date <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              min={today}
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className={inputClass("date")}
            />
            {errors.date && (
              <p className="text-red-500 text-xs mt-1">{errors.date}</p>
            )}
          </div>

          {/* Slot */}
          <div className="col-span-2">
            <label className={labelClass}>
              Time Slot <span className="text-red-500">*</span>
            </label>
            <select
              value={slotId}
              onChange={(e) => setSlotId(e.target.value)}
              disabled={!serviceId || !form.date}
              className={inputClass("slot")}
            >
              <option value="">-- Select time slot --</option>
              {serviceSlots.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.start_time.slice(0, 5)} - {s.end_time.slice(0, 5)}
                </option>
              ))}
            </select>
            {errors.slot && (
              <p className="text-red-500 text-xs mt-1">{errors.slot}</p>
            )}
            {(!serviceId || !form.date) && (
              <p className="text-blue-600 text-xs mt-1 flex items-center gap-1">
                <span>ℹ️</span>
                <span>
                  Please select a service and date to view available slots
                </span>
              </p>
            )}
            {serviceId && form.date && serviceSlots.length === 0 && (
              <p className="text-amber-600 text-xs mt-1">
                No slots available for the selected date
              </p>
            )}
          </div>

          {/* PRICE BREAKDOWN */}
          <div className="col-span-2 bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 rounded-lg p-4 text-sm space-y-2">
            <h4 className="font-semibold text-gray-700 mb-2">
              Payment Summary
            </h4>
            <div className="flex justify-between text-gray-600">
              <span>Service Price</span>
              <span className="font-medium">₹{servicePrice}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Consultation Fee</span>
              <span className="font-medium">₹{consultationFee}</span>
            </div>
            <div className="flex justify-between font-semibold text-gray-800 border-t border-gray-300 pt-2 text-base">
              <span>Total Amount</span>
              <span className="text-emerald-600">₹{totalAmount}</span>
            </div>
          </div>

          {/* Payment Method */}
          <div className="col-span-2">
            <label className={labelClass}>
              Payment Method <span className="text-red-500">*</span>
            </label>
            <select
              value={form.payment_method}
              onChange={(e) =>
                setForm({
                  ...form,
                  payment_method: e.target.value,
                })
              }
              className={inputClass("payment_method")}
            >
              <option value="">-- Select payment method --</option>
              <option value="CASH">Cash</option>
              <option value="UPI">UPI</option>
              <option value="CARD">Card</option>
            </select>
            {errors.payment_method && (
              <p className="text-red-500 text-xs mt-1">
                {errors.payment_method}
              </p>
            )}
          </div>
        </div>

        {/* FOOTER */}
        <div className="p-5 border-t flex justify-end gap-3 sticky bottom-0 bg-white">
          <button
            onClick={onClose}
            className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={isPending}
            className="bg-emerald-600 text-white px-6 py-2.5 rounded-lg hover:bg-emerald-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPending ? "Creating..." : "Create Appointment"}
          </button>
        </div>
      </div>
    </div>
  );
}
