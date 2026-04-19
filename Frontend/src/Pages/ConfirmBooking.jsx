import React, { useEffect } from "react";
import therapyImg from "../assets/Bookings.png";
import { Check } from "lucide-react";
import { LuPhone } from "react-icons/lu";
import { RiVerifiedBadgeLine } from "react-icons/ri";
import { useNavigate, useLocation } from "react-router-dom";
import { useRef } from "react";
import html2pdf from "html2pdf.js";
import { useGetPaymentReceipt } from "../Services/Userapihooks";
import { LuShieldCheck, LuLock, LuStar, LuMessageCircle } from "react-icons/lu";
import { BsExclamationCircle } from "react-icons/bs";
import { GoDownload } from "react-icons/go";

export default function SessionConfirmation() {
  const navigate = useNavigate();
  const location = useLocation();
  const receiptRef = useRef();

  const appointmentId = location.state?.appointmentId;
  const {
    data: receiptData,
    isLoading,
    isError,
  } = useGetPaymentReceipt(
    { appointmentId },
    {
      onSuccess: (data) => {
        console.log("Receipt:", data);
      },
    },
  );

  const receipt = receiptData?.receipt;

  useEffect(() => {
    if (!appointmentId) {
      navigate("/book");
    }
  }, [appointmentId, navigate]);

  const downloadReceipt = () => {
    const element = receiptRef.current;

    html2pdf()
      .set({
        margin: [10, 10, 10, 10],
        filename: "Booking-Receipt.pdf",
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          backgroundColor: "#ffffff",
          foreignObjectRendering: false,
        },
        jsPDF: {
          unit: "mm",
          format: "a4",
          orientation: "portrait",
        },
        pagebreak: {
          mode: ["avoid-all", "css", "legacy"],
        },
      })
      .from(element)
      .save();
  };

  if (isLoading) {
    return <p className="text-center py-20">Loading receipt...</p>;
  }

  if (isError) {
    return (
      <p className="text-center py-20 text-red-500">Failed to load receipt</p>
    );
  }

  const formatDateDDMMYYYY = (isoDate) => {
    if (!isoDate) return "-";

    const date = new Date(isoDate);

    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();

    return `${day}-${month}-${year}`;
  };

  const formatTimeHHMM = (time) => {
    if (!time) return "-";

    const [hours, minutes] = time.split(":").map(Number);

    const period = hours >= 12 ? "PM" : "AM";
    const formattedHours = hours % 12 || 12;

    return `${formattedHours}:${String(minutes).padStart(2, "0")} ${period}`;
  };

  return (
    <>
      <section className="w-full font-inter bg-[#FAFAFA] px-[5%] py-[8rem]">
        <div className="max-w-[60rem] mx-auto flex flex-col items-center gap-[2.5rem]">
          {/*  CONFIRM HEADER */}
          <div className="flex flex-col items-center text-center gap-[0.75rem]">
            <div className="relative w-[3.5rem] h-[3.5rem] flex items-center justify-center ">
              <style>
                {`
      @keyframes ripple {
        0% {
          transform: scale(1);
          opacity: 0.5;
        }
        100% {
          transform: scale(2.4);
          opacity: 0;
        }
      }

      .ripple-ring {
        position: absolute;
        inset: 0;
        border-radius: 9999px;
        background-color: rgba(61, 161, 114, 0.35);
        animation: ripple 2s ease-out infinite;
      }

      .ripple-ring.delay {
        animation-delay: 0.8s;
      }
    `}
              </style>
              <span className="ripple-ring"></span>
              <span className="ripple-ring delay"></span>

              <span className="relative z-10 w-[3rem] h-[3rem] rounded-full bg-[#3DA172] flex items-center justify-center shadow-md">
                <Check className="text-white w-[1.4rem] h-[1.4rem]" />
              </span>
            </div>

            <h1 className="text-[1.6rem] font-semibold text-[#1F2937]">
              Your Session Is Confirmed
            </h1>

            <p className="text-[0.9rem] text-gray-500 max-w-[28rem]">
              We look forward to supporting you on your healing journey.
            </p>

            <div className="flex flex-wrap justify-center gap-[0.5rem] mt-[0.25rem]">
              {[
                { label: "Safe", icon: <LuShieldCheck /> },
                { label: "Private", icon: <LuLock /> },
                { label: "Expert Care", icon: <LuStar /> },
              ].map((item) => (
                <span
                  key={item.label}
                  className="
        flex items-center gap-[0.35rem]
        px-[0.75rem] py-[0.3rem]
        text-[0.7rem]
        rounded-full
        bg-white
        text-[#1E6B3F]
        border border-[#1E6B3F]
        font-medium
      "
                >
                  <span className="text-[0.85rem]">{item.icon}</span>
                  {item.label}
                </span>
              ))}
            </div>
          </div>

          {/*  RECEIPT CARD */}
          <div
            ref={receiptRef}
            className="pdf-safe w-full bg-white border border-[#E5E7EB] rounded-[1rem] shadow-sm px-[2rem] md:px-[3rem] py-[2.5rem] flex flex-col gap-[1.5rem]"
          >
            {/* HEADER */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[0.75rem]">
              <h2 className="text-[1rem] font-semibold text-[#111827]">
                Booking Summary
              </h2>

              <span className="inline-flex items-center gap-[0.4rem] text-[0.7rem] font-medium  px-[0.75rem] py-[0.35rem] rounded-full">
                <RiVerifiedBadgeLine className="w-[0.9rem] h-[0.9rem]" />
                Payment Successful
              </span>
            </div>

            {/* DETAILS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-[1.25rem] gap-x-[2rem] text-[0.85rem]">
              <Detail label="Name" value={receipt?.patient_name} />
              <Detail label="Mobile Number" value={receipt?.patient_phone} />
              <Detail label="Email" value={receipt?.patient_email} />

              <Detail label="Therapist" value={receipt?.therapist_name} />

              <Detail label="Selected Service" value={receipt?.service_name} />

              <Detail
                label="Session Date & Time"
                value={`${receipt?.session_date} • ${formatTimeHHMM(receipt?.session_time)}`}
              />

              <Detail
                label="Payment Date"
                value={formatDateDDMMYYYY(receipt?.payment_date)}
              />

              <div className="flex flex-col gap-[0.25rem]">
                <Detail
                  label="Amount Paid"
                  value={`₹ ${receipt?.payment_amount}`}
                />

                <span className="text-[0.7rem] text-gray-500">
                  ₹ {receipt?.service_price} (Service) + ₹{" "}
                  {receipt?.therapist_fee} (Therapist)
                </span>
              </div>

              <Detail label="Payment Method" value={receipt?.payment_method} />
            </div>

            {/* BOOKING ID + INFO */}
            <div className="border-t border-[#E5E7EB] pt-[1rem] space-y-[0.75rem]">
              {/* Booking ID Row */}
              <div className="flex justify-between items-start text-[0.75rem]">
                <div>
                  <p className="font-medium text-[#111827]">Booking ID</p>
                  <p className="text-gray-500">
                    Keep this reference for rescheduling or support.
                  </p>
                </div>

                <span className="font-semibold text-[#374151]">
                  SW-2026-{receipt?.appointment_id}
                </span>
              </div>

              {/* Info Box */}
              <div className="flex items-start gap-[0.5rem] bg-[#F9FAFB]  rounded-[0.5rem] px-[0.75rem] py-[0.6rem] text-[0.75rem] text-gray-600">
                <span className="mt-[0.1rem]">
                  <BsExclamationCircle />
                </span>
                <p className="leading-[1.4]">
                  Confirmation details sent via WhatsApp & Email.
                  <br />
                  Please arrive 10 minutes early for in-clinic sessions.
                </p>
              </div>
            </div>
          </div>

          {/* ACTIONS */}
          <div className="flex flex-wrap justify-start items-center gap-[0.75rem]">
            <button
              onClick={downloadReceipt}
              className="
      flex items-center gap-[0.4rem]
      bg-[#9C6838]
      text-white
      text-[0.8rem]
      px-[1.5rem]
      py-[0.6rem]
      rounded-full
      shadow-[0_10px_25px_rgba(0,0,0,0.35)]
      hover:opacity-90
    "
            >
              <GoDownload className="text-[0.9rem]" />
              Download Receipt
            </button>

            <button
              onClick={() => navigate("/book")}
              className="
      border border-[#9C6838]
      text-[#000000]
      text-[0.8rem]
      px-[1.5rem]
      py-[0.6rem]
      rounded-full
      hover:bg-[#9C6838]/10
      shadow-[0_10px_25px_rgba(0,0,0,0.35)]
    "
            >
              Book Another Session
            </button>
          </div>
        </div>
      </section>

      {/* HELP FOOTER BAR */}
      <div className="w-full bg-[#EFE6DC] border-t border-[#E2D6C8]">
        <div
          className="
      max-w-[85rem]
      mx-auto
      px-[1.5rem]
      py-[0.75rem]
      flex
      flex-col
      sm:flex-row
      items-center
      justify-center
      sm:justify-between
      gap-[0.75rem]
      text-[0.75rem]
      text-[#2F2F2F]
    "
        >
          {/* LEFT TEXT */}
          <span className="font-normal text-center sm:text-left">
            Need help or want to reschedule? Contact us anytime.
          </span>

          {/* RIGHT CONTACT OPTIONS */}
          <div className="flex items-center gap-[1.5rem] font-medium">
            <span className="flex items-center gap-[0.4rem]">
              <LuPhone className="text-[0.85rem]" />
              +1 (555) 123-4567
            </span>

            <span className="flex items-center gap-[0.4rem] cursor-pointer hover:underline">
              <LuMessageCircle className="text-[0.85rem]" />
              WhatsApp Support
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

const Detail = ({ label, value }) => (
  <div className="flex flex-col gap-[0.15rem]">
    <span className="uppercase text-gray-500 text-[0.6875rem] tracking-wide">
      {label}
    </span>
    <span className="font-medium text-black">{value}</span>
  </div>
);
