"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { toPersianDigits } from "@/lib/persian";

const YALDA_BLESSINGS = [
  "باشد که از فردا، روشناییِ روزهایت لحظه‌به‌لحظه بلندتر و دلت آرام‌تر شود.",
  "سفرهٔ زندگی‌ات همیشه به گرمایِ کرسی، سرخیِ انار و شیرینیِ جمع عزیزان باد.",
  "هر شبِ تاریک و بلندی که پشت سر می‌گذاری، آغازِ طلوعِ مهری تازه در راه است.",
  "امشب به یاد هر کسی که دوستش داری، شمعی از امید در دلت روشن نگه دار.",
  "پاییز را با لبخند بدرقه کن؛ زمستان با تو و مهرِ تو گرم‌ترین فصلِ سال است.",
];

const SPARK_POSITIONS = [
  { x: -110, delay: 0 },
  { x: -65, delay: 0.15 },
  { x: -25, delay: 0.08 },
  { x: 25, delay: 0.2 },
  { x: 70, delay: 0.1 },
  { x: 115, delay: 0.25 },
];

export function FooterSection() {
  const [litCount, setLitCount] = useState(0);
  const [blessingIndex, setBlessingIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const isLit = litCount > 0;

  const handleLightLantern = () => {
    setLitCount((prev) => prev + 1);
    setBlessingIndex((prev) => (prev + 1) % YALDA_BLESSINGS.length);
  };

  const handleShareOrCopy = async () => {
    const url = window.location.href;
    const shareText =
      "این روایت تعاملی از شب یلدا، کتاب قصه‌های شاهنامه و فال حافظ را ببین — خیلی باحاله!";
    if (navigator.share) {
      try {
        await navigator.share({
          title: "شب یلدا | آیین مهر و روشنایی",
          text: shareText,
          url,
        });
        return;
      } catch {
      }
    }

    try {
      await navigator.clipboard.writeText(`${shareText}\n${url}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 3200);
    } catch {
    }
  };

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative mt-24 pt-20 pb-14 px-5 sm:px-8 overflow-hidden">
      <svg
        viewBox="0 0 1200 90"
        className="w-full max-w-6xl mx-auto h-12 sm:h-16 mb-10 overflow-visible"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 88 Q600 0 1200 88"
          stroke="var(--accent-gold)"
          strokeWidth="1.2"
          strokeOpacity="0.45"
        />
      </svg>

      <div className="max-w-3xl mx-auto text-center relative">
        <div className="relative inline-flex flex-col items-center mb-8">
          <AnimatePresence>
            {isLit &&
              SPARK_POSITIONS.map((spark, idx) => (
                <motion.span
                  key={`${litCount}-${idx}`}
                  initial={{ opacity: 0.9, y: 0, x: 0, scale: 1 }}
                  animate={{ opacity: 0, y: -95, x: spark.x, scale: 0.3 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: 1.3,
                    delay: spark.delay,
                    ease: "easeOut",
                  }}
                  className={`pointer-events-none absolute top-4 w-2 h-2 rounded-full ${
                    idx % 2 === 0 ? "bg-ruby" : "bg-gold"
                  }`}
                />
              ))}
          </AnimatePresence>

          <motion.button
            type="button"
            onClick={handleLightLantern}
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.94 }}
            className="group relative flex flex-col items-center gap-3 cursor-pointer focus:outline-none"
            aria-label="روشن کردن چراغ سپیده‌دم یلدا"
          >
            <div className="relative flex items-center justify-center w-20 h-20 rounded-full border border-gold/45 bg-surface shadow-[0_12px_36px_rgba(31,26,23,0.08)]">
              {isLit && (
                <motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: [1, 1.35, 1.1], opacity: [0.35, 0.15, 0.3] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 rounded-full bg-gold blur-md"
                />
              )}
              <svg viewBox="0 0 40 48" className="relative z-10 w-8 h-10" fill="none">
                <motion.path
                  d="M20 4c6 10 10 17 10 24a10 10 0 0 1-20 0c0-7 4-14 10-24Z"
                  fill={isLit ? "var(--accent-gold)" : "transparent"}
                  fillOpacity={isLit ? 0.35 : 0}
                  stroke="var(--accent-gold)"
                  strokeWidth="1.7"
                  animate={isLit ? { scale: [1, 1.08, 1] } : {}}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <path
                  d="M20 16c3 5 5 9 5 13a5 5 0 0 1-10 0c0-4 2-8 5-13Z"
                  fill={isLit ? "var(--accent-ruby)" : "var(--accent-gold)"}
                  fillOpacity={isLit ? 1 : 0.45}
                />
              </svg>
            </div>

            <span className="text-xs font-bold text-ruby">
              {isLit
                ? `چراغ سپیده روشن شد (${toPersianDigits(litCount)}) • دوباره بزنید`
                : "برای بدرقهٔ شب، چراغِ سپیده را روشن کن"}
            </span>
          </motion.button>
        </div>

        <h2 className="font-display text-4xl sm:text-5xl text-primary mb-4">
          یلدایتان روشن و پربرکت
        </h2>

        <AnimatePresence mode="wait">
          <motion.p
            key={isLit ? blessingIndex : "default"}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.4 }}
            className="text-base sm:text-lg text-secondary leading-9 max-w-xl mx-auto mb-10"
          >
            {isLit
              ? YALDA_BLESSINGS[blessingIndex]
              : "هر شبِ تاریک و بلند، سرانجام به سپیدهٔ مهر می‌رسد. این یادگارِ کهن ایرانی را با عزیزانتان شریک شوید."}
          </motion.p>
        </AnimatePresence>

        <div className="flex flex-wrap items-center justify-center gap-5 mb-14">
          <motion.button
            type="button"
            onClick={handleShareOrCopy}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="rounded-full bg-ruby px-8 py-3.5 text-sm font-bold text-[#FAF6EE] shadow-[0_12px_28px_rgba(155,27,48,0.24)] hover:bg-ruby/90 transition-colors cursor-pointer"
          >
            ارسال دعوت‌نامه یلدا برای دوستان
          </motion.button>

          <button
            type="button"
            onClick={handleScrollTop}
            className="text-xs sm:text-sm font-medium text-secondary hover:text-primary border-b border-gold-subtle pb-0.5 transition-colors cursor-pointer"
          >
            بازگشت به آغاز شب ↑
          </button>
        </div>

        <AnimatePresence>
          {copied && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-xs font-bold text-ruby mb-8"
            >
              دعوت‌نامه و لینک کپی شد — برای دوستانتان بفرستید ✓
            </motion.p>
          )}
        </AnimatePresence>

        <div className="pt-8 border-t border-gold-subtle/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-secondary">
          <span>میراث فرهنگی شب چله</span>
          <span>ساخته‌شده با عشق به فرهنگ و ادبیات ایران</span>
        </div>
      </div>
    </footer>
  );
}
