"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { ambientAudioService } from "../services/ambientAudio.service";

export function YaldaEntranceGate() {
  const [entered, setEntered] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    ambientAudioService.preload();
  }, []);

  useEffect(() => {
    if (entered) {
      document.body.style.overflow = "";
      lenis?.start();
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();

    return () => {
      document.body.style.overflow = previousOverflow;
      lenis?.start();
    };
  }, [entered, lenis]);

  const handleStart = () => {
    void ambientAudioService.start(true);
    setEntered(true);
  };

  return (
    <AnimatePresence>
      {!entered && (
        <motion.div
          dir="rtl"
          role="dialog"
          aria-modal="true"
          aria-label="ورود به تجربه شب یلدا"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          className="fixed inset-0 z-[60] bg-main/90 backdrop-blur-md flex items-center justify-center px-6 py-10"
        >
          <div
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(155,27,48,0.07)_0%,rgba(166,124,38,0.06)_38%,transparent_72%)] pointer-events-none"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
            className="relative z-10 max-w-xl w-full text-center flex flex-col items-center"
          >
            <svg
              viewBox="0 0 120 76"
              className="w-28 h-[72px] mb-5 overflow-visible"
              fill="none"
              aria-hidden="true"
            >
              <g transform="translate(42, 40)">
                <path
                  d="M-6 -20 L-3 -26 L0 -23 L3 -26 L6 -20"
                  stroke="var(--accent-gold)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle
                  cx="0"
                  cy="0"
                  r="20"
                  fill="var(--accent-ruby)"
                  fillOpacity="0.12"
                  stroke="var(--accent-ruby)"
                  strokeWidth="1.7"
                />
                <circle cx="-6" cy="-4" r="2" fill="var(--accent-ruby)" />
                <circle cx="5" cy="-3" r="1.8" fill="var(--accent-ruby)" />
                <circle cx="-2" cy="5" r="2" fill="var(--accent-ruby)" />
                <circle cx="7" cy="6" r="1.6" fill="var(--accent-gold)" />
                <circle cx="-8" cy="6" r="1.4" fill="var(--accent-gold)" />
              </g>

              <g transform="translate(80, 44) rotate(-14)">
                <path
                  d="M-22 -4 A22 22 0 0 0 22 -4 Z"
                  fill="var(--accent-ruby)"
                  fillOpacity="0.15"
                  stroke="var(--accent-ruby)"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <path
                  d="M-24 -4 A24 24 0 0 0 24 -4"
                  stroke="var(--accent-gold)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <circle cx="-7" cy="4" r="1.3" fill="var(--text-primary)" />
                <circle cx="0" cy="7" r="1.3" fill="var(--text-primary)" />
                <circle cx="7" cy="4" r="1.3" fill="var(--text-primary)" />
              </g>

              <motion.path
                d="M16 18 L18 22 L22 24 L18 26 L16 30 L14 26 L10 24 L14 22 Z"
                fill="var(--accent-gold)"
                animate={{ opacity: [0.45, 1, 0.45], scale: [0.9, 1.1, 0.9] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformOrigin: "16px 24px" }}
              />
            </svg>

            <h2 className="font-nastaliq text-6xl sm:text-7xl md:text-8xl font-normal text-primary leading-[1.5] mb-4">
              شب یلدا
            </h2>

            <p className="text-sm sm:text-base text-secondary leading-8 max-w-md text-balance mb-10">
              اینجا درازترین شب سال با نوای ساز ایرانی، نگارگری‌های کهن، قصه‌های
              شاهنامه و تفأل به حافظ جان می‌گیرد.
            </p>

            <motion.button
              type="button"
              onClick={handleStart}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="rounded-full bg-ruby px-10 py-3.5 text-sm sm:text-base font-bold text-main shadow-[0_14px_34px_rgba(155,27,48,0.28)] hover:bg-primary transition-colors cursor-pointer"
            >
              آغاز روایت شب یلدا
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
