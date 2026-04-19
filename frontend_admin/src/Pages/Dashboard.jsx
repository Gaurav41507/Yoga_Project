import React, { useMemo, useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import {
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiEye,
} from "react-icons/fi";
import { LiaRupeeSignSolid } from "react-icons/lia";

import SideBar from "../Components/bars/SideBar";
import DataTable from "../Components/common/DataTable";
import AddAppointmentModal from "../Components/Forms/AddAppointmentModal";
import {
  useGetAppointments,
} from "../Services/AdminapiHook";

/* ---------------- HELPERS ---------------- */

const WEEK_ORDER = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTH_ORDER = ["W1", "W2", "W3", "W4"];
const YEAR_ORDER = [
  "Jan","Feb","Mar","Apr","May","Jun",
  "Jul","Aug","Sep","Oct","Nov","Dec",
];

const DAY_COLORS = [
  "#ef4444",
  "#010404ff",
  "#eab308",
  "#22c55e",
  "#14adb8ff",
  "#1123c9ff",
  "#a855f7",
];

/* ---------------- THERAPISTS ---------------- */

const TODAYS_THERAPISTS = [
  { id: 1, name: "Dr. Anjali Sharma", role: "Psychologist", sessions: 5, status: "In session" },
  { id: 2, name: "Vikram Singh", role: "Counselor", sessions: 3, status: "Available" },
  { id: 3, name: "Meera R.", role: "Healer", sessions: 0, status: "Offline" },
];

/* ---------------- KPI CARD ---------------- */

function KPICard({ title, value, subtitle, trend, Icon }) {
  return (
    <div className="bg-white border border-gray-100 rounded-xl p-4">
      <div className="flex justify-between items-center">
        <p className="text-sm text-gray-500">{title}</p>
        <Icon className="text-gray-400" />
      </div>
      <div className="mt-2 text-2xl font-semibold">{value}</div>
      <div className="mt-1 text-sm text-emerald-600">
        {trend === "up" && "↑ "} {subtitle}
      </div>
    </div>
  );
}

/* ---------------- DASHBOARD ---------------- */

export default function Dashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showAddAppointment, setShowAddAppointment] = useState(false);
  const [range, setRange] = useState("WEEKLY");

  const today = new Date();
  const todayStr = today.toDateString();

  const { data: appointments = [], isLoading } = useGetAppointments();

  /* ---------------- TODAY DATA ---------------- */

  const todaysAppointments = useMemo(() => {
    return appointments.filter(
      (a) => new Date(a.preferred_date).toDateString() === todayStr
    );
  }, [appointments, todayStr]);

  const completed = todaysAppointments.filter((a) => a.status === "completed").length;
  const pending = todaysAppointments.filter((a) => a.status === "pending").length;

  const revenue = todaysAppointments.reduce(
    (sum, a) => sum + Number(a.payment_details?.amount || 0),
    0
  );

  /* ---------------- KPI DATA ---------------- */

  const KPI_CARDS = [
    { title: "Appointments", value: todaysAppointments.length, subtitle: "Today", trend: "up", Icon: FiCalendar },
    { title: "Pending", value: pending, subtitle: "Requires action", trend: "neutral", Icon: FiClock },
    { title: "Completed", value: completed, subtitle: "+2 from yesterday", trend: "up", Icon: FiCheckCircle },
    { title: "Revenue", value: `₹${revenue.toLocaleString()}`, subtitle: "+12%", trend: "up", Icon: LiaRupeeSignSolid },
  ];

  /* ---------------- GRAPH (FIXED) ---------------- */
  /* ✅ NO hooks in loops */

  const weeklyData = useMemo(() => {
    const map = {};
    WEEK_ORDER.forEach((d) => (map[d] = 0));

    appointments.forEach((a) => {
      const day = new Date(a.preferred_date).toLocaleDateString("en-US", {
        weekday: "short",
      });
      if (map[day] !== undefined) {
        map[day] += 1;
      }
    });

    return WEEK_ORDER.map((d) => ({
      label: d,
      value: map[d],
    }));
  }, [appointments]);

  const monthlyData = MONTH_ORDER.map((w) => ({
    label: w,
    value: Math.floor(Math.random() * 20) + 5,
  }));

  const yearlyData = YEAR_ORDER.map((m) => ({
    label: m,
    value: Math.floor(Math.random() * 80) + 20,
  }));

  const graphData =
    range === "WEEKLY"
      ? weeklyData
      : range === "MONTHLY"
      ? monthlyData
      : yearlyData;

  /* ---------------- TABLE DATA ---------------- */

  const todayColumns = [
    { key: "patient", header: "Patient" },
    { key: "service", header: "Service" },
    { key: "time", header: "Time" },
    {
      key: "status",
      header: "Status",
      render: (v) => (
        <span className="px-3 py-1 rounded-full text-xs bg-emerald-50 text-emerald-700 border border-emerald-200">
          {v}
        </span>
      ),
    },
  ];

  const therapistColumns = [
    { key: "name", header: "Therapist Name" },
    { key: "role", header: "Role" },
    { key: "sessions", header: "Today's Sessions" },
    {
      key: "status",
      header: "Status",
      render: (v) => (
        <span className="px-3 py-1 rounded-full text-xs bg-gray-100 text-gray-600">
          {v}
        </span>
      ),
    },
  ];

  const tableData = todaysAppointments.map((a) => ({
    patient: a.patient_name,
    service: a.service_name,
    time: a.preferred_time?.slice(0, 5),
    status: a.status,
  }));

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        <SideBar
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
        />

        <div className="flex-1 p-6 lg:p-10 space-y-8">

          {/* KPI */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {KPI_CARDS.map((k) => (
              <KPICard key={k.title} {...k} />
            ))}
          </section>

          {/* GRAPH */}
          <section className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <h3 className="font-semibold mb-4">Sessions Overview</h3>

            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={graphData}>
                  <defs>
                    <linearGradient id="sessionGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="#10b981" stopOpacity={0.08} />
                    </linearGradient>
                  </defs>

                  <XAxis dataKey="label" tickLine={false} axisLine={false} />
                  <YAxis tickLine={false} axisLine={false} allowDecimals={false} />
                  <CartesianGrid strokeDasharray="3 3" />

                  <Tooltip formatter={(v) => [`${v} appointments`, ""]} />

                  <Area
                    type="monotone"
                    dataKey="value"
                    fill="url(#sessionGradient)"
                    stroke="#10b981"
                    strokeWidth={3}
                    activeDot={({ cx, cy, index }) => (
                      <circle
                        cx={cx}
                        cy={cy}
                        r={6}
                        fill="#fff"
                        stroke={DAY_COLORS[index % DAY_COLORS.length]}
                        strokeWidth={3}
                      />
                    )}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="flex justify-center gap-3 mt-4">
              {["WEEKLY", "MONTHLY", "YEARLY"].map((r) => (
                <button
                  key={r}
                  onClick={() => setRange(r)}
                  className={`px-4 py-1.5 rounded-full text-sm border ${
                    range === r
                      ? "bg-emerald-600 text-white"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </section>

          {/* TODAY SECTION */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-2xl border">
              <div className="p-6 border-b flex justify-between">
                <h3 className="font-semibold">Today’s Appointments</h3>
                <button
                  onClick={() => setShowAddAppointment(true)}
                  className="bg-emerald-600 text-white px-4 py-2 rounded-full text-sm"
                >
                  + Add Appointment
                </button>
              </div>
              <div className="p-6">
                <DataTable columns={todayColumns} data={tableData} />
              </div>
            </div>

            <div className="bg-white rounded-2xl border">
              <div className="p-6 border-b">
                <h3 className="font-semibold">Today’s Therapists</h3>
              </div>
              <div className="p-6">
                <DataTable columns={therapistColumns} data={TODAYS_THERAPISTS} />
              </div>
            </div>
          </section>

        </div>
      </div>

      <AddAppointmentModal
        open={showAddAppointment}
        onClose={() => setShowAddAppointment(false)}
      />
    </div>
  );
}
