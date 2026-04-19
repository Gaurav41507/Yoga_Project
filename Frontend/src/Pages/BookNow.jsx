import React from "react";
import { FiCalendar, FiClock, FiStar, FiLock, FiHeart } from "react-icons/fi";
import { LuShieldCheck , LuHeartHandshake } from "react-icons/lu";
import heroImg from "../assets/Bookings.png";
import { IoLocationOutline } from "react-icons/io5";
import { LuVideo } from "react-icons/lu";
import {
  useGetAdminServices,
  useVerifyRazorpayPayment,
  useCreateRazorpayOrder,
  useGetAvailableSlots,
  useGetTherapists,
  useGetTherapistServices,
} from "../Services/Userapihooks";
import { GoTag } from "react-icons/go";
import { RiArrowDropDownLine } from "react-icons/ri";
import { LuCalendarHeart } from "react-icons/lu";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";


import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";

export default function BookHealingSession() {
  const todayDate = React.useMemo(() => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  }, []);
  const location = useLocation();

  React.useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) {
        el.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }
    }
  }, [location]);

  const [openService, setOpenService] = React.useState(false);
  const [selectedService, setSelectedService] = React.useState(null);
  const { data: servicesData, isLoading, isError } = useGetAdminServices();
  const [selectedSlot, setSelectedSlot] = React.useState(null);
  const [openSlot, setOpenSlot] = React.useState(false);
  const [currentMonth, setCurrentMonth] = React.useState(new Date());
  const [selectedTherapist, setSelectedTherapist] = React.useState(null);
  const [formError, setFormError] = React.useState("");

  const [fieldErrors, setFieldErrors] = React.useState({
  email: "",
  phone: "",
});

  

  const {
  data: therapistsData,
  isLoading: therapistsLoading,
} = useGetTherapists();

const therapists = therapistsData?.therapists || [];


const {
  data: therapistServicesData,
  isLoading: therapistServicesLoading,
} = useGetTherapistServices(
  { therapist_id: selectedTherapist?.id },
  { enabled: !!selectedTherapist }
);

const therapistServices = therapistServicesData?.services || [];


  const navigate = useNavigate();
  const services = therapistServices;
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    phone: "",
    preferred_date: "",
    preferred_time: "",
    consultation_mode: "", 
  });

  const {
    data: slotsData,
    isLoading: slotsLoading,
    isError: slotsError,
  } = useGetAvailableSlots(
    {
      service_id: selectedService?.id,
      date: formData.preferred_date,
    },
    {
      onSuccess: (data) => {
        console.log("Slots for today:", data.slots);
      },
    }
  );

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth(); // 0-based

  const monthLabel = currentMonth.toLocaleString("default", {
    month: "short",
    year: "numeric",
  });

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay(); // 0 = Sun

  const adjustedFirstDay = firstDay === 0 ? 6 : firstDay - 1; // make Monday start

  const formatTime = (time) => {
    const [h, m] = time.split(":");
    const date = new Date();
    date.setHours(h, m);
    return date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatDateLabel = (dateStr) => {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
    });
  };

  console.log("Time :", slotsData);

  React.useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const createOrderMutation = useCreateRazorpayOrder({
    onSuccess: (data) => {
      openRazorpayCheckout(data);
    },
  });

  const verifyPaymentMutation = useVerifyRazorpayPayment({
    onSuccess: (data) => {
      alert("Payment successful & appointment booked!");
      console.log("Verification response:", data);
      navigate("/confirm", {
        state: {
          appointmentId: data.appointment_id,
        },
      });
    },
  });

  const openRazorpayCheckout = (orderData) => {
    if (!window.Razorpay) {
      alert("Razorpay SDK not loaded");
      return;
    }
    const options = {
      key: orderData.key,
      amount: orderData.amount,
      currency: orderData.currency,
      order_id: orderData.order_id,
      name: "Saamskriti Wellness",
      description: selectedService.service_name,

      handler: function (response) {
        //  THIS IS WHERE WE VERIFY PAYMENT
        verifyPaymentMutation.mutate({
          razorpay_order_id: orderData.order_id,
          razorpay_payment_id: response.razorpay_payment_id,
          razorpay_signature:
            response.razorpay_signature || "generated_signature",

          appointment: {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            service_id: selectedService.id,
            therapist_id: selectedTherapist.id,
            preferred_date: formData.preferred_date,
            preferred_time: formData.preferred_time,
            slot_id: selectedSlot?.id,
            consultation_mode: formData.consultation_mode,
          },
        });
      },

      prefill: {
        name: formData.name,
        email: formData.email,
        contact: formData.phone,
      },

      theme: {
        color: "#2F9E73",
      },
    };

    const razorpay = new window.Razorpay(options);
    razorpay.open();
  };

  const isBookingDisabled =
  !formData.name.trim() ||
  !formData.email.trim() ||
  !formData.phone.trim() ||
  !selectedTherapist ||
  !selectedService ||
  !formData.preferred_date ||
  !formData.preferred_time ||
  !selectedSlot ||
  !formData.consultation_mode;

  const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

