import React, { useMemo, useState } from "react";
import { FaSearch, FaPlus, FaEye, FaEdit } from "react-icons/fa";
import AddTherapistForm from "../Components/Forms/AddTherapist";
import toast from "react-hot-toast";
import SideBar from "../Components/bars/SideBar";
import TherapistProfileModal from "../Components/Modals/TherapistProfileModal";
import {
  useGetTherapists,
  useUpdateTherapist,
  useDeleteTherapist,
} from "../Services/AdminapiHook";

export default function Therapists() {
  const { data: therapists = [], isLoading, error, refetch } = useGetTherapists();
  const { mutate: updateTherapistApi } = useUpdateTherapist();
  const { mutate: deleteTherapistApi } = useDeleteTherapist();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRole, setSelectedRole] = useState("All Roles");
  const [selectedStatus, setSelectedStatus] = useState("All Status");
  const [showAddForm, setShowAddForm] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [viewProfile, setViewProfile] = useState(null);

  const filteredTherapists = useMemo(() => {
    return therapists.filter((therapist) => {
      const matchesSearch = therapist.full_name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesRole =
        selectedRole === "All Roles" || therapist.role_type === selectedRole;
      const matchesStatus =
        selectedStatus === "All Status" || therapist.is_active === (selectedStatus === "Active");
      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [therapists, searchTerm, selectedRole, selectedStatus]);

  const handleAddTherapist = (formData) => {
    // This function might need to be updated to use a mutation hook
    // For now, it's kept as a placeholder if the form directly adds to state
    // or if the hook is integrated here.
    // The current implementation of AddTherapistForm likely uses a separate hook.
    toast.success("Therapist added successfully!");
    refetch(); // Refetch therapists after adding
  };

  if (isLoading) return <div className="min-h-screen flex items-center justify-center">Loading therapists...</div>;
  if (error) return <div className="min-h-screen flex items-center justify-center text-red-500">Error: {error.message}</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar */}
        <SideBar
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
        />

        {/* Main content with Dashboard spacing */}
        <div className="flex-1 p-6 lg:p-10 space-y-8">
          {/* Header & Add Button */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Therapists & Healers
              </h1>
              <p className="text-gray-500">Manage your therapy professionals</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1 max-w-md">
                <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                <input
                  type="text"
                  placeholder="Search by name, phone..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>

              <button
                onClick={() => setShowAddForm(true)}
                className="px-6 py-2 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 flex items-center gap-2 whitespace-nowrap shadow-lg hover:shadow-xl transition-all"
              >
                <FaPlus />
                Add Therapist
              </button>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-3 bg-gray-50 p-4 rounded-lg">
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <label className="font-medium">Roles:</label>
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="px-3 py-1 border border-gray-200 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white"
              >
                <option>All Roles</option>
                <option>Therapist</option>
                <option>Counselor</option>
                <option>Senior Therapist</option>
              </select>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-700">
              <label className="font-medium">Status:</label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-3 py-1 border border-gray-200 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white"
              >
                <option>All Status</option>
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>
          </div>

          {/* Therapists Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTherapists.map((therapist) => (
              <TherapistCard
                key={therapist.id}
                therapist={therapist}
                onEdit={updateTherapistApi}
                onDelete={deleteTherapistApi}
                onViewProfile={() => setViewProfile(therapist)}
              />
            ))}
          </div>

          {filteredTherapists.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              No therapists found matching your criteria.
            </div>
          )}
        </div>
      </div>

      <AddTherapistForm
        isOpen={showAddForm}
        onClose={() => setShowAddForm(false)}
        onSave={handleAddTherapist}
      />

      {viewProfile && (
        <TherapistProfileModal
          therapist={viewProfile}
          onClose={() => setViewProfile(null)}
        />
      )}
    </div>
  );
}

// TherapistCard component
function TherapistCard({ therapist, onEdit, onDelete, onViewProfile }) {
  const [fee, setFee] = useState(therapist.consultation_fee);
  const [originalFee, setOriginalFee] = useState(
    therapist.consultation_fee
  );
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = async () => {
    await onEdit({
      id: therapist.id,
      payload: {
        consultation_fee: Number(fee),
        is_active: therapist.is_active,
      },
    });

    setOriginalFee(fee);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFee(originalFee);
    setIsEditing(false);
  };

  const handleDelete = async () => {
    if (!window.confirm("Deactivate this therapist?")) return;
    await onDelete(therapist.id);
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition">

      {/* HEADER */}
      <div className="flex justify-between mb-4">
        <div>
          <h3 className="font-semibold text-lg">
            {therapist.full_name}
          </h3>
          <p className="text-sm text-gray-500">
            {therapist.role_type}
          </p>
        </div>

        {/* RED EDIT ICON */}
        <button
          onClick={() => setIsEditing(true)}
          className="text-red-500 hover:text-red-600"
          title="Edit consultation fee"
        >
          <FaEdit />
        </button>
      </div>

      {/* DETAILS */}
      <div className="text-sm text-gray-600 mb-2">
        {therapist.years_of_experience} years experience
      </div>

      <div className="text-xs text-gray-500 mb-4">
        Mode: {therapist.consultation_mode}
      </div>

      {/* PRICE */}
      <div className="mb-4">
        <label className="text-xs text-gray-500 block mb-1">
          Consultation Fee
        </label>

        <input
          type="number"
          value={fee}
          disabled={!isEditing}
          onChange={(e) => setFee(e.target.value)}
          className={`w-28 px-2 py-1 border rounded text-sm ${isEditing
              ? "border-emerald-500 bg-white"
              : "border-gray-200 bg-gray-100 cursor-not-allowed"
            }`}
        />
      </div>

      {/* ACTIONS */}
      <div className="flex gap-2">
        {isEditing ? (
          <>
            <button
              onClick={handleSave}
              className="flex-1 px-4 py-2 bg-emerald-600 text-white rounded-xl text-sm hover:bg-emerald-700"
            >
              Save
            </button>

            <button
              onClick={handleCancel}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-xl text-sm hover:bg-gray-50"
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              onClick={onViewProfile}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border rounded-xl text-sm hover:bg-gray-50"
            >
              <FaEye /> View Profile
            </button>

            <button
              onClick={handleDelete}
              className="flex-1 px-4 py-2 bg-red-500 text-white rounded-xl text-sm hover:bg-red-600"
            >
              Deactivate
            </button>
          </>
        )}
      </div>
    </div>
  );
}
