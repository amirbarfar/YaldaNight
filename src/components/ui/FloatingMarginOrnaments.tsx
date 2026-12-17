"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export function FloatingMarginOrnaments() {
  const { scrollYProgress } = useScroll();
  const driftUp = useTransform(scrollYProgress, [0, 1], [60, -140]);
  const driftDown = useTransform(scrollYProgress, [0, 1], [-40, 120]);
  const gentleRotate = useTransform(scrollYProgress, [0, 1], [-12, 18]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 hidden xl:block overflow-hidden"
      aria-hidden="true"
    >
      <motion.div
        style={{ y: driftUp }}
        className="absolute top-[42%] right-8 opacity-70"
      >
        <svg viewBox="0 0 70 110" className="w-14 h-24 overflow-visible" fill="none">
          <path
            d="M35 0 C32 24, 42 42, 34 66"
            stroke="var(--accent-gold)"
            strokeWidth="1.1"
            strokeOpacity="0.6"
          />
          <path
            d="M35 28 C48 24, 56 30, 58 38 C48 40, 40 36, 35 28 Z"
            stroke="var(--accent-gold)"
            strokeWidth="1"
            fill="var(--accent-gold)"
            fillOpacity="0.08"
          />
          <g transform="translate(34, 80)">
            <path d="M-4 -12 L-2 -16 L0 -14 L2 -16 L4 -12" stroke="var(--accent-gold)" strokeWidth="1" />
            <circle
              cx="0"
              cy="0"
              r="12"
              stroke="var(--accent-ruby)"
              strokeWidth="1.3"
              fill="var(--accent-ruby)"
              fillOpacity="0.06"
            />
            <circle cx="-3" cy="1" r="1.4" fill="var(--accent-ruby)" />
            <circle cx="3" cy="-2" r="1.3" fill="var(--accent-ruby)" />
          </g>
        </svg>
      </motion.div>

      <motion.div
        style={{ y: driftDown, rotate: gentleRotate }}
        className="absolute top-[55%] left-28 opacity-65"
      >
        <svg viewBox="0 0 60 60" className="w-12 h-12 overflow-visible" fill="none">
          <circle cx="30" cy="30" r="22" stroke="var(--accent-gold)" strokeWidth="0.9" strokeDasharray="3 4" />
          <path
            d="M30 14 L32.5 27.5 L46 30 L32.5 32.5 L30 46 L27.5 32.5 L14 30 L27.5 27.5 Z"
            stroke="var(--accent-ruby)"
            strokeWidth="1.2"
            fill="var(--accent-ruby)"
            fillOpacity="0.06"
          />
        </svg>
      </motion.div>

      <motion.div
        style={{ y: driftUp }}
        className="absolute top-[78%] right-10 opacity-65"
      >
        <svg viewBox="0 0 60 60" className="w-11 h-11 overflow-visible" fill="none">
          <path
            d="M32 12 A15 15 0 1 0 44 38 A12 12 0 1 1 32 12 Z"
            stroke="var(--accent-gold)"
            strokeWidth="1.3"
            fill="var(--accent-gold)"
            fillOpacity="0.06"
          />
          <circle cx="42" cy="18" r="2" fill="var(--accent-ruby)" />
        </svg>
      </motion.div>
    </div>
  );
}
