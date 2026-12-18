"use client";

import { forwardRef } from "react";
import { toPersianDigits } from "@/lib/persian";
import { getStoryTheme } from "../services/fal.service";
import { HafezPoem, StoryThemeId } from "../types/fal.types";

interface StoryCardPreviewProps {
  poem: HafezPoem;
  customWish: string;
  themeId: StoryThemeId;
}

function CornerOrnament({
  className,
  color,
}: {
  className: string;
  color: string;
}) {
  return (
    <svg
      viewBox="0 0 36 36"
      className={`w-7 h-7 ${className}`}
      style={{ color }}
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

export const StoryCardPreview = forwardRef<
  HTMLDivElement,
  StoryCardPreviewProps
>(function StoryCardPreview({ poem, customWish, themeId }, ref) {
  const theme = getStoryTheme(themeId);

  return (
    <div
      ref={ref}
      dir="rtl"
      style={{
        fontFamily:
          "var(--font-iranyekan), var(--font-vazirmatn), sans-serif",
        backgroundColor: theme.bg,
        color: theme.text,
        borderColor: theme.border,
      }}
      className="relative aspect-[9/16] w-full max-w-[300px] sm:max-w-[350px] mx-auto p-4 sm:p-5 flex flex-col justify-between overflow-hidden rounded-2xl border shadow-[0_24px_64px_rgba(31,26,23,0.18)] select-none transition-colors duration-300"
    >
      <div
        className="absolute inset-3 pointer-events-none rounded-xl border"
        style={{ borderColor: theme.border }}
      />

      <CornerOrnament
        className="absolute top-4 right-4"
        color={theme.gold}
      />
      <CornerOrnament
        className="absolute top-4 left-4 -scale-x-100"
        color={theme.gold}
      />
      <CornerOrnament
        className="absolute bottom-4 right-4 -scale-y-100"
        color={theme.gold}
      />
      <CornerOrnament
        className="absolute bottom-4 left-4 -scale-x-100 -scale-y-100"
        color={theme.gold}
      />

      <div className="relative z-10 text-center pt-5">
        <span
          className="inline-block text-[11px] font-bold mb-1"
          style={{ color: theme.accent }}
        >
          فال شب یلدا
        </span>
        <h4
          className="font-nastaliq text-2xl font-normal leading-relaxed"
          style={{ color: theme.text }}
        >
          دیوان حافظ شیرازی
        </h4>
        <span
          className="inline-block text-[11px] mt-0.5"
          style={{ color: theme.gold }}
        >
          غزل شماره {toPersianDigits(poem.ghazalNumber)}
        </span>
      </div>

      <div className="relative z-10 my-auto px-2 text-center flex flex-col items-center gap-4">
        <svg
          viewBox="0 0 48 48"
          className="w-9 h-9"
          style={{ color: theme.gold }}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          aria-hidden="true"
        >
          <circle
            cx="24"
            cy="24"
            r="14"
            strokeOpacity="0.45"
            strokeDasharray="3 4"
          />
          <path d="M24 6 L27 21 L42 24 L27 27 L24 42 L21 27 L6 24 L21 21 Z" />
          <circle cx="24" cy="24" r="3" fill={theme.accent} stroke="none" />
        </svg>

        <div className="space-y-1 px-1">
          <p
            className="font-nastaliq text-lg sm:text-2xl font-normal leading-[2.05] sm:leading-[2.15]"
            style={{ color: theme.text }}
          >
            {poem.firstHemistich}
          </p>
          <p
            className="font-nastaliq text-lg sm:text-2xl font-normal leading-[2.05] sm:leading-[2.15]"
            style={{ color: theme.accent }}
          >
            {poem.secondHemistich}
          </p>
        </div>

        <div
          className="w-12 h-px my-1"
          style={{ backgroundColor: theme.border }}
        />

        <p
          className="text-xs leading-6 max-w-[255px]"
          style={{ color: theme.muted }}
        >
          {poem.interpretation}
        </p>

        {customWish.trim().length > 0 && (
          <div
            className="mt-1 rounded-lg border px-3.5 py-2 max-w-[250px]"
            style={{
              backgroundColor: theme.surface,
              borderColor: theme.border,
            }}
          >
            <p
              className="text-[11px] font-medium"
              style={{ color: theme.accent }}
            >
              به نیت: {customWish.trim()}
            </p>
          </div>
        )}
      </div>

      <div className="relative z-10 text-center pb-3">
        <span className="text-[10px]" style={{ color: theme.muted }}>
          شب چله — زایش مهر و روشنایی
        </span>
      </div>
    </div>
  );
});
