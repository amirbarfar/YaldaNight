"use client";

import { AnimatePresence, motion } from "framer-motion";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { useAmbientAudio } from "../hooks/useAmbientAudio";

export function AmbientToggle() {
  const { isPlaying, trackName, toggle, nextTrack } = useAmbientAudio();

  return (
    <motion.div
      data-ambient-toggle="true"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5, ease: EASE_OUT_EXPO }}
      className={`fixed bottom-3.5 right-3.5 sm:bottom-6 sm:right-6 max-w-[calc(100vw-1.75rem)] z-40 inline-flex items-center gap-1 sm:gap-1.5 rounded-full border p-1 sm:p-1.5 backdrop-blur-md transition-shadow duration-300 ${
        isPlaying
          ? "border-ruby/35 bg-main/95 shadow-[0_12px_32px_rgba(155,27,48,0.16)]"
          : "border-gold/40 bg-main/92 shadow-[0_10px_28px_rgba(31,26,23,0.1)] hover:border-gold/65"
      }`}
    >
      <button
        type="button"
        onClick={toggle}
        aria-label={isPlaying ? "قطع نوای محیطی" : "پخش نوای محیطی"}
        className="group inline-flex items-center gap-2 sm:gap-2.5 rounded-full pl-2 sm:pl-3 pr-1 py-0.5 text-right cursor-pointer focus:outline-none min-w-0"
      >
        <span
          className={`relative flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
            isPlaying
              ? "bg-ruby text-main shadow-[0_4px_12px_rgba(155,27,48,0.32)]"
              : "bg-surface border border-gold/40 text-ruby group-hover:bg-ruby/10 group-hover:border-ruby/40"
          }`}
        >
          {isPlaying && (
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-1 rounded-full border border-dashed border-gold/55 pointer-events-none"
              aria-hidden="true"
            />
          )}

          {isPlaying ? (
            <span
              className="flex items-end gap-[2.5px] h-3.5"
              aria-hidden="true"
            >
              {[0.55, 1, 0.7, 0.9].map((_, idx) => (
                <motion.span
                  key={idx}
                  animate={{ height: ["4px", "13px", "5px", "11px", "4px"] }}
                  transition={{
                    duration: 1.05 + idx * 0.18,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="w-[2px] rounded-full bg-main"
                />
              ))}
            </span>
          ) : (
            <svg
              viewBox="0 0 16 16"
              className="w-3.5 h-3.5 -mr-0.5"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M4.5 3.1c0-.5.55-.8.98-.54l7.6 4.9a.64.64 0 0 1 0 1.08l-7.6 4.9a.64.64 0 0 1-.98-.54V3.1Z" />
            </svg>
          )}
        </span>

        <span className="flex flex-col leading-tight min-w-0">
          <AnimatePresence mode="wait">
            <motion.span
              key={isPlaying ? trackName : "idle"}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="text-[11px] sm:text-xs font-bold text-primary group-hover:text-ruby transition-colors truncate max-w-[125px] sm:max-w-[180px]"
            >
              {isPlaying ? trackName : "پخش نوای یلدا"}
            </motion.span>
          </AnimatePresence>
          <span className="text-[10px] text-secondary truncate max-w-[125px] sm:max-w-[180px]">
            {isPlaying ? "در حال پخش" : trackName}
          </span>
        </span>
      </button>

      <span className="h-5 w-px bg-gold/25 shrink-0" aria-hidden="true" />

      <button
        type="button"
        onClick={nextTrack}
        title="تعویض نوا"
        aria-label="تعویض نوا"
        className="inline-flex shrink-0 items-center gap-1 sm:gap-1.5 rounded-full bg-surface/85 border border-gold/25 px-2.5 sm:px-3 py-1.5 text-[10.5px] sm:text-[11px] font-medium text-gold hover:bg-ruby/10 hover:border-ruby/35 hover:text-ruby transition-all cursor-pointer"
      >
        <span>تعویض نوا</span>
        <svg
          viewBox="0 0 16 16"
          className="w-3 h-3 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9.5 3.5 5 8l4.5 4.5" />
          <path d="M4 3.5v9" />
        </svg>
      </button>
    </motion.div>
  );
}
