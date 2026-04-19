import userApi from "./Userinstances";


export const  createRazorpayOrder = async(payload)=>{
    const response = await userApi.post(
        "/users/payments/create-order",
         payload
    );

    return response.data;
};

export const verifyRazorPayment = async(payload)=> {
    const response = await userApi.post(
        "/users/payments/verify",
        payload
    );

    return response.data;
};


export const getAdminServices = async () => {
  const response = await userApi.get("/admins/services");
  return response.data; 
};



export const getAvailableSlots = async ({ service_id, date }) => {
  const response = await userApi.get(
    "/users/slots/available",
    {
      params: {
        service_id,
        date,
      },
    }
  );

  return response.data; 
};


export const getPaymentReceipt = async (appointmentId) => {
  const response = await userApi.get(
    `/users/payments/receipt/${appointmentId}`
  );

  return response.data;
};


export const trackSiteVisit = async () => {
  const response = await userApi.post("/users/trackvisit");
  return response.data;
};


// GET all therapists
export const getTherapists = async () => {
  const response = await userApi.get("/users/therapists");
  return response.data;
};

// GET services by therapist ID
export const getTherapistServices = async (therapist_id) => {
  const response = await userApi.get(
    `/users/therapists/${therapist_id}/services`
  );
  return response.data;
};