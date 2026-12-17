"use client";

import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import { CelestialEmblem } from "./CelestialEmblem";
import { CountdownTimer } from "./CountdownTimer";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const handleScrollToNarrative = () => {
    const timelineElement = document.getElementById("timeline");
    if (timelineElement) {
      timelineElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full opacity-20 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, var(--accent-ruby) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center">
        <motion.span
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-2 rounded-full border border-gold-subtle bg-surface/60 px-4 py-1.5 text-xs sm:text-sm text-gold mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-ruby" />
          سی‌ام آذر • آیین کهن ایرانی
        </motion.span>

        <CelestialEmblem scrollYProgress={scrollYProgress} />

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="font-display text-6xl sm:text-7xl md:text-8xl text-primary tracking-tight mb-5"
        >
          شب یلدا
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="text-base sm:text-xl text-secondary max-w-xl leading-relaxed mb-10"
        >
          بلندترین شب سال، تولد دوباره مهر و روشنایی
        </motion.p>

        <div className="mb-12">
          <CountdownTimer />
        </div>

        <motion.button
          type="button"
          onClick={handleScrollToNarrative}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className="group inline-flex items-center gap-3 rounded-full border border-gold/40 bg-surface px-7 py-3.5 text-sm sm:text-base font-medium text-primary transition-colors hover:border-gold hover:bg-ruby/20 cursor-pointer"
        >
          <span>شروع روایت</span>
          <svg
            viewBox="0 0 24 24"
            className="w-4 h-4 text-gold transition-transform duration-300 group-hover:translate-y-1"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 5v14" />
            <path d="m19 12-7 7-7-7" />
          </svg>
        </motion.button>
      </div>
    </section>
  );
}
