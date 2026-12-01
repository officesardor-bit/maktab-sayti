"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  PlayCircle,
  Sparkles,
  X,
} from "lucide-react";
import { HERO_DATA, VIRTUAL_TOUR_SLIDES } from "@/data/schoolData";

const HERO_BADGES = [
  "Zamonaviy ta'lim dasturlari",
  "Kuchli olimpiada tayyorgarligi",
  "Raqamli va STEM sinfxonalar",
];

export default function Hero() {
  const [activeDot, setActiveDot] = useState(0);
  const [tourOpen, setTourOpen] = useState(false);
  const [tourIndex, setTourIndex] = useState(0);

  const currentSlide = VIRTUAL_TOUR_SLIDES[tourIndex];

  const handleNextSlide = () => {
    setTourIndex((prev) => (prev + 1) % VIRTUAL_TOUR_SLIDES.length);
  };

  const handlePrevSlide = () => {
    setTourIndex(
      (prev) =>
        (prev - 1 + VIRTUAL_TOUR_SLIDES.length) % VIRTUAL_TOUR_SLIDES.length
    );
  };

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-[#CBE6FF] via-[#E5F2FF] to-[#F5F8FC] pt-7 pb-10 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
        {/* Soft decorative ambient shapes */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#0088FF]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#FFB800]/15 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-7 sm:gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/85 px-3.5 py-1.5 text-xs font-bold text-[#0088FF] shadow-xs backdrop-blur-xs">
                <Sparkles className="h-3.5 w-3.5 text-[#FFB800]" />
                <span>{HERO_BADGES[activeDot]}</span>
              </div>

              <h1 className="text-[28px] leading-[1.18] font-extrabold tracking-tight text-[#0C2540] sm:text-4xl lg:text-[46px] lg:leading-[1.15]">
                {HERO_DATA.title}
              </h1>

              <p className="max-w-xl text-sm leading-relaxed text-[#0C2540]/80 sm:text-lg">
                {HERO_DATA.subtitle}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col min-[420px]:flex-row flex-wrap items-stretch min-[420px]:items-center gap-3 pt-1">
                <Link
                  href="/biz-haqimizda"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[10px] bg-[#FFB800] px-6 py-3 text-sm font-bold text-[#0C2540] shadow-sm transition-all duration-200 hover:bg-[#e5a600] active:scale-[0.99]"
                >
                  {HERO_DATA.primaryCta}
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    setTourIndex(0);
                    setTourOpen(true);
                  }}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[10px] border-2 border-[#0C2540]/20 bg-white/80 px-6 py-2.5 text-sm font-bold text-[#0C2540] backdrop-blur-xs transition-all duration-200 hover:border-[#0088FF] hover:bg-white hover:text-[#0088FF] active:scale-[0.99] cursor-pointer"
                >
                  <PlayCircle className="h-4 w-4 text-[#0088FF]" />
                  {HERO_DATA.secondaryCta}
                </button>
              </div>

              {/* Carousel indicator dots matching reference */}
              <div className="flex items-center gap-2 pt-1 sm:pt-3">
                {HERO_BADGES.map((label, idx) => (
                  <button
                    key={label}
                    type="button"
                    aria-label={label}
                    onClick={() => setActiveDot(idx)}
                    className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                      activeDot === idx
                        ? "w-7 bg-[#0088FF]"
                        : "w-2.5 bg-[#0C2540]/25 hover:bg-[#0C2540]/45"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Right Student Photo Collage */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-xl">
                <div className="relative overflow-hidden rounded-[16px] border-4 border-white bg-[#DDF0FF] shadow-[0_20px_50px_-15px_rgba(12,37,64,0.22)]">
                  <img
                    src={HERO_DATA.collageImage}
                    alt="N1 IDUM maktabi o'quvchilari"
                    className="h-[240px] w-full object-cover object-top sm:h-[360px] lg:h-[410px]"
                  />
                  {/* Subtle bottom gradient overlay */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 sm:h-20 bg-gradient-to-t from-[#0C2540]/35 to-transparent" />
                </div>

                {/* Clean collage accent mini-card */}
                <div className="mt-3 sm:mt-0 sm:absolute sm:-bottom-4 sm:left-6 flex items-center gap-3 rounded-[14px] border border-[#E2ECF5] bg-white px-4 py-3 shadow-md sm:shadow-lg">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#0088FF]/10 text-[#0088FF]">
                    <Compass className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-500">
                      Qabul-2027 ochiq
                    </p>
                    <p className="text-sm font-extrabold text-[#0C2540]">
                      1–11-sinflar uchun
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Virtual Tour Modal */}
      {tourOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0C2540]/70 p-3 sm:p-4 backdrop-blur-xs"
          onClick={() => setTourOpen(false)}
        >
          <div
            className="w-full max-w-2xl max-h-[90dvh] overflow-y-auto rounded-[16px] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <div>
                <h3 className="text-lg font-extrabold text-[#0C2540]">
                  Maktab bo&apos;ylab virtual sayohat
                </h3>
                <p className="text-xs text-slate-500">
                  {tourIndex + 1} / {VIRTUAL_TOUR_SLIDES.length} —{" "}
                  {currentSlide.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setTourOpen(false)}
                aria-label="Yopish"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-[#0C2540] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative bg-slate-900">
              <img
                src={currentSlide.image}
                alt={currentSlide.title}
                className="h-64 w-full object-cover sm:h-80"
              />
              <button
                type="button"
                onClick={handlePrevSlide}
                aria-label="Oldingi rasm"
                className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#0C2540] shadow-md hover:bg-white cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={handleNextSlide}
                aria-label="Keyingi rasm"
                className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#0C2540] shadow-md hover:bg-white cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6">
              <div>
                <h4 className="font-bold text-[#0C2540]">
                  {currentSlide.title}
                </h4>
                <p className="mt-1 text-sm text-slate-600">
                  {currentSlide.description}
                </p>
              </div>
              <Link
                href="/qabul"
                onClick={() => setTourOpen(false)}
                className="shrink-0 rounded-[10px] bg-[#FFB800] px-5 py-2.5 text-center text-sm font-bold text-[#0C2540] hover:bg-[#e5a600]"
              >
                Ariza topshirish
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
