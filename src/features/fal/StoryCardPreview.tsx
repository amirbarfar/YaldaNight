"use client";

import { forwardRef } from "react";
import { HafezPoem } from "@/types/yalda";
import { toPersianDigits } from "@/lib/persian";

interface StoryCardPreviewProps {
  poem: HafezPoem;
  customWish: string;
}

function CornerOrnament({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      className={`w-7 h-7 text-gold ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      aria-hidden="true"
    >
      <path d="M2 34V10C2 5.6 5.6 2 10 2h24" />
      <path d="M8 34V14c0-3.3 2.7-6 6-6h20" strokeOpacity="0.45" />
      <circle cx="8" cy="8" r="1.8" fill="currentColor" />
    </svg>
  );
}

export const StoryCardPreview = forwardRef<HTMLDivElement, StoryCardPreviewProps>(
  function StoryCardPreview({ poem, customWish }, ref) {
    return (
      <div
        ref={ref}
        dir="rtl"
        style={{ fontFamily: "var(--font-vazirmatn), sans-serif" }}
        className="relative aspect-[9/16] w-full max-w-[320px] sm:max-w-[340px] mx-auto bg-[#FAF6EE] text-[#1F1A17] p-5 flex flex-col justify-between overflow-hidden rounded-2xl border border-[#A67C26]/40 shadow-[0_24px_64px_rgba(31,26,23,0.16)] select-none"
      >
        <div className="absolute inset-3 border border-[#A67C26]/25 pointer-events-none rounded-xl" />

        <CornerOrnament className="absolute top-4 right-4" />
        <CornerOrnament className="absolute top-4 left-4 -scale-x-100" />
        <CornerOrnament className="absolute bottom-4 right-4 -scale-y-100" />
        <CornerOrnament className="absolute bottom-4 left-4 -scale-x-100 -scale-y-100" />

        <div className="relative z-10 text-center pt-5">
          <span className="inline-block text-[11px] font-medium text-[#9B1B30] tracking-wide mb-1">
            فال شب یلدا
          </span>
          <h4 className="text-lg font-extrabold text-[#1F1A17]">
            دیوان حافظ شیرازی
          </h4>
          <span className="inline-block text-[11px] text-[#A67C26] mt-0.5">
            غزل شماره {toPersianDigits(poem.ghazalNumber)}
          </span>
        </div>

        <div className="relative z-10 my-auto px-3 text-center flex flex-col items-center gap-4">
          <svg
            viewBox="0 0 40 24"
            className="w-8 h-5 text-[#9B1B30]/75"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            aria-hidden="true"
          >
            <path d="M4 12h10l6-6 6 6h10" />
            <circle cx="20" cy="16" r="2" fill="currentColor" />
          </svg>

          <div className="space-y-2.5">
            <p className="text-[17px] sm:text-lg font-bold text-[#1F1A17] leading-8">
              {poem.firstHemistich}
            </p>
            <p className="text-[17px] sm:text-lg font-bold text-[#9B1B30] leading-8">
              {poem.secondHemistich}
            </p>
          </div>

          <div className="w-12 h-px bg-[#A67C26]/40 my-1" />

          <p className="text-xs text-[#5C534A] leading-6 max-w-[240px]">
            {poem.interpretation}
          </p>

          {customWish.trim().length > 0 && (
            <div className="mt-2 rounded-lg border border-[#A67C26]/30 bg-[#F2EADF] px-3.5 py-2 max-w-[240px]">
              <p className="text-[11px] text-[#9B1B30] font-medium">
                به نیت: {customWish.trim()}
              </p>
            </div>
          )}
        </div>

        <div className="relative z-10 text-center pb-3">
          <span className="text-[10px] text-[#5C534A]/80 tracking-wider">
            شب چله • زایش مهر و روشنایی
          </span>
        </div>
      </div>
    );
  }
);
