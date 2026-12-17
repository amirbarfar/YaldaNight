"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  PanInfo,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { SHAHNAMEH_TALES } from "@/data/shahnameh";
import { toPersianDigits } from "@/lib/persian";
import { StoryIllustration } from "./StoryIllustration";

const SHORT_TITLES = [
  "کاوه آهنگر",
  "زال و سیمرغ",
  "هفت‌خوان رستم",
  "آرش کمانگیر",
  "سیاوش",
  "نوروز جمشید",
  "وفاداری رخش",
];

const SHEET_VARIANTS = {
  enter: (direction: number) => ({
    rotateY: direction > 0 ? 85 : -85,
    opacity: 0.25,
  }),
  center: {
    rotateY: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    rotateY: direction > 0 ? -85 : 85,
    opacity: 0.25,
  }),
};

export function ShahnamehSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const dragX = useMotionValue(0);
  const liveTiltY = useTransform(dragX, [-180, 0, 180], [-22, 0, 22]);

  const total = SHAHNAMEH_TALES.length;
  const activeTale = SHAHNAMEH_TALES[selectedIndex];

  const turnPage = (nextIndex: number) => {
    if (nextIndex === selectedIndex || nextIndex < 0 || nextIndex >= total) return;
    setDirection(nextIndex > selectedIndex ? 1 : -1);
    setSelectedIndex(nextIndex);
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    const swipeThreshold = 55;
    const velocityThreshold = 300;

    if (info.offset.x > swipeThreshold || info.velocity.x > velocityThreshold) {
      turnPage(selectedIndex + 1);
    } else if (
      info.offset.x < -swipeThreshold ||
      info.velocity.x < -velocityThreshold
    ) {
      turnPage(selectedIndex - 1);
    }
  };

  return (
    <section
      id="shahnameh"
      className="scroll-mt-16 py-24 sm:py-32 px-5 sm:px-8 max-w-5xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7 }}
        className="text-center max-w-2xl mx-auto mb-10"
      >
        <h2 className="font-display text-4xl sm:text-5xl text-primary mb-3">
          کتابِ قصه‌های شب چله
        </h2>
        <p className="text-sm sm:text-base text-secondary leading-relaxed">
          صفحه‌های کتاب را با دست بکشید و ورق بزنید؛ همان قصه‌هایی که بزرگان
          خانواده در شب یلدا گردِ کرسی می‌خواندند.
        </p>
      </motion.div>

      <nav
        aria-label="فهرست حکایت‌ها"
        className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 border-b border-gold-subtle pb-4 mb-10"
      >
        {SHAHNAMEH_TALES.map((tale, index) => {
          const isActive = index === selectedIndex;
          return (
            <button
              key={tale.id}
              type="button"
              onClick={() => turnPage(index)}
              className={`relative pb-1.5 text-xs sm:text-sm transition-colors cursor-pointer ${
                isActive
                  ? "text-ruby font-bold"
                  : "text-secondary hover:text-primary font-medium"
              }`}
            >
              <span className="ml-1 text-[11px] text-gold tabular-nums">
                {toPersianDigits(index + 1)}.
              </span>
              <span>{SHORT_TITLES[index] ?? tale.title}</span>
              {isActive && (
                <motion.span
                  layoutId="bookIndexUnderline"
                  transition={{ type: "spring", stiffness: 300, damping: 28 }}
                  className="absolute bottom-0 right-0 left-0 h-0.5 bg-ruby"
                />
              )}
            </button>
          );
        })}
      </nav>

      <div className="relative">
        <div
          className="hidden sm:block absolute -bottom-2 inset-x-3 h-6 rounded-b-2xl border border-gold/30 bg-surface/80 -z-10"
          aria-hidden="true"
        />
        <div
          className="hidden sm:block absolute -bottom-4 inset-x-6 h-6 rounded-b-2xl border border-gold/20 bg-surface/50 -z-20"
          aria-hidden="true"
        />

        <div className="relative rounded-2xl border-2 border-gold/45 bg-surface shadow-[0_26px_70px_rgba(31,26,23,0.14)] overflow-hidden [perspective:2200px]">
          <div
            className="hidden lg:block absolute top-0 left-1/2 -translate-x-1/2 w-5 h-12 bg-ruby z-30 shadow-md pointer-events-none"
            style={{
              clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%)",
            }}
            aria-hidden="true"
          />

          <div
            className="hidden lg:block absolute inset-y-0 left-1/2 -translate-x-1/2 w-10 bg-gradient-to-r from-black/[0.02] via-black/[0.12] to-black/[0.02] pointer-events-none z-20"
            aria-hidden="true"
          />

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeTale.id}
              custom={direction}
              variants={SHEET_VARIANTS}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.22}
              onDragEnd={handleDragEnd}
              style={{
                x: dragX,
                rotateY: liveTiltY,
                transformOrigin: "center center",
              }}
              whileDrag={{ cursor: "grabbing" }}
              className="grid grid-cols-1 lg:grid-cols-2 [transform-style:preserve-3d] cursor-grab select-none"
            >
              <div className="p-7 sm:p-10 lg:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-l border-gold-subtle relative">
                <div className="absolute inset-4 border border-gold/15 rounded-xl pointer-events-none" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between text-xs text-gold font-bold mb-4">
                    <span>فصل {toPersianDigits(selectedIndex + 1)}</span>
                    <span className="tabular-nums">
                      صفحه {toPersianDigits(selectedIndex + 1)} از{" "}
                      {toPersianDigits(total)}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-4xl text-primary mb-2">
                    {activeTale.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-ruby mb-6">
                    {activeTale.subtitle}
                  </p>

                  <div className="space-y-4 text-sm sm:text-base text-primary/90 leading-8 mb-6">
                    {activeTale.paragraphs.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                </div>

                <p className="relative z-10 border-r-2 border-ruby pr-3.5 text-xs sm:text-sm font-medium text-secondary leading-relaxed">
                  {activeTale.moral}
                </p>
              </div>

              <div className="p-7 sm:p-10 lg:p-12 bg-main/50 flex flex-col items-center justify-between text-center relative">
                <div className="absolute inset-4 border border-gold/15 rounded-xl pointer-events-none" />

                <div className="relative z-10 my-auto py-4">
                  <div className="mb-8 rounded-t-[120px] border border-gold/30 bg-main/75 p-6 sm:p-8 inline-block">
                    <StoryIllustration artKey={activeTale.artKey} />
                  </div>

                  <div className="max-w-sm mx-auto">
                    <p className="font-display text-xl sm:text-2xl text-primary leading-relaxed">
                      {activeTale.coupletFirst}
                    </p>
                    <p className="font-display text-xl sm:text-2xl text-ruby leading-relaxed mt-1">
                      {activeTale.coupletSecond}
                    </p>
                    <span className="block text-[11px] text-secondary mt-2">
                      حکیم ابوالقاسم فردوسی
                    </span>
                  </div>
                </div>

                <div className="relative z-10 w-full flex items-center justify-between pt-6 border-t border-gold-subtle mt-6">
                  <button
                    type="button"
                    onClick={() => turnPage(selectedIndex - 1)}
                    disabled={selectedIndex === 0}
                    className="text-xs sm:text-sm font-medium text-secondary hover:text-primary disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    ورق قبل
                  </button>

                  <span className="text-[11px] text-gold/80 hidden sm:inline">
                    برای ورق زدن صفحه را بکشید
                  </span>

                  <button
                    type="button"
                    onClick={() => turnPage(selectedIndex + 1)}
                    disabled={selectedIndex === total - 1}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-ruby hover:text-primary disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    <span>ورق بعد</span>
                    <span aria-hidden="true">←</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
