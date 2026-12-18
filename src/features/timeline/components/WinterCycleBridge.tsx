"use client";

import { AnimatePresence, motion } from "framer-motion";
import { toPersianDigits } from "@/lib/persian";
import { useWinterCycle } from "../hooks/useWinterCycle";

export function WinterCycleBridge() {
  const { milestones, selectedIdx, setSelectedIdx, active } = useWinterCycle();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65 }}
      className="my-2 sm:my-10 py-6 sm:py-12 px-3 sm:px-8 max-w-4xl mx-auto w-full text-center border-y border-gold/25"
    >
      <span className="block text-[11px] sm:text-xs font-bold text-gold mb-5 sm:mb-6">
        گذرگاهِ آفتاب در زمستان ایرانی — روی هر منزل بزنید
      </span>

      <div className="relative grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 items-start">
        <div
          className="hidden sm:block absolute top-3.5 inset-x-12 h-px bg-gold/30 pointer-events-none"
          aria-hidden="true"
        />

        {milestones.map((item, idx) => {
          const isActive = idx === selectedIdx;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className="group relative z-10 flex flex-col items-center gap-2 cursor-pointer focus:outline-none"
            >
              <span
                className={`w-7 h-7 rounded-full border flex items-center justify-center text-xs font-bold transition-all ${
                  isActive
                    ? "bg-ruby border-ruby text-main scale-110 shadow-[0_6px_16px_rgba(155,27,48,0.28)]"
                    : "bg-main border-gold/50 text-gold group-hover:border-ruby group-hover:text-ruby"
                }`}
              >
                {toPersianDigits(idx + 1)}
              </span>
              <span
                className={`text-xs sm:text-sm font-bold transition-colors ${
                  isActive ? "text-ruby" : "text-primary group-hover:text-ruby"
                }`}
              >
                {item.title}
              </span>
              <span className="text-[11px] text-secondary">{item.date}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.p
          key={active.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.25 }}
          className="mt-6 text-xs sm:text-sm text-primary/85 leading-7 max-w-xl mx-auto"
        >
          <span className="font-bold text-ruby ml-1.5">{active.title}:</span>
          <span>{active.note}</span>
        </motion.p>
      </AnimatePresence>
    </motion.div>
  );
}
