import React, { useState, useMemo } from "react";
import SideBar from "../Components/bars/SideBar";
import SearchBar from "../Components/common/SearchBar";
import AddServiceModal from "../Components/Forms/AddService";
import { FiPlus, FiEdit2 } from "react-icons/fi";
import {
  useGetServices,
  useDeleteService,
} from "../Services/AdminapiHook";

export default function Services() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  const { data: services = [], isLoading } = useGetServices();
  const { mutate: deleteService } = useDeleteService();

  const filteredServices = useMemo(() => {
    return services.filter((s) =>
      s.service_name?.toLowerCase().includes(query.toLowerCase())
    );
  }, [services, query]);

  const handleToggle = (service) => {
    if (
      window.confirm(
        `Delete "${service.service_name}" service?`
      )
    ) {
      deleteService(service.id);
    }
  };

  const handleEdit = (service) => {
    setSelectedService(service);
    setShowModal(true);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Loading services...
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
          {/* HEADER */}
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-800">
              Services
            </h2>

            <button
              onClick={() => {
                setSelectedService(null);
                setShowModal(true);
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-600 text-white text-sm"
            >
              <FiPlus /> Add Service
            </button>
          </div>

          {/* SEARCH */}
          <SearchBar
            value={query}
            onChange={setQuery}
            placeholder="Search services"
          />

          {/* GRID */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredServices.map((s) => (
              <div
                key={s.id}
                className="bg-white rounded-2xl p-5 shadow-sm space-y-3 relative"
              >
                {/* EDIT */}
                <button
                  onClick={() => handleEdit(s)}
                  className="absolute top-4 right-4 text-gray-400 hover:text-emerald-600"
                >
                  <FiEdit2 size={16} />
                </button>

                <h3 className="font-medium text-gray-800">
                  {s.service_name}
                </h3>

                {/* DELETE TOGGLE */}
                <div className="flex justify-between items-center">
                  <span className="text-xs text-red-500 font-medium">
                    DELETE
                  </span>

                  <button
                    onClick={() => handleToggle(s)}
                    className="w-10 h-6 rounded-full p-1 bg-red-500 hover:bg-red-600 transition"
                  >
                    <div className="w-4 h-4 bg-white rounded-full translate-x-4" />
                  </button>
                </div>

                {/* DURATION */}
                <div className="bg-gray-50 rounded-lg px-4 py-2 text-sm">
                  <p className="text-xs text-gray-400 uppercase">
                    Duration
                  </p>
                  <p className="text-gray-700">
                    {s.duration_minutes} mins
                  </p>
                </div>

                {/* PRICE */}
                <p className="text-lg font-semibold text-gray-800">
                  ₹ {Number(s.price)}
                </p>
              </div>
            ))}
          </div>

          {/* MODAL */}
          <AddServiceModal
            open={showModal}
            service={selectedService}
            onClose={() => {
              setShowModal(false);
              setSelectedService(null);
            }}
          />
        </div>
      </div>
    </div>
  );
}
