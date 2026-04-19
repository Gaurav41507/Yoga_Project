import React from "react";

export default function StepSchedule({ booking, setBooking, onNext, onBack }) {
  return (
    <div>
      <h2 className="font-[Poly] text-[1.3rem] mb-[1rem]">Mode, Date & Time</h2>

      <div className="grid grid-cols-2 gap-[1rem] mb-[1.5rem]">
        <button
          onClick={() => setBooking({ ...booking, mode: "ONLINE" })}
          className={`border rounded p-4 ${
            booking.mode === "ONLINE" && "bg-[#f6ede5] border-[#9C6838]"
          }`}
        >
          Online Video Call
        </button>

        <button
          onClick={() => setBooking({ ...booking, mode: "IN_PERSON" })}
          className={`border rounded p-4 ${
            booking.mode === "IN_PERSON" && "bg-[#f6ede5] border-[#9C6838]"
          }`}
        >
          In-Person Visit
        </button>
      </div>

      {/* Placeholder calendar + slots (API later) */}
      <input
        type="date"
        className="border rounded px-3 py-2 mb-3"
        value={booking.date}
        onChange={(e) => setBooking({ ...booking, date: e.target.value })}
      />

      <div className="grid grid-cols-3 gap-2 mb-[2rem]">
        {["10:00 AM", "11:30 AM", "2:00 PM"].map((time) => (
          <button
            key={time}
            onClick={() => setBooking({ ...booking, time })}
            className={`border rounded py-2 ${
              booking.time === time && "bg-[#f6ede5] border-[#9C6838]"
            }`}
          >
            {time}
          </button>
        ))}
      </div>

      <div className="flex justify-between">
        <button onClick={onBack} className="text-gray-500">
          ← Back
        </button>
        <button
          onClick={onNext}
          className="bg-[#9C6838] text-white px-6 py-2 rounded-full"
        >
          Proceed →
        </button>
      </div>
    </div>
  );
}
