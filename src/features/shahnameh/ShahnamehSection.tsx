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
      className="scroll-mt-16 py-24 sm:py-32 px-5 sm:px-8 max-w-6xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gold-subtle pb-8 mb-14"
      >
        <div>
          <span className="block text-xs font-medium text-gold mb-2">
            آیین قصه‌گویی بزرگان گرد کرسی
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-primary tracking-tight">
            شاهنامه‌خوانی شب چله
          </h2>
        </div>
        <p className="text-sm text-secondary max-w-md leading-relaxed">
          در شب یلدا، پدربزرگ‌ها و مادربزرگ‌ها کتابِ شاهنامه فردوسی را می‌گشودند
          تا قصهٔ پهلوانی، خرد و پیروزیِ نور را سینه به سینه به نسل تازه
          بسپارند.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-4 flex flex-col gap-3">
          {SHAHNAMEH_TALES.map((tale, index) => {
            const isActive = index === selectedIndex;
            return (
              <button
                key={tale.id}
                type="button"
                onClick={() => setSelectedIndex(index)}
                className={`text-right rounded-2xl border p-5 transition-all cursor-pointer ${
                  isActive
                    ? "border-ruby/50 bg-surface shadow-[0_12px_30px_rgba(155,27,48,0.08)]"
                    : "border-gold-subtle bg-transparent hover:bg-surface/60"
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span
                    className={`text-xs font-bold tabular-nums ${
                      isActive ? "text-ruby" : "text-gold"
                    }`}
                  >
                    حکایت {toPersianDigits(index + 1)}
                  </span>
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-ruby" />
                  )}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-primary">
                  {tale.title}
                </h3>
                <p className="text-xs text-secondary mt-1">{tale.subtitle}</p>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.article
              key={activeTale.id}
              initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-3xl border border-gold-subtle bg-surface p-7 sm:p-10 shadow-[0_16px_48px_rgba(31,26,23,0.06)]"
            >
              <div className="flex items-center justify-between gap-4 mb-6 pb-6 border-b border-gold-subtle">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-primary mb-1">
                    {activeTale.title}
                  </h3>
                  <p className="text-sm text-gold font-medium">
                    {activeTale.subtitle}
                  </p>
                </div>

                <svg
                  viewBox="0 0 48 48"
                  className="w-11 h-11 text-gold shrink-0 hidden sm:block"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M8 34h32" />
                  <path d="M10 34l4-16 10 8 10-8 4 16" />
                  <circle cx="24" cy="12" r="2" fill="var(--accent-ruby)" stroke="none" />
                </svg>
              </div>

              <div className="mb-7 rounded-2xl bg-main/70 border border-gold-subtle px-5 py-4 text-center">
                <p className="text-base sm:text-lg font-bold text-primary leading-9">
                  {activeTale.coupletFirst}
                </p>
                <p className="text-base sm:text-lg font-bold text-ruby leading-9">
                  {activeTale.coupletSecond}
                </p>
                <span className="block text-[11px] text-secondary mt-1.5">
                  حکیم ابوالقاسم فردوسی
                </span>
              </div>

              <p className="text-base text-primary/90 leading-9 mb-6">
                {activeTale.story}
              </p>

              <p className="border-r-2 border-ruby pr-4 text-sm font-medium text-secondary leading-relaxed">
                {activeTale.moral}
              </p>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
