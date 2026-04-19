import React, { useState, useMemo } from "react";
import { FiEye, FiEdit2 } from "react-icons/fi";
import SideBar from "../Components/bars/SideBar";
import DataTable from "../Components/common/DataTable";
import SearchBar from "../Components/common/SearchBar";
import PatientProfileDrawer from "../Pages/Patients/PatientProfileDrawer";
import { useGetPatients } from "../Services/AdminapiHook";

export default function Patients() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedPatient, setSelectedPatient] = useState(null);

  /* API */
  const { data: patients = [], isLoading } = useGetPatients();

  /* MAP API DATA → UI DATA */
  const tableData = useMemo(() => {
    return patients.map((p) => ({
      id: p.id,
      name: p.name,
      mobile: p.phone,
      email: p.email,
      createdAt: new Date(p.created_at).toLocaleDateString(),
      status: p.is_active ? "Active" : "Inactive",
      raw: p, // Store full patient object
    }));
  }, [patients]);

  /* SEARCH */
  const filtered = tableData.filter(
    (p) =>
      p.name?.toLowerCase().includes(query.toLowerCase()) ||
      p.mobile?.includes(query)
  );

  const columns = [
    {
      key: "id",
      header: "Patient ID",
      render: (v) => (
        <span className="font-medium text-gray-700">
          {v}
        </span>
      ),

    },
    {
      key: "patient",
      header: "Patient",
      render: (_, row) => (
        <div>
          <div className="font-medium text-gray-800">
            {row.name}
          </div>
          <div className="text-xs text-gray-500">
            Created {row.createdAt}
          </div>
        </div>
      ),
    },
    { key: "mobile", header: "Mobile Number" },
    { key: "email", header: "Email" },
    {
      key: "status",
      header: "Status",
      render: (v) => (
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${v === "Active"
              ? "bg-emerald-50 text-emerald-600"
              : "bg-gray-100 text-gray-500"
            }`}
        >
          {v}
        </span>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      render: (_, row) => (
        <div className="flex gap-2">
          <IconBtn onClick={() => setSelectedPatient(row.raw)}>
            <FiEye />
          </IconBtn>
          <IconBtn>
            <FiEdit2 />
          </IconBtn>
        </div>
      ),
    },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Loading patients...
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

        <div className="flex-1 p-6 lg:p-10 space-y-6">
          <SearchBar
            value={query}
            onChange={setQuery}
            placeholder="Search by name or mobile…"
          />

          <DataTable columns={columns} data={filtered} />

          <PatientProfileDrawer
            open={!!selectedPatient}
            patient={selectedPatient}
            onClose={() => setSelectedPatient(null)}
          />
        </div>
      </div>
    </div>
  );
}

/* ---------- Helper ---------- */

function IconBtn({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-100"
    >
      {children}
    </button>
  );
}


