import React, { useMemo, useState } from "react";
import {
  FiDownload,
  FiEye,
  FiRefreshCcw,
} from "react-icons/fi";
import {
  FaRupeeSign,
  FaMoneyBillWave,
  FaUniversity,
  FaCreditCard,
} from "react-icons/fa";
import SideBar from "../Components/bars/SideBar";
import SearchBar from "../Components/common/SearchBar";
import DataTable from "../Components/common/DataTable";
import { useGetPayments } from "../Services/AdminapiHook";

export default function PaymentsAndReports() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [query, setQuery] = useState("");

  /* API */
  const { data: payments = [], isLoading } = useGetPayments();

  /* MAP API DATA → TABLE DATA */
  const tableData = useMemo(() => {
    return payments.map((p) => ({
      date: new Date(p.payment_date).toLocaleString(),
      patient: p.patient_name,
      mobile: p.patient_phone,
      service: p.service_name,
      amount: `₹${p.payment_details?.amount || p.service_price}`,
      mode: p.payment_method,
      status: p.payment_status,
    }));
  }, [payments]);

  /* SEARCH */
  const filteredData = useMemo(() => {
    return tableData.filter(
      (t) =>
        t.patient?.toLowerCase().includes(query.toLowerCase()) ||
        t.mobile?.includes(query)
    );
  }, [query, tableData]);

  /* KPI CALCULATIONS */
  const kpis = useMemo(() => {
    const totalRevenue = payments.reduce(
      (sum, p) => sum + Number(p.payment_details?.amount || 0),
      0
    );

    const today = new Date().toDateString();
    const todaysRevenue = payments
      .filter(
        (p) => new Date(p.payment_date).toDateString() === today
      )
      .reduce(
        (sum, p) => sum + Number(p.payment_details?.amount || 0),
        0
      );

    return [
      {
        title: "Total Revenue",
        value: `₹${totalRevenue}`,
        icon: <FaRupeeSign />,
      },
      {
        title: "Today's Revenue",
        value: `₹${todaysRevenue}`,
        icon: <FaRupeeSign />,
      },
    ];
  }, [payments]);

  /* TABLE COLUMNS */
  const columns = [
    { key: "date", header: "Date" },
    { key: "patient", header: "Patient" },
    { key: "mobile", header: "Mobile Number" },
    { key: "service", header: "Service" },
    {
      key: "amount",
      header: "Amount",
      render: (v) => <span className="font-medium">{v}</span>,
    },
    {
      key: "mode",
      header: "Payment Mode",
      render: (v) => (
        <div className="flex items-center gap-2 text-gray-700">
          {v === "CARD" && <FaCreditCard />}
          {v === "UPI" && <FaUniversity />}
          {v === "CASH" && <FaMoneyBillWave />}
          {v === "RAZORPAY" && <FaCreditCard />}
          <span>{v}</span>
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (v) => <StatusPill status={v} />,
    },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Loading payments...
      </div>
    );
  }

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

          {/* KPI CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {kpis.map((k, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-4 shadow-sm flex justify-between"
              >
                <div>
                  <div className="text-xs text-gray-500">{k.title}</div>
                  <div className="text-lg font-semibold mt-1">{k.value}</div>
                </div>
                <div className="w-10 h-10 rounded-full bg-gray-100/70 flex items-center justify-center text-gray-700">
                  {k.icon}
                </div>
              </div>
            ))}
          </div>

          {/* SEARCH */}
          <div className="w-full lg:max-w-sm ml-auto">
            <SearchBar
              value={query}
              onChange={setQuery}
              placeholder="Search by patient or mobile number..."
            />
          </div>

          {/* TABLE */}
          <div className="bg-white rounded-2xl shadow-sm p-4">
            <DataTable columns={columns} data={filteredData} />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- HELPERS ---------------- */

function StatusPill({ status }) {
  const styles = {
    PAID: "bg-emerald-100/60 text-emerald-700",
    PENDING: "bg-orange-100/60 text-orange-700",
    FAILED: "bg-red-100/60 text-red-700",
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs ${styles[status]}`}>
      {status}
    </span>
  );
}
