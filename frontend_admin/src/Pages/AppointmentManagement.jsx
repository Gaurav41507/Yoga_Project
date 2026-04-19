import React, { useState, useMemo } from "react";
import SideBar from "../Components/bars/SideBar";
import DataTable from "../Components/common/DataTable";
import SearchBar from "../Components/common/SearchBar";
import AddAppointmentModal from "../Components/Forms/AddAppointmentModal";
import {
  useGetAppointments,
  useGetAppointmentsByDate,
  useScheduleAppointment,
  useUpdateAppointment,
  useGetTherapistById,
  useGetServices,
} from "../Services/AdminapiHook";
import {
  FiPlus,
  FiEye,
  FiEdit2,
  FiCheck,
  FiX,
  FiCalendar,
  FiClock,
} from "react-icons/fi";
import toast from "react-hot-toast";

/* ========================================================= */

export default function AppointmentManagement() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [filterDate, setFilterDate] = useState("");
  const [showAdd, setShowAdd] = useState(false);

  const [scheduleFor, setScheduleFor] = useState(null);
  const [scheduleTime, setScheduleTime] = useState({
    preferred_date: "",
    preferred_time: "",
  });

  const [editFor, setEditFor] = useState(null);
  const [editForm, setEditForm] = useState({
    status: "",
    payment_status: "",
    notes: "",
  });

  /* ---------------- APIs ---------------- */

  const { data: allAppointments = [] } = useGetAppointments();
  const { data: dateAppointments = [] } =
    useGetAppointmentsByDate(filterDate, !!filterDate);

  const { mutate: scheduleAppointment } = useScheduleAppointment();
  const { mutate: updateAppointment } = useUpdateAppointment();
  const { data: services = [] } = useGetServices();
  const servicePriceMap = useMemo(() => {
    const map = {};
    services.forEach((s) => {
      map[s.id] = Number(s.price);
    });
    return map;
  }, [services]);


  const appointments = filterDate ? dateAppointments : allAppointments;

  /* ---------------- TABLE DATA ---------------- */

  const tableData = useMemo(() => {
    return appointments.map((a) => ({
      id: a.id,
      name: a.patient_name,
      mobile: a.patient_phone,
      service: a.service_name,
      therapist_id: a.therapist_id,

      datetime: `${new Date(a.preferred_date).toDateString()} · ${formatTime(
        a.preferred_time
      )}`,

      status: a.status,
      payment_status: a.payment_status || "UNPAID",
      payment_method: a.payment_method || "N/A",

      //  THIS NOW WORKS
      amount_paid: (() => {
        let details = a.payment_details;
        if (typeof details === "string") {
          try {
            details = JSON.parse(details);
          } catch (e) {
            details = null;
          }
        }
        return (
          details?.amount ??
          servicePriceMap[Number(a.service_id)] ??
          0
        );
      })(),

      notes: a.notes,
      raw: a,
    }));
  }, [appointments, servicePriceMap]);


  const filteredData = tableData.filter(
    (a) =>
      a.name?.toLowerCase().includes(query.toLowerCase()) ||
      a.mobile?.includes(query)
  );

  /* ---------------- SCHEDULE ---------------- */

  const handleSchedule = () => {
    if (!scheduleTime.preferred_date || !scheduleTime.preferred_time) {
      toast.error("Select valid date & time");
      return;
    }




    // 🔒 PREVENT DOUBLE BOOKING
    const conflicts = appointments.filter(
      (a) =>
        a.therapist_id === scheduleFor.therapist_id &&
        a.preferred_date === scheduleTime.preferred_date &&
        a.preferred_time === scheduleTime.preferred_time &&
        a.status !== "cancelled"
    );

    if (conflicts.length) {
      toast.error("This slot is already booked");
      return;
    }

    scheduleAppointment(
      {
        id: scheduleFor.id,
        preferred_date: scheduleTime.preferred_date,
        preferred_time: scheduleTime.preferred_time,
      },
      {
        onSuccess: () => {
          toast.success("Appointment scheduled");
          setScheduleFor(null);
          setScheduleTime({ preferred_date: "", preferred_time: "" });
        },
      }
    );
  };

  /* ---------------- UPDATE ---------------- */

  const handleUpdate = () => {
    updateAppointment(
      { id: editFor.id, payload: editForm },
      {
        onSuccess: () => {
          toast.success("Appointment updated");
          setEditFor(null);
        },
      }
    );
  };

  /* ---------------- COLUMNS ---------------- */

  const columns = [
    { key: "name", header: "Patient" },
    { key: "mobile", header: "Mobile" },
    { key: "service", header: "Service" },
    { key: "datetime", header: "Preferred Time" },
    {
      key: "status",
      header: "Status",
      render: (v) => <StatusPill status={v} />,
    },
    {
      key: "payment_status",
      header: "Payment Status",
      render: (v) => <PaymentPill payment={v} />,
    },
    {
      key: "payment_method",
      header: "Payment Method",
      render: (v) => (
        <span className="px-3 py-1 rounded-full text-xs bg-blue-50 text-blue-700">
          {v}
        </span>
      ),
    },
    {
      key: "amount_paid",
      header: "Amount Paid",
      render: (v) => (
        <span className="font-medium text-gray-900">
          ₹{Number(v).toFixed(2)}
        </span>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      render: (_, row) => (
        <div className="flex gap-2 justify-center">
          <ActionIcon variant="schedule" onClick={() => setScheduleFor(row.raw)}>
            <FiCheck />
          </ActionIcon>
          <ActionIcon
            variant="edit"
            onClick={() => {
              setEditFor(row.raw);
              setEditForm({
                status: row.status,
                payment_status: row.payment_status,
                notes: row.notes || "",
              });
            }}
          >
            <FiEdit2 />
          </ActionIcon>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex gap-6">
        <SideBar
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
        />

        <div className="flex-1 p-6 space-y-6 ml-4">
          {/* HEADER */}
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-800">Appointment Management</h1>
            <button
              onClick={() => setShowAdd(true)}
              className="bg-emerald-600 text-white px-5 py-2.5 rounded-full flex items-center gap-2 hover:bg-emerald-700 transition-colors font-medium"
            >
              <FiPlus /> Add Appointment
            </button>
          </div>

          {/* SEARCH AND FILTER */}
          <div className="flex gap-4">
            <div className="flex-1">
              <SearchBar
                value={query}
                onChange={setQuery}
                placeholder="Search by name or mobile"
              />
            </div>
            <div className="flex items-center gap-2">
              <FiCalendar className="text-gray-500" />
              <input
                type="date"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                className="border border-gray-300 px-4 py-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
              />
            </div>
          </div>

          <DataTable columns={columns} data={filteredData} />

          <AddAppointmentModal
            open={showAdd}
            onClose={() => setShowAdd(false)}
          />

          {scheduleFor && (
            <SimpleModal
              title="Schedule Appointment"
              onClose={() => setScheduleFor(null)}
            >
              <ScheduleDateTime
                therapistId={scheduleFor.therapist_id}
                appointments={appointments}
                onChange={setScheduleTime}
              />
              <button
                onClick={handleSchedule}
                className="mt-4 bg-emerald-600 text-white px-4 py-2 rounded w-full"
              >
                Confirm Schedule
              </button>
            </SimpleModal>
          )}

          {editFor && (
            <SimpleModal
              title="Update Appointment"
              onClose={() => setEditFor(null)}
            >
              <select
                value={editForm.status}
                onChange={(e) =>
                  setEditForm({ ...editForm, status: e.target.value })
                }
                className="border px-3 py-2 w-full mb-2"
              >
                <option value="confirmed">Confirmed</option>
                <option value="completed">Completed</option>
                <option value="pending">Pending</option>
                <option value="cancelled">Cancelled</option>
              </select>

              <button
                onClick={handleUpdate}
                className="bg-emerald-600 text-white px-4 py-2 rounded w-full"
              >
                Save
              </button>
            </SimpleModal>
          )}
        </div>
      </div>
    </div>
  );
}

/* ========================================================= */
/* SCHEDULING COMPONENT */

function ScheduleDateTime({ therapistId, appointments, onChange }) {
  const today = new Date().toISOString().split("T")[0];
  const { data } = useGetTherapistById(therapistId, !!therapistId);
  const availability = data?.availability || [];

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const dayMap = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const dayAvailability = useMemo(() => {
    if (!date) return [];
    const d = dayMap[new Date(date).getDay()];
    return availability.filter((a) => a.day_of_week === d);
  }, [date, availability]);

  const bookedTimes = appointments
    .filter(
      (a) =>
        a.therapist_id === therapistId &&
        a.preferred_date === date &&
        a.status !== "cancelled"
    )
    .map((a) => a.preferred_time);

  const validTimes = useMemo(() => {
    const t = [];
    dayAvailability.forEach((a) => {
      let [h, m] = a.start_time.split(":").map(Number);
      const [eh, em] = a.end_time.split(":").map(Number);
      while (h < eh || (h === eh && m < em)) {
        t.push(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`);
        m += 30;
        if (m >= 60) {
          h++;
          m = 0;
        }
      }
    });
    return t;
  }, [dayAvailability]);

  const nextFree = validTimes.find((t) => !bookedTimes.includes(t));

  return (
    <div className="space-y-4">
      <input
        type="date"
        min={today}
        value={date}
        onChange={(e) => {
          setDate(e.target.value);
          setTime("");
        }}
        className="border px-3 py-2 w-full rounded"
      />

      {dayAvailability.map((a, i) => (
        <div
          key={i}
          className="bg-emerald-50 text-emerald-700 text-sm px-3 py-1 rounded"
        >
          {a.start_time} – {a.end_time}
        </div>
      ))}

      <select
        value={time}
        onChange={(e) => {
          setTime(e.target.value);
          onChange({ preferred_date: date, preferred_time: e.target.value });
        }}
        disabled={!date}
        className="border px-3 py-2 w-full rounded"
      >
        <option value="">Select time</option>
        {validTimes.map((t) => (
          <option key={t} value={t} disabled={bookedTimes.includes(t)}>
            {t} {bookedTimes.includes(t) ? "(Booked)" : ""}
          </option>
        ))}
      </select>

      {!time && nextFree && (
        <p className="text-xs text-gray-500">
          Next available slot: {nextFree}
        </p>
      )}
    </div>
  );
}

/* ========================================================= */
/* UI HELPERS */

function SimpleModal({ title, children, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/30 z-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl w-full max-w-md">
        <div className="flex justify-between mb-4">
          <h3 className="font-semibold">{title}</h3>
          <button onClick={onClose}>
            <FiX />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function ActionIcon({ children, onClick, variant }) {
  const map = {
    schedule: "text-emerald-600 hover:bg-emerald-50",
    edit: "text-red-600 hover:bg-red-50",
  };
  return (
    <button
      onClick={onClick}
      className={`w-8 h-8 rounded-full flex items-center justify-center ${map[variant]}`}
    >
      {children}
    </button>
  );
}

function StatusPill({ status }) {
  const statusColors = {
    confirmed: "bg-blue-100 text-blue-700",
    completed: "bg-green-100 text-green-700",
    pending: "bg-yellow-100 text-yellow-700",
    cancelled: "bg-red-100 text-red-700",
    scheduled: "bg-purple-100 text-purple-700",
  };

  const colorClass = statusColors[status?.toLowerCase()] || "bg-gray-100 text-gray-700";

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium ${colorClass}`}>
      {status}
    </span>
  );
}

function PaymentPill({ payment }) {
  const paymentColors = {
    paid: "bg-green-100 text-green-700",
    unpaid: "bg-red-100 text-red-700",
    pending: "bg-yellow-100 text-yellow-700",
    refunded: "bg-orange-100 text-orange-700",
  };

  const colorClass = paymentColors[payment?.toLowerCase()] || "bg-gray-100 text-gray-700";

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium ${colorClass}`}>
      {payment}
    </span>
  );
}

function formatTime(time) {
  if (!time) return "—";
  const [h, m] = time.split(":");
  let hour = Number(h);
  const ampm = hour >= 12 ? "PM" : "AM";
  hour = hour % 12 || 12;
  return `${hour}:${m} ${ampm}`;
}