const isValidPhone = (phone) => {
  return /^[0-9]{10}$/.test(phone);
};



  const validateForm = () => {
  let errors = { email: "", phone: "" };

  if (!formData.name.trim()) {
    return "Please enter your full name";
  }

  if (!formData.phone.trim()) {
    errors.phone = "Mobile number is required";
  } else if (!isValidPhone(formData.phone.trim())) {
    errors.phone = "Mobile number must be 10 digits";
  }

  if (!formData.email.trim()) {
    errors.email = "Email address is required";
  } else if (!isValidEmail(formData.email.trim())) {
    errors.email = "Please enter a valid email address";
  }

  setFieldErrors(errors);

  if (errors.email || errors.phone) {
    return "Please check the input details you entered above and fix the highlighted fields";
  }

  if (!selectedTherapist) {
    return "Please select a therapist";
  }
  if (!selectedService) {
    return "Please select a service";
  }
  if (!formData.consultation_mode) {
    return "Please select mode of consultation";
  }
  if (!formData.preferred_date) {
    return "Please select a preferred date";
  }
  if (!selectedSlot || !formData.preferred_time) {
    return "Please select a time slot";
  }

  return "";
};



  return (
    <section className="w-full font-[Inter] text-[0.8125rem] leading-[1.4] py-[7rem] sm:py-[5rem] md:py-[6rem] lg:py-[7rem]">
      {/*  FORM SECTION  */}
      <div
  className="
    w-full
    max-w-[90rem]
    mx-auto
    px-[1rem]
    sm:px-[5%]
    md:px-[6%]
    lg:px-[8%]
    pb-[3rem]
    md:pb-[4rem]
  "
>
        {/* HEADING SECTION */}
        <div className="flex flex-col items-center text-center mb-[2.5rem]">
          {/* Icon */}
          <div className="w-[3rem] h-[3rem] rounded-full bg-[#EDEDED] flex items-center justify-center mb-[0.75rem]">
            <LuCalendarHeart className="text-[1.4rem] text-gray-700" />
          </div>

          {/* Title */}
          <h1
            className="
      font-[Poly]
      text-[2.4rem]
      md:text-[2.6rem]
      leading-[1.2]
      tracking-[-0.05rem]
      text-black
      mb-[0.6rem]
    "
          >
            Book a Healing Session
          </h1>

          {/* Subtitle */}
          <p className="text-[0.95rem] text-gray-500 max-w-[32rem] leading-[1.5]">
            Take the next step in your journey. Choose the support that feels
            right for you today.
          </p>
        </div>

        <div className="max-w-[52rem] mx-auto">
          {/* LEFT */}
         <div
  className="
    border border-black
    rounded-[1.25rem]
    px-[1.25rem]
    py-[1.5rem]
    sm:px-[2rem]
    sm:py-[2.2rem]
    md:px-[3.5rem]
    md:py-[3.5rem]
    lg:px-[5rem]
    lg:py-[5rem]
    space-y-[2rem]
  "
>
            {/* 1. DETAILS */}

<div className="flex items-center gap-[0.5rem] mb-[0.4rem]">
  <span className="w-[1.8rem] h-[1.8rem] rounded-full bg-[#F2F2F2] text-black flex items-center justify-center text-[0.85rem]">
    1
  </span>
  <h3 className="font-[Poly] text-[1rem] tracking-wide">
    Your Details
  </h3>
</div>

<p className="text-gray-500 mb-[0.9rem]">
  After picking a service, share how we can reach you.
</p>

{/* Full Name - Full Row */}
<div className="mb-[0.75rem]">
  <label className="block text-[0.8rem] mb-[0.25rem]">Full Name</label>
  <input
    className="
      w-full
      border border-black
      rounded-[0.4rem]
      px-[0.75rem]
      py-[0.65rem]
      font-['Shantell_Sans']
      placeholder:text-gray-400
    "
    placeholder="e.g. Anjali Sharma"
    value={formData.name}
    onChange={(e) =>
      setFormData({ ...formData, name: e.target.value })
    }
  />
</div>

{/* Mobile + Email - Two Columns */}
<div className="grid grid-cols-1 sm:grid-cols-2 gap-[0.75rem] mb-[0.75rem]">
  <div>
    <label className="block text-[0.8rem] mb-[0.25rem]">
      Mobile Number
    </label>
    <input
  className={`
    w-full
    border
    rounded-[0.4rem]
    px-[0.75rem]
    py-[0.65rem]
    font-['Shantell_Sans']
    placeholder:text-gray-400
    ${fieldErrors.phone ? "border-red-500" : "border-black"}
  `}
  placeholder="10-digit mobile number"
  value={formData.phone}
  onChange={(e) => {
    const value = e.target.value.replace(/\D/g, "");
    setFormData({ ...formData, phone: value });
    setFieldErrors({ ...fieldErrors, phone: "" });
  }}
/>

{fieldErrors.phone && (
  <p className="text-red-600 text-[0.7rem] mt-[0.2rem]">
    {fieldErrors.phone}
  </p>
)}

  </div>

  <div>
    <label className="block text-[0.8rem] mb-[0.25rem]">
      Email Address
    </label>
    <input
  className={`
    w-full
    border
    rounded-[0.4rem]
    px-[0.75rem]
    py-[0.65rem]
    font-['Shantell_Sans']
    placeholder:text-gray-400
    ${fieldErrors.email ? "border-red-500" : "border-black"}
  `}
  placeholder="name@example.com"
  value={formData.email}
  onChange={(e) => {
    setFormData({ ...formData, email: e.target.value });
    setFieldErrors({ ...fieldErrors, email: "" });
  }}
/>

{fieldErrors.email && (
  <p className="text-red-600 text-[0.7rem] mt-[0.2rem]">
    {fieldErrors.email}
  </p>
)}

  </div>
</div>

{/* Select Therapist - Full Row (Hardcoded, Not in Payload) */}
<div className="relative mb-[0.5rem]">
  <label className="block text-[0.8rem] mb-[0.25rem]">
    Select Therapist
  </label>

  
  <span className="absolute top-0 right-0 text-[0.7rem] text-gray-500">
    Required
  </span>

  <div className="relative">
    <select
  className="
    w-full
    border border-black
    rounded-[0.4rem]
    px-[0.75rem]
    py-[0.65rem]
    pr-[2.2rem]
    font-['Shantell_Sans']
    bg-white
    text-gray-600
    focus:outline-none
    appearance-none
  "
  value={selectedTherapist?.id || ""}
  onChange={(e) => {
    const therapist = therapists.find(
      (t) => t.id === Number(e.target.value)
    );
    setSelectedTherapist(therapist);
    setSelectedService(null); // reset service
  }}
>
  <option value="" disabled>
    Select a Therapist
  </option>

  {therapists.map((t) => (
    <option key={t.id} value={t.id}>
      {t.full_name}
    </option>
  ))}
</select>


    
    <span className="pointer-events-none absolute right-[0.6rem] top-1/2 -translate-y-1/2 text-[1.3rem] text-gray-600">
      <RiArrowDropDownLine />
    </span>
  </div>
</div>

            <hr className="border-gray-800 my-[2rem]" />

            <div>
              <div className="flex items-center gap-[0.75rem] mb-[0.5rem]">
                <span className="w-[1.8rem] h-[1.8rem] rounded-full bg-[#F2F2F2] flex items-center justify-center text-[0.85rem]">
                  2
                </span>
                <h3 className="font-[Poly] text-[1rem] tracking-wide">
                  Select Service and Mode of Service
                </h3>
              </div>

              <div className="relative mb-[0.6rem]">
  <label className="block text-[0.8rem] mb-[0.3rem]">
    Choose a service
  </label>

  {/* Required Tag */}
  <span className="absolute top-0 right-0 text-[0.7rem] text-gray-500">
    Required
  </span>

  {/* Service dropdown (logic unchanged) */}
  <div className="relative">
    <button
      type="button"
      onClick={() => setOpenService(!openService)}
      className="
        w-full
        border border-black
        rounded-[0.4rem]
        px-[0.9rem]
        py-[0.7rem] sm:py-[0.8rem]
        flex justify-between items-center
        font-['Shantell_Sans']
        appearance-none
        text-left
      "
    >
      <span className="text-gray-500">
        {selectedService
          ? selectedService.service_name
          : "Select a service option"}
      </span>
    </button>

    {/* Dropdown Icon */}
    <span className="pointer-events-none absolute right-[0.6rem] top-1/2 -translate-y-1/2 text-[1.3rem] text-gray-600">
      <RiArrowDropDownLine />
    </span>
  </div>
</div>


              {openService && (
                <div
                  className="
      mt-[0.4rem]
      border border-black
      rounded-[0.5rem]
      overflow-hidden
      bg-white
      z-20
    "
                >
                  {therapistServicesLoading && (
  <p className="px-[1rem] py-[0.75rem] text-gray-500 text-[0.8rem]">
    Loading services...
  </p>
)}

                  {!therapistServicesLoading && services.length === 0 && (
  <p className="px-[1rem] py-[0.75rem] text-blue-500 text-[0.8rem]">
     Please Select a Therapist First
  </p>
)}

                  {!therapistServicesLoading &&
  services.map((service) => (
    <button
      key={service.id}
      onClick={() => {
        setSelectedService(service);
        setOpenService(false);
      }}
                        className="
            w-full
            text-left
            px-[1rem]
            py-[0.75rem]
            border-b last:border-b-0
            hover:bg-gray-100
          "
                      >
                        <p className="font-medium text-black">
                          {service.service_name}
                        </p>
                        <p className="text-[0.7rem] text-gray-500">
                          {service.duration_minutes} mins • ₹{service.price}
                        </p>
                      </button>
                    ))}
                </div>
              )}

              {/* Mode buttons */}
              <div className="mt-[1.2rem]">
                <p className="text-[0.8rem] mb-[0.4rem]">
                  Mode of Consultation
                </p>
                <div className="grid grid-cols-2 gap-[1rem]">
  <button
    type="button"
    onClick={() =>
      setFormData({ ...formData, consultation_mode: "ONLINE" })
    }
    className={`
      border rounded-[0.4rem] py-[0.7rem] px-[1.2rem]
      flex items-center justify-center gap-[0.4rem]
      ${
        formData.consultation_mode === "ONLINE"
          ? "bg-[#d8d8d8] text-black border-black"
          : "border-black hover:bg-gray-100"
      }
    `}
  >
    <LuVideo className="text-[1rem]" />
    <span>Online</span>
  </button>

  <button
    type="button"
    onClick={() =>
      setFormData({ ...formData, consultation_mode: "IN_PERSON" })
    }
    className={`
      border rounded-[0.4rem] py-[0.7rem] px-[1.2rem]
      flex items-center justify-center gap-[0.4rem]
      ${
        formData.consultation_mode === "IN_PERSON"
          ? "bg-[#d8d8d8] text-black border-black"
          : "border-black hover:bg-gray-100"
      }
    `}
  >
    <IoLocationOutline className="text-[1rem]" />
    <span>In-Person</span>
  </button>
</div>

              </div>
            </div>

            {/* 3. SCHEDULE */}
            <hr className="border-gray-800 my-[2rem]" />

            {/* STEP 3 */}
            <div>
              <div className="flex items-center gap-[0.75rem] mb-[1rem]">
                <span className="w-[1.8rem] h-[1.8rem] rounded-full bg-[#F2F2F2] flex items-center justify-center text-[0.85rem]">
                  3
                </span>
                <h3 className="font-[Poly] text-[1rem]">
                  Preferred Date & Time
                </h3>
              </div>

              <div className="grid
    grid-cols-1
    lg:grid-cols-2
    gap-[1.5rem]
    lg:gap-[2rem]">
                {/* LEFT – Custom Calendar UI */}
                <div className="border border-black rounded-[0.6rem] p-[1rem]">
                  {/* Month Header */}
                  <div className="flex items-center justify-between mb-[1rem]">
                    <p className="font-medium text-[0.9rem]">{monthLabel}</p>

                    <div className="flex gap-[0.5rem] text-[1.1rem]">
                      <button
                        onClick={() =>
                          setCurrentMonth(new Date(year, month - 1, 1))
                        }
                      >
                        <FiChevronLeft />
                      </button>

                      <button
                        onClick={() =>
                          setCurrentMonth(new Date(year, month + 1, 1))
                        }
                      >
                        <FiChevronRight />
                      </button>
                    </div>
                  </div>

                  {/* Week Days */}
                  <div className="grid grid-cols-7 text-center text-[0.75rem] text-gray-600 mb-[0.5rem]">
                    {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
                      <span key={d}>{d}</span>
                    ))}
                  </div>

                  {/* Dates */}
                  <div className="grid grid-cols-7 gap-[0.4rem] text-center text-[0.75rem]">
                    {/* Empty cells */}
                    {Array.from({ length: adjustedFirstDay }).map((_, i) => (
                      <span key={`empty-${i}`} />
                    ))}

                    {/* Days */}
                    {Array.from({ length: daysInMonth }).map((_, i) => {
                      const day = i + 1;
                      const dateValue = `${year}-${String(month + 1).padStart(
                        2,
                        "0"
                      )}-${String(day).padStart(2, "0")}`;

                      const isSelected = formData.preferred_date === dateValue;
                      const isPastDate = dateValue < todayDate;


                      return (
                        <button
  key={day}
  disabled={isPastDate}
  onClick={() => {
    if (isPastDate) return;
    setFormData({
      ...formData,
      preferred_date: dateValue,
    });
  }}
  className={`
    w-[2rem] h-[2rem] rounded-[0.3rem]
    transition
    ${
      isPastDate
        ? "text-gray-400 opacity-30 grayscale cursor-not-allowed"
        : isSelected
        ? "bg-[#dfdfdf] font-medium"
        : "hover:bg-gray-100"
    }
  `}
>
  {day}
</button>

                      );
                    })}
                  </div>
                </div>

                {/* RIGHT – Slots */}
                <div>
                  <div className=" rounded-[0.6rem] bg-white">
                    {/* HEADER */}
                    <p className="px-[1rem] py-[0.75rem] text-[0.8rem] font-medium ">
                      Available Slots :{" "}
                      {formatDateLabel(formData.preferred_date)}
                    </p>

                    {/* SCROLL AREA */}
                    <div className="max-h-[14rem] overflow-y-auto p-[1rem]">
                      <div className=" grid
    grid-cols-2
    sm:grid-cols-3
    gap-[0.6rem]
    sm:gap-[0.75rem]">
                        {slotsData?.slots?.map((slot) => {
                          const isActive = selectedSlot?.id === slot.id;

                          return (
                            <button
                              key={slot.id}
                              onClick={() => {
                                setSelectedSlot(slot);
                                setFormData({
                                  ...formData,
                                  preferred_time: `${slot.start_time} – ${slot.end_time}`,
                                });
                              }}
                              className={`
              border
              rounded-[0.45rem]
              py-[0.7rem]
              text-[0.75rem]
              text-center
              leading-[1.3]
              transition
              ${
                isActive
                  ? "bg-[#dddcdc] text-black border-black"
                  : "border-black hover:bg-[#c1c1c1] hover:text-black"
              }
            `}
                            >
                              {formatTime(slot.start_time)} –{" "}
                              {formatTime(slot.end_time)}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <hr className="border-gray-800 my-[2rem]" />
            </div>

            <div className="bg-[#FFF6D9] border border-[#F4D27A] rounded-[0.5rem] px-[1rem] py-[0.75rem] text-[0.85rem] text-[#614A00] flex items-center gap-[0.4rem] whitespace-normal sm:whitespace-nowrap font-[Poly]">
              <GoTag className="shrink-0" />
              <span>
                Gubbi Goodu members receive a 50% discount on consultation fees.
              </span>
            </div>

            {formError && (
  <div className="text-center text-red-600 text-[0.8rem] font-medium mb-[0.75rem]">
    {formError}
  </div>
)}

            <button
  disabled={isBookingDisabled}
  onClick={() => {
  const error = validateForm();

  if (error) {
    setFormError(error);
    return;
  }

  setFormError(""); // clear error
  createOrderMutation.mutate({
    service_id: selectedService.id,
    therapist_id: selectedTherapist.id,
  });
}}

  className="
    mx-auto
    block
    w-full
    max-w-[22rem]
    
    bg-[#9C6838]
    text-white
    py-[0.7rem]
    px-[1.5rem]
    rounded-full
    font-[Poly]
    text-[0.9rem]

    shadow-[0_10px_25px_rgba(0,0,0,0.65)]
    transition-all
    duration-300
    ease-out

    hover:scale-[1.04]
    hover:shadow-[0_16px_35px_rgba(0,0,0,0.35)]

    active:scale-[0.98]
    disabled:opacity-50
    disabled:cursor-not-allowed
    disabled:hover:scale-[1]
  "
>
  Confirm & Proceed to Payment
</button>


            {/* Divider */}
<div className="my-[1.5rem]">
  <hr className="border-gray-700" />
</div>

{/* Trust Indicators */}
<div className="flex
    flex-col
    sm:flex-row
    items-center
    justify-center
    gap-[1rem]
    sm:gap-[2.5rem]
    text-center
    sm:text-left
     text-[0.8rem] text-gray-800 font-[Poly]">
  <div className="flex items-center gap-[0.4rem]">
    <FiLock className="text-[1rem]" />
    <span>Confidential & Private</span>
  </div>

  <div className="flex items-center gap-[0.4rem]">
    <LuShieldCheck className="text-[1rem]" />
    <span>Verified Professionals</span>
  </div>

  <div className="flex items-center gap-[0.4rem]">
    <LuHeartHandshake className="text-[1rem]" />
    <span>Supportive Environment</span>
  </div>
</div>
          </div>

          {/* RIGHT */}
          {/* <hr className="border-gray-800 my-[2rem]" /> */}
        </div>
      </div>
    </section>
  );
}
