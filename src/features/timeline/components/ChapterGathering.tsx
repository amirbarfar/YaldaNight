"use client";

import { motion } from "framer-motion";
import { TIMELINE_STATIONS } from "@/data/timeline";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { toPersianDigits } from "@/lib/persian";
import { GATHERING_PILLARS } from "../services/timeline.service";

export function ChapterGathering() {
  const station = TIMELINE_STATIONS[3];

  return (
    <motion.article
      id={`chapter-${station.id}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
      className="scroll-mt-24 max-w-4xl mx-auto w-full"
    >
      <div className="relative rounded-t-[140px] sm:rounded-t-[200px] rounded-b-3xl border border-gold/35 bg-surface/60 pt-16 sm:pt-20 pb-10 sm:pb-12 px-6 sm:px-14 text-center shadow-[0_18px_50px_rgba(31,26,23,0.06)] overflow-hidden">
        <div
          className="absolute inset-3 sm:inset-4 rounded-t-[130px] sm:rounded-t-[188px] rounded-b-2xl border border-gold/15 pointer-events-none"
          aria-hidden="true"
        />

        <div
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-64 h-40 bg-gold/10 blur-3xl rounded-full"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-2xl mx-auto">
          <div
            className="relative w-16 h-16 mx-auto mb-5 flex items-center justify-center"
            aria-hidden="true"
          >
            <motion.svg
              viewBox="0 0 40 48"
              className="w-11 h-14"
              fill="none"
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <path
                d="M20 4c6 10 10 17 10 24a10 10 0 0 1-20 0c0-7 4-14 10-24Z"
                fill="var(--accent-gold)"
                fillOpacity="0.2"
                stroke="var(--accent-gold)"
                strokeWidth="1.5"
              />
              <path
                d="M20 16c3 5 5 9 5 13a5 5 0 0 1-10 0c0-4 2-8 5-13Z"
                fill="var(--accent-ruby)"
              />
            </motion.svg>
          </div>

          <span className="text-xs font-bold text-gold block mb-2">
            فصل {toPersianDigits(4)} — {station.era}
          </span>
          <h3 className="font-display text-3xl sm:text-4xl text-primary mb-5">
            {station.title}
          </h3>
          <div className="space-y-4 text-base sm:text-lg text-primary/90 leading-9 mb-8">
            <p>
              در شب یلدا، خانه‌ها پناهگاه نور و همبستگی می‌شدند. خانواده‌ها از
              پیر و جوان گردِ کرسی گرم می‌نشستند و چراغ‌ها را تا سپیده‌دم روشن
              نگه می‌داشتند تا خورشید را در نبرد با تاریکی تنها نگذارند.
            </p>
            <p className="text-sm sm:text-base text-secondary leading-8">
              این شب‌نشینی تنها گذراندنِ زمان نبود؛ آیینی برای گره‌زدنِ حافظهٔ
              جمعی، قصه و امید به طلوعِ صبحِ تازه بود.
            </p>
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-7 border-t border-gold/25 text-center">
          {GATHERING_PILLARS.map((pillar) => (
            <div key={pillar.title} className="space-y-1.5 px-2">
              <h4 className="font-display text-xl sm:text-2xl text-ruby">
                {pillar.title}
              </h4>
              <p className="text-xs sm:text-sm text-secondary leading-7">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>

        <p className="relative z-10 text-xs sm:text-sm font-medium text-gold mt-7">
          {station.highlight}
        </p>
      </div>
    </motion.article>
  );
}
