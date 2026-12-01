"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Clock,
  GraduationCap,
  Mail,
  MapPin,
  Minus,
  Navigation,
  Phone,
  Plus,
} from "lucide-react";
import { SCHOOL_INFO } from "@/data/schoolData";

export default function Footer() {
  const [zoom, setZoom] = useState(1);

  const handleZoomIn = () => setZoom((z) => Math.min(1.3, +(z + 0.15).toFixed(2)));
  const handleZoomOut = () => setZoom((z) => Math.max(0.85, +(z - 0.15).toFixed(2)));

  return (
    <footer
      id="boglanish"
      className="bg-[#0C2540] text-white pt-10 pb-6 sm:pt-14 sm:pb-8 border-t border-white/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Contact Info & Socials */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center gap-2.5 mb-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#0088FF] text-white">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-xl font-extrabold tracking-tight">
                    Bog&apos;lanish
                  </h2>
                  <p className="text-xs text-sky-200/80">
                    {SCHOOL_INFO.shortName} — {SCHOOL_INFO.fullName}
                  </p>
                </div>
              </div>

              <ul className="space-y-4 text-sm text-slate-200">
                <li className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-white/10 text-[#FFB800]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <a
                    href={`tel:${SCHOOL_INFO.phone.replace(/\s+/g, "")}`}
                    className="font-medium hover:text-[#FFB800] transition-colors"
                  >
                    {SCHOOL_INFO.phone}
                  </a>
                </li>

                <li className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-white/10 text-[#FFB800]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <a
                    href={`mailto:${SCHOOL_INFO.email}`}
                    className="font-medium hover:text-[#FFB800] transition-colors"
                  >
                    {SCHOOL_INFO.email}
                  </a>
                </li>

                <li className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-white/10 text-[#FFB800]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <span className="leading-relaxed">{SCHOOL_INFO.address}</span>
                </li>

                <li className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-white/10 text-[#FFB800]">
                    <Clock className="h-4 w-4" />
                  </span>
                  <span>{SCHOOL_INFO.workHours}</span>
                </li>
              </ul>
            </div>

            {/* Social Media + Quick Nav */}
            <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-white/10">
              <div className="flex items-center gap-3">
                <a
                  href={SCHOOL_INFO.socials.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Telegram"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-200 hover:bg-[#0088FF] hover:-translate-y-0.5"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M21.9 3.6a1.1 1.1 0 0 0-1.15-.16L2.6 10.6a1.1 1.1 0 0 0 .06 2.07l4.66 1.54 1.77 5.5a1 1 0 0 0 1.67.4l2.58-2.48 4.46 3.26a1.1 1.1 0 0 0 1.72-.66l3-15.4a1.1 1.1 0 0 0-.62-1.23ZM9.6 14.3l8.1-6.5-6.4 7.7-.24 2.74-1.46-3.94Z" />
                  </svg>
                </a>
                <a
                  href={SCHOOL_INFO.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-200 hover:bg-[#0088FF] hover:-translate-y-0.5"
                >
                  <svg className="h-4 w-4 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
                <a
                  href={SCHOOL_INFO.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-200 hover:bg-[#0088FF] hover:-translate-y-0.5"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.9 12l-6.3 3.6Z" />
                  </svg>
                </a>
              </div>

              <div className="flex items-center gap-4 text-xs text-slate-300">
                <Link href="/" className="hover:text-white transition-colors">
                  Bosh sahifa
                </Link>
                <Link
                  href="/biz-haqimizda"
                  className="hover:text-white transition-colors"
                >
                  Biz haqimizda
                </Link>
                <Link
                  href="/qabul"
                  className="hover:text-white transition-colors"
                >
                  Qabul-2027
                </Link>
              </div>
            </div>
          </div>

          {/* Right: Interactive Map Placeholder */}
          <div className="lg:col-span-7">
            <div className="relative h-64 sm:h-80 w-full overflow-hidden rounded-[16px] border border-white/15 bg-[#E6F1FC] shadow-lg">
              {/* Stylized Interactive Map Vector Layer */}
              <div
                className="h-full w-full transition-transform duration-300 ease-out"
                style={{ transform: `scale(${zoom})` }}
              >
                <svg
                  viewBox="0 0 800 400"
                  className="h-full w-full object-cover"
                  aria-label="Maktab joylashuvi xaritasi"
                >
                  <rect width="800" height="400" fill="#E3F0FC" />
                  {/* Parks / Green Zones */}
                  <rect
                    x="40"
                    y="40"
                    width="170"
                    height="120"
                    rx="18"
                    fill="#CDE9D8"
                  />
                  <rect
                    x="570"
                    y="220"
                    width="180"
                    height="130"
                    rx="18"
                    fill="#CDE9D8"
                  />
                  {/* City Blocks */}
                  <rect x="240" y="35" width="140" height="80" rx="10" fill="#D5E5F5" />
                  <rect x="420" y="35" width="180" height="90" rx="10" fill="#D5E5F5" />
                  <rect x="65" y="210" width="140" height="120" rx="10" fill="#D5E5F5" />
                  <rect x="250" y="210" width="260" height="120" rx="10" fill="#D5E5F5" />
                  {/* Roads */}
                  <path
                    d="M0 175 L800 175"
                    stroke="#FFFFFF"
                    strokeWidth="22"
                  />
                  <path
                    d="M0 175 L800 175"
                    stroke="#C5D9EC"
                    strokeWidth="2"
                    strokeDasharray="10 8"
                  />
                  <path
                    d="M390 0 L390 400"
                    stroke="#FFFFFF"
                    strokeWidth="18"
                  />
                  <path
                    d="M220 0 L220 400"
                    stroke="#FFFFFF"
                    strokeWidth="12"
                  />
                  <path
                    d="M550 0 L550 400"
                    stroke="#FFFFFF"
                    strokeWidth="12"
                  />
                  {/* Road Labels */}
                  <text
                    x="440"
                    y="168"
                    fill="#5B7896"
                    fontSize="13"
                    fontWeight="600"
                  >
                    Amir Temur shoh ko&apos;chasi
                  </text>
                  <text
                    x="402"
                    y="95"
                    fill="#5B7896"
                    fontSize="12"
                    fontWeight="600"
                  >
                    Yunusobod tumani
                  </text>
                  {/* School Campus Footprint */}
                  <rect
                    x="335"
                    y="110"
                    width="110"
                    height="50"
                    rx="10"
                    fill="#0088FF"
                    fillOpacity="0.18"
                    stroke="#0088FF"
                    strokeWidth="2"
                  />
                </svg>

                {/* Center Map Pin */}
                <div className="absolute left-1/2 top-[34%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <div className="rounded-[10px] bg-[#0C2540] px-3 py-1.5 text-xs font-bold text-white shadow-lg whitespace-nowrap flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#FFB800] animate-pulse" />
                    N1 IDUM (45-uy)
                  </div>
                  <div className="mt-1 flex h-9 w-9 items-center justify-center rounded-full bg-[#0088FF] text-white shadow-md ring-4 ring-white">
                    <MapPin className="h-5 w-5" />
                  </div>
                </div>
              </div>

              {/* Map Controls */}
              <div className="absolute right-3 top-3 flex flex-col gap-1.5">
                <button
                  type="button"
                  onClick={handleZoomIn}
                  aria-label="Xaritani yaqinlashtirish"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#0C2540] shadow-md hover:bg-slate-50 cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleZoomOut}
                  aria-label="Xaritani uzoqlashtirish"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#0C2540] shadow-md hover:bg-slate-50 cursor-pointer"
                >
                  <Minus className="h-4 w-4" />
                </button>
              </div>

              {/* Bottom Map Action Bar */}
              <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-3 sm:left-3 sm:right-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-[12px] bg-white/95 px-3 py-2 sm:px-3.5 sm:py-2.5 text-[#0C2540] shadow-md backdrop-blur-xs">
                <div className="flex items-center gap-2 text-xs font-semibold min-w-0">
                  <MapPin className="h-4 w-4 text-[#0088FF] shrink-0" />
                  <span className="truncate">
                    {SCHOOL_INFO.address}
                  </span>
                </div>
                <a
                  href="https://maps.google.com/?q=Tashkent+Yunusabad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-[8px] bg-[#0088FF] px-3 py-2 sm:py-1.5 text-xs font-bold text-white hover:bg-[#0073d6] transition-colors shrink-0"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  Xaritada ochish
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-10 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} N1 IDUM. Barcha huquqlar himoyalangan.</p>
          <p>1-sonli ixtisoslashtirilgan davlat umumta&apos;lim maktabi</p>
        </div>
      </div>
    </footer>
  );
}
