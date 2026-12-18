"use client";

import { motion } from "framer-motion";
import { TIMELINE_STATIONS } from "@/data/timeline";
import { toPersianDigits } from "@/lib/persian";
import { SOFREH_SYMBOLS } from "../services/timeline.service";

export function ChapterSofreh() {
  const station = TIMELINE_STATIONS[2];

  return (
    <motion.article
      id={`chapter-${station.id}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75 }}
      className="scroll-mt-24 max-w-5xl mx-auto text-center"
    >
      <span className="text-xs font-bold text-ruby">
        فصل {toPersianDigits(3)} — {station.era}
      </span>
      <h3 className="font-display text-2xl sm:text-4xl text-primary mt-2 mb-3 sm:mb-4">
        {station.title}
      </h3>
      <p className="text-[15px] sm:text-lg text-secondary leading-7 sm:leading-8 max-w-2xl mx-auto mb-8 sm:mb-12">
        سفره یلدا یک پذیرایی ساده نیست؛ هر خوراکیِ روی سفره، یک دعای قدیمی و
        شاعرانه برای گرما، برکت و سلامتی در دل زمستان است.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {SOFREH_SYMBOLS.map((sym, idx) => (
          <motion.div
            key={sym.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: idx * 0.1 }}
            whileHover={{ y: -4 }}
            className={`border-t-2 ${sym.accent} pt-5 sm:pt-6 text-center px-2`}
          >
            <h4 className="font-display text-xl sm:text-3xl mb-2 sm:mb-3">
              {sym.name}
            </h4>
            <p className="text-[13.5px] sm:text-sm text-secondary leading-7 sm:leading-8">
              {sym.meaning}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.article>
  );
}
