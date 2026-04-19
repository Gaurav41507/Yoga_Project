// src/Services/Adminuseapi.jsx
import adminApi from "./AdminapiInstances";

/* ================= AUTH ================= */

export const loginAdmin = async (credentials) => {
  const res = await adminApi.post("/admins/login", credentials);
  return res.data;
};

export const sendForgotOtp = async ({ phone }) => {
  const res = await adminApi.post("/admins/forget-password", { phone });
  return res.data;
};

export const verifyForgotOtp = async ({ phone, otp }) => {
  const res = await adminApi.post("/admins/verify-otp", { phone, otp });
  return res.data;
};

export const resetPassword = async ({ phone, password }) => {
  const res = await adminApi.post("/admins/reset-password", {
    phone,
    password,
  });
  return res.data;
};

/* ================= ADMIN ================= */

export const getAdminProfile = async () => {
  const res = await adminApi.get("/admins/profile");
  return res.data;
};

export const updateAdminProfile = async (payload) => {
  const res = await adminApi.put("/admins/profile/update", payload);
  return res.data;
};

/* ================= SERVICES ================= */

export const createService = async (payload) => {
  const res = await adminApi.post("/admins/services", payload);
  return res.data;
};

export const getServices = async () => {
  const res = await adminApi.get("/admins/services");
  return res.data;
};


export const updateService = async (payload) => {
  const id = payload?.id;

  console.log("UPDATE SERVICE ID:", id);

  if (!id) {
    throw new Error("Service ID missing in frontend");
  }

  return (
    await adminApi.put(
      `/admins/services/${id}`,
      payload
    )
  ).data;
};



export const deleteService = async (id) => {
  if (!id) {
    throw new Error("Service ID is required");
  }

  const res = await adminApi.delete(
    `/admins/services/${id}`
  );

  return res.data;
};


export const getServiceById = async (id) => {
  const res = await adminApi.get(`/admins/service/${id}`);
  return res.data;
};

/* ================= APPOINTMENTS ================= */

/* ✅ CREATE APPOINTMENT (FIXED) */
export const createAppointment = async (payload) => {
  const res = await adminApi.post("/admins/createappointment", payload);
  return res.data;
};

/* GET */
export const getAppointments = async () => {
  const res = await adminApi.get("/admins/getappointment");
  return res.data;
};

/* ✅ SCHEDULE APPOINTMENT (FIXED) */
export const scheduleAppointment = async ({
  id,
  preferred_date,
  preferred_time,
}) => {
  const res = await adminApi.put("/admins/scheduleappointment", {
    id,
    preferred_date,
    preferred_time,
  });
  return res.data;
};

export const getAppointmentsByDate = async (date) => {
  const res = await adminApi.get(
    `/admins/appointments/date?date=${date}`
  );
  return res.data;
};

export const updateAppointment = async ({ id, payload }) => {
  const res = await adminApi.put(
    `/admins/updateappointment/${id}`,
    payload
  );
  return res.data;
};

/* ================= PATIENTS ================= */

export const getPatients = async () => {
  const res = await adminApi.get("/admins/getpatients");
  return res.data;
};

/* ================= PAYMENTS ================= */

export const getPayments = async () => {
  const res = await adminApi.get("/admins/payments");
  return res.data;
};

export const getPaymentByAppointmentId = async (appointmentId) => {
  const res = await adminApi.get(
    `/admins/payments/${appointmentId}`
  );
  return res.data;
};

/* ================= FILE UPLOAD ================= */

export const uploadFile = async (file) => {
  const formData = new FormData();
  formData.append("image", file);

  const res = await adminApi.post("/global/upload/file", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return res.data;
};

/* ================= SLOTS ================= */

export const createSlot = async (payload) => {
  const res = await adminApi.post("/admins/slots/create", payload);
  return res.data;
};

export const getSlots = async () => {
  const res = await adminApi.get("/admins/slots");
  return res.data;
};

export const getSlotsByDate = async (date) => {
  const res = await adminApi.get(`/admins/slots/date/${date}`);
  return res.data;
};

export const updateSlot = async ({ id, payload }) => {
  const res = await adminApi.put(`/admins/slots/${id}`, payload);
  return res.data;
};

export const deleteSlot = async (id) => {
  const res = await adminApi.delete(`/admins/slots/${id}`);
  return res.data;
};

/* ================= THERAPISTS ================= */

export const createTherapist = async (payload) => {
  const res = await adminApi.post(
    "/admins/therapists",
    payload
  );
  return res.data;
};

/* ================= THERAPISTS ================= */

export const getTherapists = async () => {
  const res = await adminApi.get("/admins/therapists");
  return res.data;
};

/* ================= THERAPISTS ================= */

export const updateTherapist = async ({ id, payload }) => {
  const res = await adminApi.put(
    `/admins/therapists/${id}`,
    payload
  );
  return res.data;
};

/* ================= THERAPISTS ================= */

export const deleteTherapist = async (id) => {
  const res = await adminApi.delete(
    `/admins/therapists/${id}`
  );
  return res.data;
};

/* ================= THERAPISTS ================= */

export const getTherapistById = async (id) => {
  const res = await adminApi.get(`/admins/therapists/${id}`);
  return res.data;
};


export const getDashboardVisitors = async () => {
  const res = await api.get("/admins/dashboard/visitors");
  return res.data;
};
