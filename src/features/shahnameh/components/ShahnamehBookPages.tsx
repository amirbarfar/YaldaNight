"use client";

import { toPersianDigits } from "@/lib/persian";
import { ShahnamehTale } from "../types/shahnameh.types";
import { StoryIllustration } from "./StoryIllustration";

interface BookPageProps {
  tale: ShahnamehTale;
  index: number;
  total: number;
}

export function BookTextPage({ tale, index, total }: BookPageProps) {
  return (
    <div
      dir="rtl"
      className="h-full w-full bg-surface p-7 sm:p-10 lg:p-11 flex flex-col justify-between relative select-none"
    >
      <div className="absolute inset-4 border border-gold/20 rounded-xl pointer-events-none" />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-3 text-xs text-gold font-bold mb-4">
          <span>
            {tale.storyLabel} • بخش {toPersianDigits(tale.pageInStory)} از{" "}
            {toPersianDigits(tale.totalStoryPages)}
          </span>
          <span className="tabular-nums shrink-0">
            برگ {toPersianDigits(index + 1)} از {toPersianDigits(total)}
          </span>
        </div>

        <h3 className="font-display text-xl sm:text-2xl lg:text-[28px] text-primary mb-2 leading-snug">
          {tale.title}
        </h3>
        <p className="text-xs sm:text-sm font-medium text-ruby mb-4">
          {tale.subtitle}
        </p>

        <div className="space-y-3 text-sm sm:text-[15px] text-primary/90 leading-7 sm:leading-[1.9] mb-5">
          {tale.paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </div>

      <p className="relative z-10 border-r-2 border-ruby pr-3.5 text-xs sm:text-sm font-medium text-secondary leading-relaxed">
        {tale.moral}
      </p>
    </div>
  );
}

export function BookArtPage({
  tale,
  index,
  total,
  onPrev,
  onNext,
}: BookPageProps & {
  onPrev?: () => void;
  onNext?: () => void;
}) {
  return (
    <div
      dir="rtl"
      className="h-full w-full bg-[#F6EFE2] p-7 sm:p-10 lg:p-11 flex flex-col items-center justify-between text-center relative select-none"
    >
      <div className="absolute inset-4 border border-gold/20 rounded-xl pointer-events-none" />

      <div className="relative z-10 my-auto py-2">
        <div className="mb-7 rounded-t-[120px] border border-gold/30 bg-main/80 p-5 sm:p-7 inline-block">
          <StoryIllustration artKey={tale.artKey} />
        </div>

        <div className="max-w-sm mx-auto">
          <p className="font-nastaliq text-2xl sm:text-[26px] font-normal text-primary leading-[2.1]">
            {tale.coupletFirst}
          </p>
          <p className="font-nastaliq text-2xl sm:text-[26px] font-normal text-ruby leading-[2.1] mt-1">
            {tale.coupletSecond}
          </p>
          <span className="block text-[11px] text-secondary mt-2">
            {tale.sourceLabel}
          </span>
        </div>
      </div>

      <div className="relative z-10 w-full flex items-center justify-between pt-5 border-t border-gold-subtle mt-4">
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={onPrev}
          disabled={index === 0 || !onPrev}
          className="text-xs sm:text-sm font-medium text-secondary hover:text-primary disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          ورق قبل
        </button>

        <span className="text-[11px] text-gold/85 hidden sm:inline">
          لبه صفحه را بکشید
        </span>

        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={onNext}
          disabled={index === total - 1 || !onNext}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-ruby hover:text-primary disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          <span>ورق بعد</span>
          <span aria-hidden="true">←</span>
        </button>
      </div>
    </div>
  );
}
