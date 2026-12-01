import React from "react";
import { Award, GraduationCap } from "lucide-react";
import { TEACHERS } from "@/data/schoolData";

export default function Teachers() {
  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-[#0C2540] sm:text-3xl">
              Bizning Ustozlar
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
              O&apos;z ishining yetuk mutaxassislari va fidoyi pedagoglar
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-[#EEF6FF] px-3.5 py-1.5 text-xs font-bold text-[#0088FF]">
            <GraduationCap className="h-4 w-4" />
            <span>80+ malakali ustozlar</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEACHERS.map((teacher) => (
            <article
              key={teacher.id}
              className="card-surface overflow-hidden rounded-[16px] border border-[#E2ECF5] bg-[#F5F8FC] text-center"
            >
              <div className="relative h-56 w-full overflow-hidden bg-gradient-to-b from-[#DCEEFF] to-[#EEF6FF]">
                <img
                  src={teacher.image}
                  alt={`${teacher.name} — ${teacher.subject} o'qituvchisi`}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="bg-white p-5">
                <h3 className="text-lg font-extrabold text-[#0C2540]">
                  {teacher.name}
                </h3>
                <p className="mt-1 inline-block rounded-full bg-[#0088FF]/10 px-3 py-0.5 text-xs font-bold text-[#0088FF]">
                  {teacher.subject}
                </p>
                <div className="mt-3 flex items-center justify-center gap-1.5 text-xs text-slate-500">
                  <Award className="h-3.5 w-3.5 text-[#FFB800]" />
                  <span>
                    {teacher.qualification} • {teacher.experience}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
