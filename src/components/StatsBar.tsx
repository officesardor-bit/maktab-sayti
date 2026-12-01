import React from "react";
import { SCHOOL_STATS } from "@/data/schoolData";

export default function StatsBar() {
  return (
    <section className="py-10 sm:py-14 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[16px] border border-[#DCEBFF] bg-gradient-to-r from-[#EEF6FF] via-white to-[#EEF6FF] px-4 py-6 sm:px-10 sm:py-10 shadow-[0_10px_30px_-10px_rgba(12,37,64,0.08)]">
          <div className="mb-5 sm:mb-6 text-center sm:text-left">
            <h2 className="text-xl font-extrabold tracking-tight text-[#0C2540] sm:text-2xl">
              Maktab statistikasi
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:gap-8 lg:grid-cols-4">
            {SCHOOL_STATS.map((stat) => (
              <div
                key={stat.id}
                className="flex flex-col items-center sm:items-start rounded-[12px] bg-white/85 p-3.5 sm:p-4 border border-[#E2ECF5]"
              >
                <span className="text-2xl font-extrabold tracking-tight text-[#0C2540] sm:text-4xl">
                  {stat.value}
                </span>
                <span className="mt-1 text-xs sm:text-sm font-semibold text-[#0088FF]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
