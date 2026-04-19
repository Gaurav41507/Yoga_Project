import React, { useMemo, useState, useEffect } from "react";
import { FiPlus, FiEdit2, FiTrash2 } from "react-icons/fi";
import SideBar from "../Components/bars/SideBar";
import DataTable from "../Components/common/DataTable";
import SearchBar from "../Components/common/SearchBar";
import toast from "react-hot-toast";
import {
  useGetServices,
  useCreateSlot,
  useGetSlots,
  useUpdateSlot,
  useDeleteSlot,
} from "../Services/AdminapiHook";
import AddSlotModal from "../Components/Forms/AddSlots";

/* ===================================================== */
/* ================= MAIN COMPONENT ==================== */
/* ===================================================== */

export default function Slot() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [editSlot, setEditSlot] = useState(null);
  const [query, setQuery] = useState("");

  const { data: apiSlots = [], isLoading } = useGetSlots();

  /* 🔑 LOCAL STATE = TABLE SOURCE OF TRUTH */
  const [slots, setSlots] = useState([]);

  /* Sync API → local */
  useEffect(() => {
    setSlots(apiSlots.map((s) => ({ ...s })));
  }, [apiSlots]);

  /* ================= TABLE DATA ================= */

  const tableData = useMemo(() => {
    return slots.map((s) => ({
      id: s.id,
      service: s.service_name ?? "—",
      date: s.slot_date
        ? new Date(s.slot_date).toLocaleDateString()
        : "—",
      time: `${s.start_time?.slice(0, 5) || "--"} - ${s.end_time?.slice(0, 5) || "--"
        }`,
      bookings: `${s.booked_count ?? 0} / ${s.max_bookings ?? 0}`,
      status: s.is_active ? "Active" : "Inactive",
      raw: { ...s },
    }));
  }, [slots]);

  /* ================= SAFE SEARCH ================= */

  const filteredData = tableData.filter((s) => {
    const service = s.service || "";
    const date = s.date || "";
    return (
      service.toLowerCase().includes(query.toLowerCase()) ||
      date.includes(query)
    );
  });

  /* ================= CRUD HANDLERS ================= */

  const handleCreate = (newSlot) => {
    setSlots((prev) => [{ ...newSlot }, ...prev]);
  };

  const handleUpdate = (updatedSlot) => {
    setSlots((prev) =>
      prev.map((s) =>
        s.id === updatedSlot.id ? { ...updatedSlot } : s
      )
    );
  };

  const handleDelete = (id) => {
    setSlots((prev) => prev.filter((s) => s.id !== id));
  };

  /* ================= TABLE COLUMNS ================= */

  const columns = [
    { key: "service", header: "Service" },
    { key: "date", header: "Date" },
    { key: "time", header: "Time" },
    { key: "bookings", header: "Bookings" },
    {
      key: "status",
      header: "Status",
      render: (v) => (
        <span
          className={`px-3 py-1 rounded-full text-xs ${v === "Active"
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
          <IconBtn onClick={() => setEditSlot(row.raw)}>
            <FiEdit2 />
          </IconBtn>
          <DeleteSlotButton id={row.id} onDeleted={handleDelete} />
        </div>
      ),
    },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Loading slots...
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
          <div className="flex justify-between items-center">
            <SearchBar
              value={query}
              onChange={setQuery}
              placeholder="Search by service or date"
            />

            <button
              onClick={() => setShowAdd(true)}
              className="flex items-center gap-2 bg-emerald-600 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-emerald-700 transition"
            >
              <FiPlus />
              Create Slot
            </button>
          </div>

          <DataTable columns={columns} data={filteredData} />

          {showAdd && (
            <AddSlotModal onClose={() => setShowAdd(false)} />
          )}

          {editSlot && (
            <EditSlotModal
              slot={editSlot}
              onClose={() => setEditSlot(null)}
              onUpdated={handleUpdate}
            />
          )}
        </div>
      </div>
    </div>
  );
}

/* ===================================================== */
/* ================= ADD SLOT MODAL ==================== */
/* ===================================================== */

/* OLD MODAL - Now using AddSlotModal from Forms/AddSlots.jsx
function AddSlotModal({ onClose, onCreated }) {
  const { data: services = [] } = useGetServices();
  const { mutate: createSlot, isPending } = useCreateSlot();

  const today = new Date().toISOString().split("T")[0];

  const [form, setForm] = useState({
    service_id: "",
    slot_date: "",
    start_time: "",
    end_time: "",
    max_bookings: "",
  });

  const handleSubmit = () => {
    createSlot(
      {
        service_id: Number(form.service_id),
        slot_date: form.slot_date,
        start_time: form.start_time,
        end_time: form.end_time,
        max_bookings: Number(form.max_bookings),
      },
      {
        onSuccess: (res) => {
          toast.success("Slot created successfully");
          onCreated(
            res?.slot ?? {
              ...form,
              id: Date.now(),
              booked_count: 0,
              is_active: true,
            }
          );
          onClose();
        },
      }
    );
  };

  return (
    <Modal title="Create Slot" onClose={onClose}>
      <select
        value={form.service_id}
        onChange={(e) =>
          setForm({ ...form, service_id: e.target.value })
        }
        className="input"
      >
        <option value="">Select Service</option>
        {services.map((s) => (
          <option key={s.id} value={s.id}>
            {s.service_name}
          </option>
        ))}
      </select>

      <input
        type="date"
        min={today}
        value={form.slot_date}
        onChange={(e) =>
          setForm({ ...form, slot_date: e.target.value })
        }
        className="input"
      />

      <div className="grid grid-cols-2 gap-3">
        <input
          type="time"
          value={form.start_time}
          onChange={(e) =>
            setForm({ ...form, start_time: e.target.value })
          }
          className="input"
        />
        <input
          type="time"
          value={form.end_time}
          onChange={(e) =>
            setForm({ ...form, end_time: e.target.value })
          }
          className="input"
        />
      </div>

      <input
        type="number"
        placeholder="Max bookings"
        value={form.max_bookings}
        onChange={(e) =>
          setForm({ ...form, max_bookings: e.target.value })
        }
        className="input"
      />

      <button
        onClick={handleSubmit}
        disabled={isPending}
        className="btn-primary w-full"
      >
        {isPending ? "Creating..." : "Create Slot"}
      </button>
    </Modal>
  );
}
*/

/* ===================================================== */
/* ================= EDIT SLOT MODAL =================== */
/* ===================================================== */

function EditSlotModal({ slot, onClose, onUpdated }) {
  const { mutate: updateSlot, isPending } = useUpdateSlot();
  const today = new Date().toISOString().split("T")[0];

  const [form, setForm] = useState({
    slot_date: slot.slot_date?.split("T")[0] || "",
    start_time: slot.start_time || "",
    end_time: slot.end_time || "",
    max_bookings: slot.max_bookings || 1,
  });

  const handleSubmit = () => {
    updateSlot(
      {
        id: slot.id,
        payload: {
          slot_date: form.slot_date,
          start_time: form.start_time,
          end_time: form.end_time,
          max_bookings: Number(form.max_bookings),
        },
      },
      {
        onSuccess: () => {
          toast.success("Slot updated successfully");
          onUpdated({
            ...slot,
            ...form,
            max_bookings: Number(form.max_bookings),
          });
          onClose();
        },
      }
    );
  };

  return (
    <Modal title="Edit Slot" onClose={onClose}>
      <input
        type="date"
        min={today}
        value={form.slot_date}
        onChange={(e) =>
          setForm({ ...form, slot_date: e.target.value })
        }
        className="input"
      />

      <div className="grid grid-cols-2 gap-3">
        <input
          type="time"
          value={form.start_time}
          onChange={(e) =>
            setForm({ ...form, start_time: e.target.value })
          }
          className="input"
        />
        <input
          type="time"
          value={form.end_time}
          onChange={(e) =>
            setForm({ ...form, end_time: e.target.value })
          }
          className="input"
        />
      </div>

      <input
        type="number"
        min={1}
        value={form.max_bookings}
        onChange={(e) =>
          setForm({ ...form, max_bookings: e.target.value })
        }
        className="input"
      />

      <button
        onClick={handleSubmit}
        disabled={isPending}
        className="btn-primary w-full"
      >
        {isPending ? "Updating..." : "Update Slot"}
      </button>
    </Modal>
  );
}

/* ===================================================== */
/* ================= DELETE SLOT ======================= */
/* ===================================================== */

function DeleteSlotButton({ id, onDeleted }) {
  const { mutate } = useDeleteSlot();

  return (
    <IconBtn
      danger
      onClick={() => {
        if (confirm("Delete this slot?")) {
          mutate(id, {
            onSuccess: () => {
              toast.success("Slot deleted");
              onDeleted(id);
            },
          });
        }
      }}
    >
      <FiTrash2 />
    </IconBtn>
  );
}

/* ===================================================== */
/* ================= REUSABLE ========================== */
/* ===================================================== */

function IconBtn({ children, onClick, danger }) {
  return (
    <button
      onClick={onClick}
      className={`w-8 h-8 rounded-full flex items-center justify-center ${danger
        ? "text-red-600 hover:bg-red-50"
        : "text-gray-600 hover:bg-gray-100"
        }`}
    >
      {children}
    </button>
  );
}

function Modal({ title, children, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center">
      <div className="bg-white w-full max-w-md rounded-xl p-6 space-y-4">
        <div className="flex justify-between font-semibold">
          {title}
          <button onClick={onClose}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}
