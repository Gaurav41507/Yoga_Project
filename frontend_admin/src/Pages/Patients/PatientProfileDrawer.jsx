// src/Pages/Patients/PatientProfileDrawer.jsx
import React, { useState } from "react";
import {
  FiX,
  FiCalendar,
  FiPhone,
  FiMail,
  FiMapPin,
} from "react-icons/fi";
import DataTable from "../../Components/common/DataTable";

/**
 * Centered Patient Profile Modal
 * - NOT full height
 * - Clean tab alignment
 * - No background overlap
 */
export default function PatientProfileDrawer({ open, onClose, patient }) {
  const [activeTab, setActiveTab] = useState("Appointments");

  if (!open || !patient) return null;

  // Generate initials from name
  const initials = patient.name
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2) || "??";

  // Format data
  const formattedPatient = {
    ...patient,
    initials,
    mobile: patient.phone || "N/A",
    location: patient.address || "Not specified",
    createdAt: new Date(patient.created_at).toLocaleDateString(),
    appointments: patient.appointments || [],
    notes: patient.notes || [],
  };

  const appointmentColumns = [
    { key: "service", header: "Service" },
    { key: "therapist", header: "Therapist" },
    { key: "datetime", header: "Date & Time" },
    { key: "type", header: "Type" },
    {
      key: "status",
      header: "Status",
      render: (v) => <StatusPill status={v} />,
    },
    { key: "next", header: "Next" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/30"
        onClick={onClose}
      />

      {/* MODAL */}
      <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-xl max-h-[90vh] overflow-hidden z-10">

        {/* HEADER */}
        <div className="p-4 border-b flex justify-between items-start bg-white">
          <div className="flex gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-sm font-semibold">
              {formattedPatient.initials}
            </div>

            <div>
              <div className="font-semibold">{formattedPatient.name}</div>
              <div className="text-xs text-gray-500">
                Created {formattedPatient.createdAt} · ID #{formattedPatient.id}
              </div>

              <div className="flex flex-wrap gap-4 mt-1 text-xs text-gray-500">
                <span className="flex items-center gap-1">
                  <FiPhone /> {formattedPatient.mobile}
                </span>
                <span className="flex items-center gap-1">
                  <FiMail /> {formattedPatient.email}
                </span>
                <span className="flex items-center gap-1">
                  <FiMapPin /> {formattedPatient.location}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
          >
            <FiX />
          </button>
        </div>

        {/* ACTION ROW */}
        <div className="p-4 flex justify-between items-center">
          <div className="flex gap-2">
            <Tag label="High focus" />
            <Tag label="Psychotherapy" />
          </div>

          <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500 text-white text-sm">
            <FiCalendar /> Book Next Appointment
          </button>
        </div>

        {/* TABS (FIXED ALIGNMENT) */}
        <div className="px-4 pt-2 border-b bg-gray-50">
          <div className="flex gap-2">
            <Tab
              label="Appointments"
              active={activeTab === "Appointments"}
              onClick={() => setActiveTab("Appointments")}
            />
            <Tab
              label="Notes"
              active={activeTab === "Notes"}
              onClick={() => setActiveTab("Notes")}
            />
            <Tab
              label="Payments"
              active={activeTab === "Payments"}
              onClick={() => setActiveTab("Payments")}
            />
          </div>
        </div>

        {/* CONTENT */}
        <div className="p-4 overflow-y-auto max-h-[60vh]">

          {/* APPOINTMENTS */}
          {activeTab === "Appointments" && (
            <>
              <h4 className="text-sm font-semibold mb-3">Appointments</h4>
              {formattedPatient.appointments.length > 0 ? (
                <DataTable
                  columns={appointmentColumns}
                  data={formattedPatient.appointments}
                />
              ) : (
                <div className="text-center py-8 text-gray-500 text-sm">
                  No appointments found for this patient.
                </div>
              )}
            </>
          )}

          {/* NOTES */}
          {activeTab === "Notes" && (
            <div className="space-y-3">
              {formattedPatient.notes.length > 0 ? (
                formattedPatient.notes.map((n, i) => (
                  <div key={i} className="bg-gray-50 p-3 rounded-md text-sm">
                    <div className="text-xs text-gray-500 mb-1">
                      {n.date} · {n.by}
                    </div>
                    <div>{n.text}</div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-500 text-sm">
                  No notes available.
                </div>
              )}

              <div className="bg-emerald-50 p-3 rounded-md text-xs text-gray-600">
                Click to add or edit internal notes…
              </div>
            </div>
          )}

          {/* PAYMENTS */}
          {activeTab === "Payments" && (
            <div className="text-sm text-gray-500">
              No payment records available.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- HELPERS ---------------- */

function Tag({ label }) {
  return (
    <span className="px-3 py-1 rounded-full text-xs bg-gray-100 text-gray-700">
      {label}
    </span>
  );
}

function Tab({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`
        px-4 py-2 text-sm rounded-t-md border
        ${active
          ? "bg-white border-gray-200 border-b-white text-emerald-600 font-medium relative -mb-px"
          : "bg-transparent border-transparent text-gray-500 hover:text-gray-700"}
      `}
    >
      {label}
    </button>
  );
}

function StatusPill({ status }) {
  const map = {
    Completed: "bg-emerald-50 text-emerald-600",
    Upcoming: "bg-blue-50 text-blue-600",
    Cancelled: "bg-red-50 text-red-600",
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs ${map[status]}`}>
      {status}
    </span>
  );
}
