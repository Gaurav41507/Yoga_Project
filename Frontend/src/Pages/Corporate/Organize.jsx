import React from "react";
import { FiActivity } from "react-icons/fi";
import { LuSparkles, LuCalendarCheck, LuSmilePlus } from "react-icons/lu";

export default function BusinessImpact() {
  return (
    <section
      className="w-full font-inter px-6 py-16 md:py-24"
      style={{
        background:
          "linear-gradient(270deg, rgba(0,0,0,0.56) 0%, rgba(125,221,209,0.56) 47.67%, rgba(0,0,0,0.56) 101.18%)",
      }}
    >
      {/* HEADER ROW */}
      <div className="max-w-[1300px] mx-auto flex justify-between items-start mb-10">
        <div>
          <p className="text-[0.85rem] md:text-[1rem] text-black/70 tracking-wide font-medium">
            BUSINESS IMPACT
          </p>

          <h2 className="text-[1.6rem] md:text-[2.1rem] lg:text-[2.4rem] text-black font-medium leading-[1.2] mt-1">
            What your organization gains
          </h2>
        </div>

        {/* RIGHT SMALL TEXT */}
        <p className="hidden md:block text-[0.85rem] text-black/60 mt-2">
          Accent highlights for key outcome metrics.
        </p>
      </div>

      
      <div className="max-w-[1300px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 ">
        <ImpactCard
          icon={<FiActivity className="text-black/80 text-[1.3rem]" />}
          title="Productivity"
          description="Clearer focus, fewer mental slowdowns."
        />

        <ImpactCard
          icon={<LuSparkles className="text-black/80 text-[1.3rem]" />}
          title="Culture"
          description="Empathy, safety and healthy communication."
        />

        <ImpactCard
          icon={<LuCalendarCheck className="text-black/80 text-[1.3rem]" />}
          title="Attendance"
          description="Reduced absenteeism from stress overload."
        />

        <ImpactCard
          icon={<LuSmilePlus className="text-black/80 text-[1.3rem]" />}
          title="Retention"
          description="People stay where wellbeing is protected."
        />
      </div>
    </section>
  );
}

/* -----------------------------------
     UPDATED PIXEL-PERFECT CARD
------------------------------------ */
function ImpactCard({ icon, title, description }) {
  return (
    <div
      className="
        w-full rounded-[1rem]
        px-4 py-3
        flex flex-col gap-2
        hover:shadow-[0_0_15px_rgba(255,230,150,0.95)]
        hover:scale-110
        transition-all duration-300

      "
      style={{
        background: "rgba(255, 255, 255, 0.22)",
      }}
    >
      {/* SMALLER ICON BOX */}
      <div
        className="
          w-[2.1rem] h-[2.1rem]
          rounded-[0.5rem]
          flex items-center justify-center
        "
        style={{
          background: "rgba(242, 211, 107, 0.32)",
        }}
      >
        {icon}
      </div>

      {/* TIGHTER TEXT BLOCK */}
      <p className="text-[0.95rem] font-medium text-black/85 leading-[1.1]">
        {title}
      </p>

      <p className="text-[0.83rem] text-black/70 leading-[1.2] -mt-[2px]">
        {description}
      </p>
    </div>
  );
}
