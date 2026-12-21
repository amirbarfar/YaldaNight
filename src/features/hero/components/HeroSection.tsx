"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLenis } from "lenis/react";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { scrollToElementById } from "@/lib/scroll";
import { CelestialEmblem } from "./CelestialEmblem";
import { CountdownTimer } from "./CountdownTimer";
import { HeroSideOrnaments } from "./HeroSideOrnaments";

const FLOATING_STARS = [
  { top: "14%", right: "12%", size: 3, delay: 0 },
  { top: "22%", right: "82%", size: 2, delay: 0.8 },
  { top: "38%", right: "18%", size: 2, delay: 1.4 },
  { top: "64%", right: "85%", size: 3, delay: 0.4 },
  { top: "76%", right: "14%", size: 2.5, delay: 1.9 },
  { top: "82%", right: "72%", size: 2, delay: 1.1 },
  { top: "18%", right: "48%", size: 2, delay: 2.2 },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lenis = useLenis();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const handleScrollToNarrative = () => {
    scrollToElementById("timeline", lenis, 1.2);
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center px-5 sm:px-6 pt-20 pb-20 sm:pt-24 sm:pb-20 overflow-hidden"
    >
      <HeroSideOrnaments scrollYProgress={scrollYProgress} />
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {FLOATING_STARS.map((star, idx) => (
          <motion.span
            key={idx}
            style={{
              top: star.top,
              right: star.right,
              width: star.size,
              height: star.size,
            }}
            animate={{
              opacity: [0.15, 0.85, 0.15],
              scale: [0.9, 1.3, 0.9],
            }}
            transition={{
              duration: 3.6 + (idx % 3),
              repeat: Infinity,
              delay: star.delay,
              ease: "easeInOut",
            }}
            className={`absolute rounded-full ${
              idx % 2 === 0 ? "bg-gold" : "bg-ruby/70"
            }`}
          />
        ))}
      </div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 max-w-2xl mx-auto text-center flex flex-col items-center"
      >
        <motion.p
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="font-display text-sm sm:text-lg text-ruby mb-4 sm:mb-6"
        >
          سی‌ام آذر — گاه‌شماری کهن ایران
        </motion.p>

        <CelestialEmblem scrollYProgress={scrollYProgress} />

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease: EASE_OUT_EXPO }}
          className="font-nastaliq text-6xl sm:text-8xl md:text-9xl font-normal text-primary leading-[1.45] sm:leading-[1.5] pt-1 sm:pt-2 mb-2 sm:mb-3"
        >
          شب یلدا
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.25 }}
          className="text-sm sm:text-lg text-secondary max-w-xs sm:max-w-md leading-relaxed mb-7 sm:mb-10"
        >
          بلندترین شب سال، تولد دوباره مهر و روشنایی
        </motion.p>

        <div className="mb-8 sm:mb-12">
          <CountdownTimer />
        </div>

        <motion.button
          type="button"
          onClick={handleScrollToNarrative}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          whileHover={{ y: 2 }}
          whileTap={{ scale: 0.97 }}
          className="group inline-flex items-center gap-3 border-b-2 border-ruby/50 pb-2 text-sm sm:text-base font-medium text-primary transition-colors hover:border-ruby hover:text-ruby cursor-pointer"
        >
          <span>شروع روایت</span>
          <motion.svg
            viewBox="0 0 24 24"
            className="w-4 h-4 text-ruby"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={{ y: [0, 3, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden="true"
          >
            <path d="M12 5v14" />
            <path d="m18 13-6 6-6-6" />
          </motion.svg>
        </motion.button>
      </motion.div>
    </section>
  );
}
