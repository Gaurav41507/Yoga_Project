import React from "react";
export default function Stepper({ step }) {
  const steps = ["Details", "Service", "Mode & Time", "Confirm"];

  return (
    <div className="flex justify-center gap-[2rem] text-[0.85rem] py-10">
      {steps.map((label, i) => {
        const active = step === i + 1;
        const completed = step > i + 1;

        return (
          <div key={label} className="flex items-center gap-[0.4rem]">
            <div
              className={`
                w-[1.6rem] h-[1.6rem] rounded-full flex items-center justify-center
                ${completed ? "bg-green-500 text-white" : ""}
                ${active ? "bg-[#9C6838] text-white" : ""}
                ${!active && !completed ? "bg-gray-200 text-gray-600" : ""}
              `}
            >
              {i + 1}
            </div>
            <span
              className={`${active ? "text-[#9C6838] font-medium" : "text-gray-500"}`}
            >
              {label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
