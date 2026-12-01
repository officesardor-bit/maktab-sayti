"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  ExternalLink,
  GraduationCap,
  Menu,
  X,
} from "lucide-react";

const NAV_LINKS = [
  { label: "Bosh sahifa", href: "/" },
  { label: "Biz haqimizda", href: "/biz-haqimizda" },
  { label: "Yangiliklar", href: "/#yangiliklar" },
  { label: "Qabul-2027", href: "/qabul" },
  { label: "Bog'lanish", href: "/#boglanish" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [kundalikOpen, setKundalikOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setKundalikOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname.startsWith(href);
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-[#E2ECF5] shadow-[0_2px_16px_-4px_rgba(12,37,64,0.06)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:py-3.5 sm:px-6 lg:px-8">
          {/* Left: Logo + N1 IDUM */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-[10px] bg-gradient-to-br from-[#0088FF] to-[#0C2540] text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-base sm:text-lg font-extrabold tracking-tight text-[#0C2540]">
                N1 IDUM
              </span>
              <span className="hidden min-[380px]:block text-[9.5px] sm:text-[10px] font-medium text-[#0088FF] tracking-wide">
                IXTISOSLASHTIRILGAN MAKTAB
              </span>
            </div>
          </Link>

          {/* Center links (Desktop) */}
          <nav
            aria-label="Asosiy navigatsiya"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative text-sm font-semibold transition-colors duration-200 hover:text-[#0088FF] ${
                    active ? "text-[#0088FF]" : "text-[#0C2540]/85"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute -bottom-1.5 left-0 h-0.5 w-full rounded-full bg-[#0088FF]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right CTA buttons (Desktop) */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              type="button"
              onClick={() => setKundalikOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#FFB800] px-4 py-2.5 text-sm font-bold text-[#0C2540] shadow-xs transition-all duration-200 hover:bg-[#e5a600] hover:-translate-y-0.5 cursor-pointer"
            >
              <BookOpen className="h-4 w-4" />
              E-kundalik
            </button>
            <Link
              href="/#boglanish"
              className="inline-flex items-center justify-center rounded-[10px] bg-[#0C2540] px-4 py-2.5 text-sm font-bold text-white shadow-xs transition-all duration-200 hover:bg-[#153a63] hover:-translate-y-0.5"
            >
              Bog&apos;lanish
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            aria-label={mobileOpen ? "Menyuni yopish" : "Menyuni ochish"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden items-center justify-center rounded-[10px] border border-[#DCE7F2] bg-[#F5F8FC] p-2.5 text-[#0C2540] transition-colors hover:bg-[#E6F1FC]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <>
            <div
              className="fixed inset-0 top-[61px] z-40 bg-[#0C2540]/35 backdrop-blur-[1px] lg:hidden"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <div className="relative z-50 lg:hidden border-t border-[#E2ECF5] bg-white px-4 pb-6 pt-3 shadow-xl max-h-[calc(100dvh-61px)] overflow-y-auto">
              <nav className="flex flex-col gap-1.5" aria-label="Mobil navigatsiya">
                {NAV_LINKS.map((link) => {
                  const active = isActive(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex min-h-[44px] items-center justify-between rounded-[10px] px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                        active
                          ? "bg-[#E8F4FF] text-[#0088FF]"
                          : "text-[#0C2540] active:bg-[#F5F8FC] hover:bg-[#F5F8FC]"
                      }`}
                    >
                      <span>{link.label}</span>
                      {active && (
                        <span className="h-2 w-2 rounded-full bg-[#0088FF]" />
                      )}
                    </Link>
                  );
                })}
              </nav>
              <div className="mt-4 grid grid-cols-1 min-[360px]:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setKundalikOpen(true);
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[10px] bg-[#FFB800] px-4 py-2.5 text-sm font-bold text-[#0C2540] active:bg-[#e5a600]"
                >
                  <BookOpen className="h-4 w-4" />
                  E-kundalik
                </button>
                <Link
                  href="/#boglanish"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[10px] bg-[#0C2540] px-4 py-2.5 text-sm font-bold text-white active:bg-[#153a63]"
                >
                  Bog&apos;lanish
                </Link>
              </div>
            </div>
          </>
        )}
      </header>

      {/* E-kundalik Modal */}
      {kundalikOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0C2540]/60 p-4 backdrop-blur-xs"
          onClick={() => setKundalikOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-[16px] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#FFB800]/20 text-[#0C2540]">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#0C2540]">
                    E-kundalik tizimi
                  </h3>
                  <p className="text-xs text-slate-500">
                    O&apos;quvchilar va ota-onalar uchun raqamli portal
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setKundalikOpen(false)}
                aria-label="Yopish"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-[#0C2540]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-2.5 rounded-[12px] bg-[#F5F8FC] p-4 text-sm text-[#0C2540]/85">
              <p>
                E-kundalik (eMaktab) orqali farzandingizning kunlik baholari,
                davomati va uy vazifalarini real vaqt rejimida kuzatishingiz
                mumkin.
              </p>
              <p className="text-xs text-slate-500">
                Login va parol olish uchun sinf rahbaringizga murojaat qiling.
              </p>
            </div>

            <div className="mt-5 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setKundalikOpen(false)}
                className="rounded-[10px] border border-slate-200 px-4 py-2.5 text-sm font-semibold text-[#0C2540] hover:bg-slate-50"
              >
                Yopish
              </button>
              <a
                href="https://emaktab.uz"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#0088FF] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#0073d6]"
              >
                Portalga o&apos;tish
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
