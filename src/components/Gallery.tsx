"use client";

import React, { useState } from "react";
import { Expand, Images, X } from "lucide-react";
import { GALLERY_ITEMS, type GalleryItem } from "@/data/schoolData";

export default function Gallery() {
  const [activeImage, setActiveImage] = useState<GalleryItem | null>(null);

  return (
    <>
      <section className="py-12 sm:py-16 bg-[#F5F8FC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-[#0C2540] sm:text-3xl">
                Tadbirlar va Galereya
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
                Maktabimizdagi yorqin lahzalar, dars jarayonlari va bayram
                tadbirlari
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#0088FF]">
              <Images className="h-4 w-4" />
              <span>Kattalashtirish uchun rasmga bosing</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {GALLERY_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveImage(item)}
                className="card-surface group relative overflow-hidden rounded-[16px] border border-[#E2ECF5] bg-white text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0088FF]"
              >
                <div className="relative h-36 sm:h-56 w-full overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C2540]/80 via-[#0C2540]/15 to-transparent opacity-90 transition-opacity" />
                  <span className="absolute right-2.5 top-2.5 sm:right-3 sm:top-3 flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-white/90 text-[#0C2540] opacity-100 sm:opacity-0 shadow-sm transition-opacity duration-200 sm:group-hover:opacity-100">
                    <Expand className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </span>
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-3 sm:left-3 sm:right-3 text-white">
                    <span className="inline-block rounded-md bg-[#FFB800] px-1.5 sm:px-2 py-0.5 text-[9.5px] sm:text-[10px] font-extrabold text-[#0C2540]">
                      {item.category}
                    </span>
                    <p className="mt-1 text-xs sm:text-sm font-bold leading-snug line-clamp-2">
                      {item.title}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeImage && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0C2540]/80 p-3 sm:p-4 backdrop-blur-xs"
          onClick={() => setActiveImage(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90dvh] overflow-y-auto rounded-[16px] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveImage(null)}
              aria-label="Yopish"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#0C2540] shadow-md hover:bg-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={activeImage.image}
              alt={activeImage.title}
              className="max-h-[75vh] w-full object-cover"
            />
            <div className="flex items-center justify-between px-6 py-4">
              <div>
                <span className="text-xs font-bold text-[#0088FF]">
                  {activeImage.category}
                </span>
                <h3 className="text-base font-extrabold text-[#0C2540]">
                  {activeImage.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveImage(null)}
                className="rounded-[10px] bg-[#0C2540] px-4 py-2 text-xs font-bold text-white cursor-pointer"
              >
                Yopish
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
