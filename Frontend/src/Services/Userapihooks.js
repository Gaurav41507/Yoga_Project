import { useMutation ,useQuery } from "@tanstack/react-query";
import {
  createRazorpayOrder,
  getAdminServices,
  getAvailableSlots,
  getPaymentReceipt,
  getTherapists,
  getTherapistServices,
  trackSiteVisit,
  verifyRazorPayment,

} from "./Userservices";


export const useCreateRazorpayOrder = ({
  onSuccess,
  onError,
} = {}) => {
  return useMutation({
    mutationFn: createRazorpayOrder,

    onSuccess: (data) => {
      console.log("Razorpay order created:", data);

      // custom success handler from component
      if (onSuccess) {
        onSuccess(data);
      }
    },

    onError: (error) => {
      console.error(
        "Failed to create Razorpay order:",
        error?.response?.data || error.message
      );

      // custom error handler from component
      if (onError) {
        onError(error);
      }
    },
  });
};


export const useVerifyRazorpayPayment = ({
  onSuccess,
  onError,
} = {}) => {
  return useMutation({
    mutationFn: verifyRazorPayment,

    onSuccess: (data) => {
      console.log("Payment verified successfully:", data);

      if (onSuccess) {
        onSuccess(data);
      }
    },

    onError: (error) => {
      console.error(
        "Payment verification failed:",
        error?.response?.data || error.message
      );

      if (onError) {
        onError(error);
      }
    },
  });
};



export const useGetAdminServices = ({
  onSuccess,
  onError,
} = {}) => {
  return useQuery({
    queryKey: ["admin-services"],
    queryFn: getAdminServices,

    onSuccess: (data) => {
      console.log("Admin services fetched:", data);
      if (onSuccess) onSuccess(data);
    },

    onError: (error) => {
      console.error(
        "Failed to fetch admin services:",
        error?.response?.data || error.message
      );
      if (onError) onError(error);
    },
  });
};


export const useGetAvailableSlots = (
  { service_id, date },
  { onSuccess, onError } = {}
) => {
  return useQuery({
    queryKey: ["available-slots", service_id, date],

    queryFn: () =>
      getAvailableSlots({
        service_id,
        date,
      }),

    enabled: !!service_id && !!date,

    onSuccess: (data) => {
      console.log("Available slots fetched:", data);
      if (onSuccess) onSuccess(data);
    },

    onError: (error) => {
      console.error(
        "Failed to fetch available slots:",
        error?.response?.data || error.message
      );
      if (onError) onError(error);
    },
  });
};


export const useGetPaymentReceipt = (
  { appointmentId },
  { onSuccess, onError } = {}
) => {
  return useQuery({
    queryKey: ["payment-receipt", appointmentId],

    queryFn: () => getPaymentReceipt(appointmentId),

    enabled: !!appointmentId,

    onSuccess: (data) => {
      console.log("Payment receipt fetched:", data);
      if (onSuccess) onSuccess(data);
    },

    onError: (error) => {
      console.error(
        "Failed to fetch payment receipt:",
        error?.response?.data || error.message
      );
      if (onError) onError(error);
    },
  });
};




export const useTrackSiteVisit = () => {
  return useMutation({
    mutationFn: trackSiteVisit,

    onSuccess: (data) => {
      console.log("Visit tracked:", data);
    },

    onError: (error) => {
      console.error(
        "Failed to track visit:",
        error?.response?.data || error.message
      );
    },
  });
};


export const useGetTherapists = ({
  onSuccess,
  onError,
} = {}) => {
  return useQuery({
    queryKey: ["therapists"],
    queryFn: getTherapists,

    onSuccess: (data) => {
      console.log("Therapists fetched:", data);
      if (onSuccess) onSuccess(data);
    },

    onError: (error) => {
      console.error(
        "Failed to fetch therapists:",
        error?.response?.data || error.message
      );
      if (onError) onError(error);
    },
  });
};

export const useGetTherapistServices = (
  { therapist_id },
  { onSuccess, onError } = {}
) => {
  return useQuery({
    queryKey: ["therapist-services", therapist_id],

    queryFn: () => getTherapistServices(therapist_id),

    enabled: !!therapist_id, 

    onSuccess: (data) => {
      console.log("Therapist services fetched:", data);
      if (onSuccess) onSuccess(data);
    },

    onError: (error) => {
      console.error(
        "Failed to fetch therapist services:",
        error?.response?.data || error.message
      );
      if (onError) onError(error);
    },
  });
};

