import React, { useEffect, useState } from "react";
import {
  useCreateService,
  useUpdateService,
  useUploadFile,
} from "../../Services/AdminapiHook";

export default function AddServiceModal({
  open,
  onClose,
  service,
}) {
  const { mutateAsync: createServiceApi } =
    useCreateService();
  const { mutateAsync: updateServiceApi } =
    useUpdateService();
  const { mutateAsync: uploadFileApi } =
    useUploadFile();

  const [serviceId, setServiceId] = useState(null);

  const [form, setForm] = useState({
    service_name: "",
    description: "",
    duration_minutes: "",
    price: "",
    image_url: "",
    is_active: 1,
  });

  const isEdit = Boolean(serviceId);

  /* ✅ ONLY RUN WHEN ID CHANGES */
  useEffect(() => {
    if (!service?.id) return;

    setServiceId(service.id);

    setForm({
      service_name: service.service_name || "",
      description: service.description || "",
      duration_minutes: service.duration_minutes || "",
      price: service.price || "",
      image_url: service.image_url || "",
      is_active: service.is_active ?? 1,
    });
  }, [service?.id]);

  if (!open) return null;

  const handleImage = async (file) => {
    const res = await uploadFileApi(file);
    setForm((p) => ({
      ...p,
      image_url: res?.url || "",
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      id: serviceId,
      service_name: form.service_name,
      description: form.description,
      duration_minutes: Number(form.duration_minutes),
      image_url: form.image_url,
      is_active: Number(form.is_active),
      price: form.price,
    };

    if (isEdit) {
      await updateServiceApi(payload);
    } else {
      await createServiceApi(payload);
    }

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex justify-center items-center">
      <div className="bg-white w-full max-w-xl p-6 rounded-xl space-y-4 max-h-[90vh] overflow-y-auto">

        <h2 className="text-lg font-semibold">
          {isEdit ? "Edit Service" : "Add Service"}
        </h2>

        <input
          placeholder="Service name"
          className="border px-4 py-2 w-full rounded"
          value={form.service_name}
          onChange={(e) =>
            setForm({
              ...form,
              service_name: e.target.value,
            })
          }
        />

        <textarea
          placeholder="Description"
          className="border px-4 py-2 w-full rounded"
          value={form.description}
          onChange={(e) =>
            setForm({
              ...form,
              description: e.target.value,
            })
          }
        />

        <input
          type="number"
          placeholder="Duration (mins)"
          className="border px-4 py-2 w-full rounded"
          value={form.duration_minutes}
          onChange={(e) =>
            setForm({
              ...form,
              duration_minutes: e.target.value,
            })
          }
        />

        <input
          placeholder="Price"
          className="border px-4 py-2 w-full rounded"
          value={form.price}
          onChange={(e) =>
            setForm({ ...form, price: e.target.value })
          }
        />

        <input
          type="file"
          onChange={(e) =>
            handleImage(e.target.files[0])
          }
        />

        {form.image_url && (
          <img
            src={form.image_url}
            className="h-20 rounded"
          />
        )}

        <select
          value={form.is_active}
          className="border px-4 py-2 w-full rounded"
          onChange={(e) =>
            setForm({
              ...form,
              is_active: e.target.value,
            })
          }
        >
          <option value={1}>Active</option>
          <option value={0}>Inactive</option>
        </select>

        <div className="flex justify-end gap-3 pt-4">
          <button
            onClick={onClose}
            className="border px-4 py-2 rounded"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="bg-emerald-600 text-white px-5 py-2 rounded"
          >
            {isEdit ? "Update" : "Create"}
          </button>
        </div>
      </div>
    </div>
  );
}
