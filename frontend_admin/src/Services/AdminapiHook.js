// src/Services/AdminapiHooks.jsx
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  loginAdmin,
  sendForgotOtp,
  verifyForgotOtp,
  resetPassword,
  getAdminProfile,
  updateAdminProfile,
  createService,
  getServices,
  getServiceById,
  updateService,
  deleteService,
  createAppointment,
  getAppointments,
  scheduleAppointment,
  getAppointmentsByDate,
  updateAppointment,
  getPatients,
  getPayments,
  getPaymentByAppointmentId,
  uploadFile,
  createSlot,
  getSlots,
  getSlotsByDate,
  updateSlot,
  deleteSlot,
  createTherapist,
  getTherapists,
  updateTherapist,
  deleteTherapist,
  getTherapistById,
  getDashboardVisitors,
} from "./Adminuseapi";
import toast from "react-hot-toast";

/* ================= AUTH ================= */

export const useLoginAdmin = () =>
  useMutation({
    mutationFn: loginAdmin,
    onSuccess: (data) => {
      if (data?.token) localStorage.setItem("Admintoken", data.token);
      if (data?.user?.user_id)
        localStorage.setItem("AdminId", data.user.user_id);
      toast.success("Login successful ✅");
    },
    onError: (error) =>
      toast.error(error?.response?.data?.message || "Login failed"),
  });

export const useSendForgotOtp = () =>
  useMutation({
    mutationFn: sendForgotOtp,
    onSuccess: () => toast.success("OTP sent successfully 📲"),
    onError: (error) =>
      toast.error(error?.response?.data?.message || "Failed to send OTP"),
  });

export const useVerifyForgotOtp = () =>
  useMutation({
    mutationFn: verifyForgotOtp,
    onSuccess: () => toast.success("OTP verified ✅"),
    onError: (error) =>
      toast.error(error?.response?.data?.message || "Invalid OTP"),
  });

export const useResetPassword = () =>
  useMutation({
    mutationFn: resetPassword,
    onSuccess: () => toast.success("Password updated successfully 🔐"),
    onError: (error) =>
      toast.error(
        error?.response?.data?.message || "Password reset failed"
      ),
  });

/* ================= ADMIN ================= */

export const useGetAdminProfile = () =>
  useQuery({
    queryKey: ["admin-profile"],
    queryFn: getAdminProfile,
    select: (data) => data?.admin,
  });

export const useUpdateAdminProfile = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: updateAdminProfile,
    onSuccess: (data) => {
      toast.success(data?.message || "Profile updated successfully");
      qc.invalidateQueries({ queryKey: ["admin-profile"] });
    },
    onError: (error) =>
      toast.error(
        error?.response?.data?.message || "Failed to update profile"
      ),
  });
};

/* ================= SERVICES ================= */

export const useCreateService = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: createService,
    onSuccess: () => {
      toast.success("Service created successfully ✅");
      qc.invalidateQueries({ queryKey: ["services"] });
    },
  });
};


export const useGetServices = () =>
  useQuery({
    queryKey: ["services"],
    queryFn: getServices,
    select: (data) => data?.services || [],
  });


/* ================= SERVICES ================= */

export const useUpdateService = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: updateService,
    onSuccess: () => {
      toast.success("Service updated successfully ✅");
      qc.invalidateQueries({ queryKey: ["services"] });
    },
    onError: (error) =>
      toast.error(
        error?.response?.data?.message ||
          "Failed to update service"
      ),
  });
};


export const useDeleteService = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: deleteService,
    onSuccess: () => {
      toast.success("Service deleted successfully 🗑️");
      qc.invalidateQueries({ queryKey: ["services"] });
    },
    onError: () => toast.error("Failed to delete service"),
  });
};

export const useGetServiceById = (id, enabled) =>
  useQuery({
    queryKey: ["service", id],
    queryFn: () => getServiceById(id),
    enabled,
    select: (data) => (data?.service ? [data.service] : []),
  });

/* ================= APPOINTMENTS ================= */

/* ✅ FIXED */
export const useCreateAppointment = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createAppointment,
    onSuccess: () => {
      toast.success("Appointment created successfully ✅");
      qc.invalidateQueries({ queryKey: ["appointments"] });
    },
    onError: (error) =>
      toast.error(
        error?.response?.data?.message ||
          "Failed to create appointment"
      ),
  });
};

export const useGetAppointments = () =>
  useQuery({
    queryKey: ["appointments"],
    queryFn: getAppointments,
    select: (data) => data?.appointments || [],
  });

