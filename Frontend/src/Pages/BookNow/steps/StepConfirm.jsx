import React from "react";

export default function StepConfirm({ booking, onBack, onPay }) {
  return (
    <div>
      <h2 className="font-[Poly] text-[1.3rem] mb-[1rem]">Booking Summary</h2>

      <div className="border rounded p-[1rem] mb-[2rem] text-[0.9rem]">
        <p><b>Name:</b> {booking.name}</p>
        <p><b>Email:</b> {booking.email}</p>
        <p><b>Service:</b> {booking.service}</p>
        <p><b>Mode:</b> {booking.mode}</p>
        <p><b>Date:</b> {booking.date}</p>
        <p><b>Time:</b> {booking.time}</p>
      </div>

      <div className="flex justify-between">
        <button onClick={onBack} className="text-gray-500">
          ← Back
        </button>
        <button
          onClick={onPay}
          className="bg-[#9C6838] text-white px-6 py-2 rounded-full"
        >
          Proceed to Payment →
        </button>
      </div>
    </div>
  );
}
