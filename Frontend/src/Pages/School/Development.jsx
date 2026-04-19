import React from "react";

// TOP SECTION IMAGES
import SchoolImg from "../../assets/school-students.jpg";
import CollegeImg from "../../assets/college_S.jpg";
import TeacherImg from "../../assets/teachers.jpg";
import InstitutionImg from "../../assets/institution.jpg";

// PROGRAM IMAGES
import CounsellingImg from "../../assets/counselling.jpg";
import ExamImg from "../../assets/exam.jpg";
import BehaviourImg from "../../assets/behaviour.jpg";
import SpecialImg from "../../assets/special.jpg";
import CareerImg from "../../assets/career_S.jpg";

export default function SchoolSupportSection() {
  return (
    <>
      {/* WHO WE SUPPORT */}
      <section
        className="w-full"
        style={{
          background:
            "linear-gradient(200.84deg, rgba(255,255,255,0.8) 7.36%, rgba(156,104,56,0.3) 49.96%, #FFFFFF 97.08%)",
        }}
      >
        <div className="max-w-[90%] xl:max-w-[85%] mx-auto py-[4rem] md:py-[5rem] xl:py-[6rem]">
          <h2 className="text-center font-[Poly] text-[1.5rem] md:text-[1.8rem] xl:text-[2rem] text-[#243424] mb-[2.5rem]">
            Who We Support
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1.5rem]">
            {[
              { img: SchoolImg, label: "School Students" },
              { img: CollegeImg, label: "College & University" },
              { img: TeacherImg, label: "Teachers & Educators" },
              { img: InstitutionImg, label: "Academic Institutions" },
            ].map((item, i) => (
              <div
                key={i}
                className="
    bg-white
    rounded-[1rem]
    shadow-sm
    transition-all
    duration-300
    hover:scale-[1.03]
    hover:shadow-xl
  "
              >
                {/* IMAGE WRAPPER (handles image hover only) */}
                <div className="w-full h-[14rem] md:h-[15rem] overflow-hidden rounded-t-[1rem]">
                  <img
                    src={item.img}
                    alt={item.label}
                    className="
        w-full
        h-full
        object-cover
        transition-transform
        duration-500
        ease-out
        hover:scale-[1.15]
      "
                  />
                </div>

                {/* TEXT AREA */}
                <div className="py-[1rem] text-center">
                  <p className="font-[Poly] text-[1rem] text-[#243424]">
                    {item.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR SCHOOL PROGRAMS */}
      <section className="w-full bg-white">
        <div className="max-w-[90%] xl:max-w-[85%] mx-auto py-[4rem] md:py-[5rem] xl:py-[6rem]">
          <h2 className="font-[Poly] text-[1.5rem] md:text-[1.8rem] text-[#243424] mb-[0.5rem]">
            Our School Programs
          </h2>

          <p className="font-[Shantell_Sans] text-[0.95rem] md:text-[1rem] text-[#555] mb-[2.5rem] max-w-[32rem]">
            Holistic support systems tailored for the educational environment.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1.5rem]">
            {[
              {
                img: CounsellingImg,
                title: "Student Counselling",
                desc: "One-on-one sessions for emotional clarity.",
              },
              {
                img: ExamImg,
                title: "Exam Stress Support",
                desc: "Techniques to manage anxiety and focus better.",
              },
              {
                img: BehaviourImg,
                title: "Behavioural Guidance",
                desc: "Helping students navigate social challenges.",
              },
              {
                img: SpecialImg,
                title: "Special Education Support",
                desc: "Inclusive learning strategies for unique needs.",
              },
              {
                img: CareerImg,
                title: "Career & Life Orientation",
                desc: "Guiding future choices with confidence.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="border border-[#E5E7EB] rounded-[0.75rem] p-[1.5rem] flex gap-[1rem] items-start bg-white shadow-sm
    transition-all
    duration-300
    hover:scale-[1.03]
    hover:shadow-xl"
              >
                <div className="w-[5rem] h-[5rem] overflow-hidden rounded-[0.5rem] flex-shrink-0">
  <img
    src={item.img}
    alt={item.title}
    className="
      w-full
      h-full
      object-cover
      transition-transform
      duration-500
      ease-out
      hover:scale-[1.15]
    "
  />
</div>

                <div>
                  <h3 className="font-[Poly] text-[1rem] text-[#243424] mb-[0.25rem]">
                    {item.title}
                  </h3>
                  <p className="font-[Poly] text-[1rem] text-[#555] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
