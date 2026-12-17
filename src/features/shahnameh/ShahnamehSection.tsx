"use client";

import { useState } from "react";
import { AnimatePresence, motion, PanInfo } from "framer-motion";
import { SHAHNAMEH_TALES } from "@/data/shahnameh";
import { toPersianDigits } from "@/lib/persian";
import { StoryIllustration } from "./StoryIllustration";

const PAGE_VARIANTS = {
  enter: (direction: number) => ({
    opacity: 0,
    rotateY: direction > 0 ? -28 : 28,
    x: direction > 0 ? -40 : 40,
    scale: 0.96,
  }),
  center: {
    opacity: 1,
    rotateY: 0,
    x: 0,
    scale: 1,
  },
  exit: (direction: number) => ({
    opacity: 0,
    rotateY: direction > 0 ? 28 : -28,
    x: direction > 0 ? 40 : -40,
    scale: 0.96,
  }),
};

export function ShahnamehSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [direction, setDirection] = useState(1);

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
    const swipeThreshold = 60;
    const velocityThreshold = 350;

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

      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-10">
        {SHAHNAMEH_TALES.map((tale, index) => {
          const isActive = index === selectedIndex;
          return (
            <button
              key={tale.id}
              type="button"
              onClick={() => turnPage(index)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                isActive
                  ? "bg-ruby text-[#FAF6EE] shadow-sm"
                  : "border border-gold-subtle text-secondary hover:text-primary hover:border-gold"
              }`}
            >
              {toPersianDigits(index + 1)}. {tale.title}
            </button>
          );
        })}
      </div>

      <div className="relative [perspective:2000px]">
        <div
          className="hidden sm:block absolute -bottom-2 inset-x-3 h-6 rounded-b-2xl border border-gold/25 bg-surface/70 -z-10"
          aria-hidden="true"
        />
        <div
          className="hidden sm:block absolute -bottom-4 inset-x-6 h-6 rounded-b-2xl border border-gold/20 bg-surface/40 -z-20"
          aria-hidden="true"
        />

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={activeTale.id}
            custom={direction}
            variants={PAGE_VARIANTS}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.28}
            onDragEnd={handleDragEnd}
            whileDrag={{ scale: 0.985, cursor: "grabbing" }}
            className="relative grid grid-cols-1 lg:grid-cols-2 rounded-2xl border border-gold/45 bg-surface shadow-[0_26px_70px_rgba(31,26,23,0.14)] overflow-hidden [transform-style:preserve-3d] cursor-grab select-none"
          >
            <div
              className="hidden lg:block absolute top-0 left-1/2 -translate-x-1/2 w-5 h-12 bg-ruby z-20 shadow-md"
              style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%)" }}
              aria-hidden="true"
            />

            <div
              className="hidden lg:block absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 bg-gradient-to-r from-black/[0.03] via-black/[0.11] to-black/[0.03] pointer-events-none z-10"
              aria-hidden="true"
            />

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
    </section>
  );
}
