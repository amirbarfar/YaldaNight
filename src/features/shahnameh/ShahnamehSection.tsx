"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SHAHNAMEH_TALES } from "@/data/shahnameh";
import { toPersianDigits } from "@/lib/persian";

export function ShahnamehSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeTale = SHAHNAMEH_TALES[selectedIndex];

  return (
    <section
      id="shahnameh"
      className="scroll-mt-16 py-24 sm:py-32 px-5 sm:px-8 max-w-4xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7 }}
        className="text-center max-w-2xl mx-auto mb-12"
      >
        <h2 className="text-3xl sm:text-5xl font-black text-primary tracking-tight mb-3">
          قصه‌گویی و شاهنامه‌خوانیِ کرسی
        </h2>
        <p className="text-sm sm:text-base text-secondary leading-relaxed">
          در شب یلدا، پدربزرگ‌ها و مادربزرگ‌ها شاهنامه را می‌گشودند تا قصهٔ
          پهلوانی، خرد و پیروزیِ نور را سینه به سینه به نسل تازه بسپارند.
        </p>
      </motion.div>

      <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 border-b border-gold-subtle pb-4 mb-12">
        {SHAHNAMEH_TALES.map((tale, index) => {
          const isActive = index === selectedIndex;
          return (
            <button
              key={tale.id}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className={`relative pb-2 text-sm sm:text-base font-bold transition-colors cursor-pointer ${
                isActive ? "text-ruby" : "text-secondary hover:text-primary"
              }`}
            >
              <span className="ml-2 text-xs text-gold tabular-nums">
                {toPersianDigits(index + 1)}.
              </span>
              <span>{tale.title}</span>
              {isActive && (
                <motion.span
                  layoutId="shahnamehActiveLine"
                  transition={{ type: "spring", stiffness: 280, damping: 26 }}
                  className="absolute bottom-0 right-0 left-0 h-0.5 bg-ruby"
                />
              )}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.article
          key={activeTale.id}
          initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="text-xs sm:text-sm font-medium text-gold mb-6">
            {activeTale.subtitle}
          </p>

          <div className="py-6 border-y border-gold-subtle mb-8">
            <p className="font-display text-2xl sm:text-3xl text-primary leading-relaxed">
              {activeTale.coupletFirst}
            </p>
            <p className="font-display text-2xl sm:text-3xl text-ruby leading-relaxed mt-1">
              {activeTale.coupletSecond}
            </p>
            <span className="block text-[11px] text-secondary mt-3">
              حکیم ابوالقاسم فردوسی
            </span>
          </div>

          <p className="text-base sm:text-lg text-primary/90 leading-9 text-right mb-8">
            {activeTale.story}
          </p>

          <p className="inline-block border-r-2 border-ruby pr-4 text-sm font-medium text-secondary text-right">
            {activeTale.moral}
          </p>
        </motion.article>
      </AnimatePresence>
    </section>
  );
}
