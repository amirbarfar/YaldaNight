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
      className="h-full w-full bg-surface p-4 sm:p-8 lg:p-9 flex flex-col justify-between relative select-none"
    >
      <div className="absolute inset-2.5 sm:inset-4 border border-gold/20 rounded-xl pointer-events-none" />

      <div className="relative z-10 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-3 text-[11px] sm:text-xs text-gold font-bold mb-2 sm:mb-3">
          <span>{tale.storyLabel}</span>
          <span className="tabular-nums shrink-0">
            برگ {toPersianDigits(index + 1)} از {toPersianDigits(total)}
          </span>
        </div>

        <h3 className="font-display text-lg sm:text-2xl lg:text-[25px] text-primary mb-1 sm:mb-1.5 leading-snug">
          {tale.title}
        </h3>
        <p className="text-[11.5px] sm:text-[13px] font-medium text-ruby mb-2.5 sm:mb-3 leading-relaxed lg:min-h-[2.6rem]">
          {tale.subtitle}
        </p>

        <div className="my-auto space-y-1.5 sm:space-y-2 py-1 sm:py-2">
          {tale.verses.map((couplet, idx) => (
            <div
              key={idx}
              className="font-nastaliq font-normal grid grid-cols-2 items-baseline gap-x-2 sm:gap-x-4 lg:gap-x-5 border-b border-gold/10 pb-1.5 sm:pb-2 last:border-b-0 last:pb-0 text-[14px] sm:text-[18px] lg:text-[19px] text-primary leading-[1.9] sm:leading-[2]"
            >
              <span className="text-center lg:whitespace-nowrap">
                {couplet.first}
              </span>
              <span className="text-center text-primary/90 lg:whitespace-nowrap">
                {couplet.second}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between gap-2 pt-2.5 sm:pt-3 mt-2.5 sm:mt-3 border-t border-gold-subtle text-[10.5px] sm:text-[11px] text-secondary">
        <span>{tale.sourceLabel}</span>
        <span aria-hidden="true" className="text-gold/75">
          ✦
        </span>
      </div>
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
      className="h-full w-full bg-[#F6EFE2] p-4 sm:p-8 lg:p-9 flex flex-col items-center justify-between text-center relative select-none"
    >
      <div className="absolute inset-2.5 sm:inset-4 border border-gold/20 rounded-xl pointer-events-none" />

      <div className="relative z-10 my-auto py-1 sm:py-2 w-full">
        <div className="mb-3.5 sm:mb-6 rounded-t-[90px] sm:rounded-t-[120px] border border-gold/30 bg-main/80 p-3.5 sm:p-6 inline-block">
          <StoryIllustration key={tale.artKey} artKey={tale.artKey} />
        </div>

        <div className="max-w-sm mx-auto px-1">
          <p className="font-nastaliq text-xl sm:text-[26px] font-normal text-primary leading-[1.95] sm:leading-[2.05]">
            {tale.coupletFirst}
          </p>
          <p className="font-nastaliq text-xl sm:text-[26px] font-normal text-ruby leading-[1.95] sm:leading-[2.05] mt-0.5 sm:mt-1">
            {tale.coupletSecond}
          </p>
          <span className="block text-[10.5px] sm:text-[11px] text-secondary mt-1.5 sm:mt-2">
            {tale.sourceLabel}
          </span>
        </div>
      </div>

      <div className="relative z-10 w-full flex items-center justify-between pt-3 sm:pt-4 border-t border-gold-subtle mt-2.5 sm:mt-3">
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
