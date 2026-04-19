import React, { useState } from "react";
import Stepper from "./Stepper";
import StepDetails from "./steps/StepDetails";
import StepService from "./steps/StepService";
import StepSchedule from "./steps/StepSchedule";
import StepConfirm from "./steps/StepConfirm";

export default function BookSession() {
  const [step, setStep] = useState(1);

  const [booking, setBooking] = useState({
    name: "",
    email: "",
    phone: "",
    isMember: false,

    category: "",
    service: "",

    mode: "",
    date: "",
    time: "",
    slotId: null,

    amount: 0,
  });

  const nextStep = () => setStep((s) => Math.min(s + 1, 4));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  return (
    <section className="w-full py-[5rem] font-[Inter]">
      <div className="max-w-[70rem] mx-auto px-[1rem]">
        {/* <Stepper step={step} /> */}

        <div className="mt-[2.5rem] rounded-[1rem] p-[2rem]">
          {step === 1 && (
            <StepDetails
              booking={booking}
              setBooking={setBooking}
              onNext={nextStep}
            />
          )}

          {step === 2 && (
            <StepService
              booking={booking}
              setBooking={setBooking}
              onNext={nextStep}
              onBack={prevStep}
            />
          )}

          {step === 3 && (
            <StepSchedule
              booking={booking}
              setBooking={setBooking}
              onNext={nextStep}
              onBack={prevStep}
            />
          )}

          {step === 4 && (
            <StepConfirm
              booking={booking}
              onBack={prevStep}
              onPay={() => console.log("Razorpay later")}
            />
          )}
        </div>
      </div>
    </section>
  );
}
