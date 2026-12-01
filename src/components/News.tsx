"use client";

import React, { useState } from "react";
import { Calendar, ChevronRight, Newspaper, X } from "lucide-react";
import {
  FEATURED_NEWS,
  SCHOOL_LIFE_FEED,
  type NewsItem,
} from "@/data/schoolData";

export default function News() {
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  return (
    <>
      <section id="yangiliklar" className="py-12 sm:py-16 bg-[#F5F8FC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: Jonli yangiliklar (2 featured cards) */}
            <div className="lg:col-span-7">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-2xl font-extrabold tracking-tight text-[#0C2540] sm:text-3xl">
                  Jonli yangiliklar
                </h2>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0088FF]/10 px-3 py-1 text-xs font-bold text-[#0088FF]">
                  <span className="h-2 w-2 rounded-full bg-[#0088FF] animate-pulse" />
                  So&apos;nggi xabarlar
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {FEATURED_NEWS.map((item) => (
                  <article
                    key={item.id}
                    className="card-surface flex flex-col overflow-hidden rounded-[16px] border border-[#E2ECF5] bg-white"
                  >
                    <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                      <span className="absolute left-3 top-3 rounded-lg bg-[#0C2540]/85 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-xs">
                        {item.category}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-slate-500">
                          <Calendar className="h-3.5 w-3.5 text-[#0088FF]" />
                          <span>{item.date}</span>
                        </div>
                        <h3 className="text-base font-bold leading-snug text-[#0C2540]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600 line-clamp-3">
                          {item.excerpt}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedNews(item)}
                        className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[#0088FF] hover:text-[#0C2540] transition-colors cursor-pointer"
                      >
                        Batafsil o&apos;qish
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Right: Maktab hayoti lentasi (3 compact feed cards) */}
            <div className="lg:col-span-5">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-2xl font-extrabold tracking-tight text-[#0C2540] sm:text-3xl">
                  Maktab hayoti lentasi
                </h2>
                <Newspaper className="h-5 w-5 text-[#0088FF]" />
              </div>

              <div className="space-y-4">
                {SCHOOL_LIFE_FEED.map((feed) => (
                  <article
                    key={feed.id}
                    className="card-surface flex items-center gap-4 rounded-[16px] border border-[#E2ECF5] bg-white p-3.5"
                  >
                    <div className="h-20 w-24 shrink-0 overflow-hidden rounded-[12px] bg-[#E8F4FF]">
                      <img
                        src={feed.image}
                        alt={feed.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-bold leading-snug text-[#0C2540] line-clamp-2">
                        {feed.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 line-clamp-2">
                        {feed.excerpt}
                      </p>
                      <div className="mt-1.5 flex items-center gap-1 text-[11px] font-medium text-[#0088FF]">
                        <Calendar className="h-3 w-3" />
                        <span>{feed.date}</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News Detail Modal */}
      {selectedNews && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0C2540]/65 p-3 sm:p-4 backdrop-blur-xs"
          onClick={() => setSelectedNews(null)}
        >
          <div
            className="w-full max-w-lg max-h-[90dvh] overflow-y-auto rounded-[16px] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-56 w-full bg-slate-100">
              <img
                src={selectedNews.image}
                alt={selectedNews.title}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedNews(null)}
                aria-label="Yopish"
                className="absolute right-3 top-3 rounded-full bg-white/90 p-1.5 text-[#0C2540] shadow-md hover:bg-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-3 text-xs font-semibold text-[#0088FF]">
                <span className="rounded-md bg-[#E8F4FF] px-2.5 py-1">
                  {selectedNews.category}
                </span>
                <span className="text-slate-500">{selectedNews.date}</span>
              </div>
              <h3 className="mt-3 text-xl font-extrabold text-[#0C2540]">
                {selectedNews.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {selectedNews.fullText}
              </p>
              <div className="mt-5 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedNews(null)}
                  className="rounded-[10px] bg-[#0C2540] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#153a63] cursor-pointer"
                >
                  Yopish
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
