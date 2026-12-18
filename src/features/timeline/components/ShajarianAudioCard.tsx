"use client";

import { AnimatePresence, motion } from "framer-motion";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { toPersianDigits } from "@/lib/persian";
import { useAudioShowcase } from "../hooks/useAudioShowcase";

export function ShajarianAudioCard() {
  const {
    items,
    activeIndex,
    activeItem,
    secondsLeft,
    totalSeconds,
    isAutoEnabled,
    isPaused,
    selectIndex,
    toggleAuto,
    setIsInteracting,
    handlePointerDown,
    handlePointerUp,
  } = useAudioShowcase();

  const progressPct = ((totalSeconds - secondsLeft) / totalSeconds) * 100;

  return (
    <motion.div
      id="documentary"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
      onMouseEnter={() => setIsInteracting(true)}
      onMouseLeave={() => setIsInteracting(false)}
      className="scroll-mt-24 mt-28 sm:mt-36 max-w-3xl mx-auto"
    >
      <div className="text-center max-w-xl mx-auto mb-6 min-h-24 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeItem.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
          >
            <h3 className="font-display text-3xl sm:text-4xl text-primary mb-2">
              {activeItem.title}
            </h3>
            <p className="text-xs sm:text-sm text-secondary leading-relaxed">
              {activeItem.subtitle}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 px-1">
        <div
          className="inline-flex items-center rounded-full bg-surface border border-gold/30 p-1 gap-1"
          role="tablist"
          aria-label="انتخاب نوای یلدا"
        >
          {items.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => selectIndex(idx)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? "bg-ruby text-main shadow-sm"
                    : "text-secondary hover:text-primary"
                }`}
              >
                {item.tabLabel}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 text-[11px] sm:text-xs">
          <span className="text-secondary tabular-nums">
            {isPaused
              ? isAutoEnabled
                ? "مکث موقت هنگام مشاهده"
                : "تعویض خودکار متوقف شد"
              : `جابه‌جایی تا ${toPersianDigits(secondsLeft)} ثانیه`}
          </span>
          <button
            type="button"
            onClick={toggleAuto}
            className="rounded-full border border-gold/35 bg-surface px-2.5 py-1 font-medium text-gold hover:border-ruby/45 hover:text-ruby transition-colors cursor-pointer"
          >
            {isAutoEnabled ? "توقف تایمر" : "ادامه تایمر"}
          </button>
        </div>
      </div>

      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="relative rounded-2xl border border-gold/35 bg-surface p-2 sm:p-3 shadow-[0_20px_60px_rgba(31,26,23,0.1)]"
      >
        <div className="relative h-1 w-full rounded-full bg-gold/15 overflow-hidden mb-2.5">
          <motion.div
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.35, ease: "linear" }}
            className="h-full bg-gradient-to-l from-ruby to-gold"
          />
        </div>

        <div dir="ltr" className="relative w-full overflow-hidden rounded-xl bg-main">
          <motion.div
            animate={{ x: activeIndex === 0 ? "0%" : "-50%" }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="flex w-[200%]"
          >
            {items.map((item) => (
              <div key={item.id} className="w-1/2 shrink-0">
                <iframe
                  title={item.iframeTitle}
                  width="100%"
                  height="185"
                  allow="autoplay"
                  loading="lazy"
                  src={item.embedUrl}
                  className="w-full border-0 block"
                />
              </div>
            ))}
          </motion.div>
        </div>

        <div className="mt-2.5 px-1 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => selectIndex(idx)}
                aria-label={item.tabLabel}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex
                    ? "w-6 bg-ruby"
                    : "w-2 bg-gold/35 hover:bg-gold/65"
                }`}
              />
            ))}
          </div>

          {activeItem.externalUrl ? (
            <a
              href={activeItem.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-medium text-ruby hover:text-gold transition-colors"
            >
              {activeItem.externalLabel}
            </a>
          ) : (
            <span className="text-[11px] text-secondary">
              برای جابه‌جایی می‌توانید سوایپ کنید
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
