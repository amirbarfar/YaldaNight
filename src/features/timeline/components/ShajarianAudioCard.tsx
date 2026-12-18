"use client";

import { AnimatePresence, motion } from "framer-motion";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { useAudioShowcase } from "../hooks/useAudioShowcase";

export function ShajarianAudioCard() {
  const {
    items,
    activeIndex,
    activeItem,
    selectIndex,
    handlePointerDown,
    handlePointerUp,
  } = useAudioShowcase();

  return (
    <motion.div
      id="documentary"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
      className="scroll-mt-24 mt-28 sm:mt-36 max-w-3xl mx-auto"
    >
      <div className="text-center max-w-xl mx-auto mb-8 min-h-20 flex flex-col justify-center">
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

      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="relative rounded-2xl border border-gold/35 bg-surface p-2 sm:p-3 shadow-[0_20px_60px_rgba(31,26,23,0.1)]"
      >
        <div dir="ltr" className="relative w-full overflow-hidden rounded-xl bg-main">
          <div
            style={{
              transform:
                activeIndex === 0
                  ? "translate3d(0%, 0, 0)"
                  : "translate3d(-50%, 0, 0)",
            }}
            className="flex w-[200%] transition-transform duration-700 ease-out"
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
          </div>
        </div>

        <div className="mt-3 px-1 flex items-center justify-between gap-3">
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

          {activeItem.externalUrl && (
            <a
              href={activeItem.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-medium text-ruby hover:text-gold transition-colors"
            >
              {activeItem.externalLabel}
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
