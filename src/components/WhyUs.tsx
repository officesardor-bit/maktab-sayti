import React from "react";
import { Globe, Microscope, Trophy, Users } from "lucide-react";
import { WHY_US_FEATURES, type FeatureItem } from "@/data/schoolData";

const ICON_MAP: Record<FeatureItem["iconName"], React.ReactNode> = {
  users: <Users className="h-6 w-6 text-[#0088FF]" />,
  microscope: <Microscope className="h-6 w-6 text-[#0088FF]" />,
  trophy: <Trophy className="h-6 w-6 text-[#0088FF]" />,
  globe: <Globe className="h-6 w-6 text-[#0088FF]" />,
};

export default function WhyUs() {
  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-[#0C2540] sm:text-3xl">
              Nega aynan biz?
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
              O&apos;quvchilarning har tomonlama rivojlanishi uchun yaratilgan
              imkoniyatlar
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {WHY_US_FEATURES.map((item) => (
            <div
              key={item.id}
              className="card-surface flex flex-row items-start gap-4 sm:flex-col sm:justify-between sm:gap-0 rounded-[16px] border border-[#DCEBFF] bg-[#EEF6FF] p-4 sm:p-6"
            >
              <div className="sm:mb-4 inline-flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-[12px] bg-white shadow-xs">
                {ICON_MAP[item.iconName]}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-base sm:text-lg font-bold text-[#0C2540] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1.5 sm:mt-2.5 text-xs sm:text-sm leading-relaxed text-[#0C2540]/75">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