/* ✅ FIXED – keeps payload flexible */
export const useScheduleAppointment = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: scheduleAppointment,
    onSuccess: () => {
      toast.success("Appointment scheduled successfully 📅");
      qc.invalidateQueries({ queryKey: ["appointments"] });
    },
    onError: () => toast.error("Failed to schedule appointment"),
  });
};

export const useGetAppointmentsByDate = (date, enabled) =>
  useQuery({
    queryKey: ["appointments-by-date", date],
    queryFn: () => getAppointmentsByDate(date),
    enabled,
    select: (data) => data?.appointments || [],
  });

export const useUpdateAppointment = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: updateAppointment,
    onSuccess: () => {
      toast.success("Appointment updated successfully ✅");
      qc.invalidateQueries({ queryKey: ["appointments"] });
    },
    onError: () => toast.error("Failed to update appointment"),
  });
};

/* ================= PATIENTS ================= */

export const useGetPatients = () =>
  useQuery({
    queryKey: ["patients"],
    queryFn: getPatients,
    select: (data) => data?.patients || [],
  });

/* ================= PAYMENTS ================= */

export const useGetPayments = () =>
  useQuery({
    queryKey: ["payments"],
    queryFn: getPayments,
    select: (data) => data?.payments || [],
  });

export const useGetPaymentByAppointmentId = (
  appointmentId,
  enabled
) =>
  useQuery({
    queryKey: ["payment", appointmentId],
    queryFn: () => getPaymentByAppointmentId(appointmentId),
    enabled,
    select: (data) => (data?.payment ? [data.payment] : []),
  });

/* ================= FILE ================= */

export const useUploadFile = () =>
  useMutation({
    mutationFn: uploadFile,
    onError: () => toast.error("Image upload failed"),
  });

/* ================= SLOTS ================= */

export const useCreateSlot = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createSlot,
    onSuccess: () => {
      toast.success("Slot created successfully 🕒");
      qc.invalidateQueries({ queryKey: ["slots"] });
    },
    onError: (error) =>
      toast.error(
        error?.response?.data?.message || "Failed to create slot"
      ),
  });
};

export const useGetSlots = () =>
  useQuery({
    queryKey: ["slots"],
    queryFn: getSlots,
    select: (data) => data?.slots || [],
  });

export const useGetSlotsByDate = (date, enabled) =>
  useQuery({
    queryKey: ["slots-by-date", date],
    queryFn: () => getSlotsByDate(date),
    enabled,
    select: (data) => data?.slots || [],
  });

export const useUpdateSlot = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: updateSlot,
    onSuccess: () => {
      toast.success("Slot updated successfully");
      qc.invalidateQueries({ queryKey: ["slots"] });
    },
    onError: () => toast.error("Failed to update slot"),
  });
};

export const useDeleteSlot = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: deleteSlot,
    onSuccess: () => {
      toast.success("Slot deleted successfully");
      qc.invalidateQueries({ queryKey: ["slots"] });
    },
    onError: () => toast.error("Failed to delete slot"),
  });
};


/* ================= THERAPISTS ================= */

export const useCreateTherapist = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: createTherapist,
    onSuccess: (data) => {
      toast.success("Therapist created successfully ✅");
      qc.invalidateQueries({ queryKey: ["therapists"] });
    },
    onError: (error) =>
      toast.error(
        error?.response?.data?.message || "Failed to create therapist"
      ),
  });
};

export const useGetTherapists = () =>
  useQuery({
    queryKey: ["therapists"],
    queryFn: getTherapists,
    select: (data) => data?.therapists || [],
  });


export const useUpdateTherapist = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: updateTherapist,
    onSuccess: (data) => {
      toast.success(data?.message || "Therapist updated successfully");
      qc.invalidateQueries({ queryKey: ["therapists"] });
    },
    onError: (error) =>
      toast.error(
        error?.response?.data?.message || "Failed to update therapist"
      ),
  });
};

export const useDeleteTherapist = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: deleteTherapist,
    onSuccess: (data) => {
      toast.success(
        data?.message || "Therapist deactivated successfully"
      );
      qc.invalidateQueries({ queryKey: ["therapists"] });
    },
    onError: (error) =>
      toast.error(
        error?.response?.data?.message ||
          "Failed to deactivate therapist"
      ),
  });
};

export const useGetTherapistById = (id, enabled) =>
  useQuery({
    queryKey: ["therapist", id],
    queryFn: () => getTherapistById(id),
    enabled,
  });

export const useGetDashboardVisitors = () =>
  useQuery({
    queryKey: ["dashboard-visitors"],
    queryFn: getDashboardVisitors,
  });