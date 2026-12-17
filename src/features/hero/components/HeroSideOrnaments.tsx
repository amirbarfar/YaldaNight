"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

interface HeroSideOrnamentsProps {
  scrollYProgress: MotionValue<number>;
}

export function HeroSideOrnaments({ scrollYProgress }: HeroSideOrnamentsProps) {
  const rightX = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const leftX = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const ornamentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <div
      className="pointer-events-none absolute inset-0 hidden md:block overflow-hidden"
      aria-hidden="true"
    >
      <motion.div
        style={{ x: rightX, opacity: ornamentOpacity }}
        className="absolute top-0 right-6 lg:right-14 xl:right-24 h-full flex flex-col justify-between py-10"
      >
        <motion.svg
          viewBox="0 0 140 280"
          className="w-28 lg:w-36 h-auto overflow-visible"
          fill="none"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.g
            animate={{ rotate: [-1.2, 1.2, -1.2] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "70px 0px" }}
          >
            <path
              d="M70 0 C68 48, 84 90, 62 145 C50 175, 68 205, 60 235"
              stroke="var(--accent-gold)"
              strokeWidth="1.3"
              strokeOpacity="0.65"
            />
            <path
              d="M71 58 C94 52, 108 62, 114 76 C96 78, 82 72, 71 58 Z"
              stroke="var(--accent-gold)"
              strokeWidth="1.1"
              fill="var(--accent-gold)"
              fillOpacity="0.08"
            />
            <path
              d="M68 112 C42 104, 28 114, 22 128 C40 132, 56 124, 68 112 Z"
              stroke="var(--accent-gold)"
              strokeWidth="1.1"
              fill="var(--accent-gold)"
              fillOpacity="0.08"
            />
            <path
              d="M104 76 L104 94"
              stroke="var(--accent-gold)"
              strokeWidth="1"
              strokeOpacity="0.6"
            />
            <g transform="translate(104, 114)">
              <path
                d="M-5 -16 L-2 -22 L0 -19 L2 -22 L5 -16"
                stroke="var(--accent-gold)"
                strokeWidth="1.2"
              />
              <circle
                cx="0"
                cy="0"
                r="16"
                stroke="var(--accent-ruby)"
                strokeWidth="1.4"
                fill="var(--accent-ruby)"
                fillOpacity="0.06"
              />
              <circle cx="-4" cy="-2" r="1.5" fill="var(--accent-ruby)" />
              <circle cx="4" cy="2" r="1.5" fill="var(--accent-ruby)" />
              <circle cx="0" cy="5" r="1.3" fill="var(--accent-gold)" />
            </g>
            <g transform="translate(60, 248)">
              <path
                d="M-6 -20 L-3 -26 L0 -23 L3 -26 L6 -20"
                stroke="var(--accent-gold)"
                strokeWidth="1.3"
              />
              <circle
                cx="0"
                cy="0"
                r="20"
                stroke="var(--accent-ruby)"
                strokeWidth="1.6"
                fill="var(--accent-ruby)"
                fillOpacity="0.07"
              />
              <path
                d="M-9 -6 C-3 -12, 7 -10, 10 -2"
                stroke="var(--accent-gold)"
                strokeWidth="1.1"
                strokeOpacity="0.7"
              />
              <circle cx="-5" cy="1" r="1.8" fill="var(--accent-ruby)" />
              <circle cx="3" cy="-2" r="1.6" fill="var(--accent-ruby)" />
              <circle cx="2" cy="7" r="1.6" fill="var(--accent-ruby)" />
              <circle cx="-3" cy="8" r="1.3" fill="var(--accent-gold)" />
            </g>
          </motion.g>
        </motion.svg>
      </motion.div>

      <motion.div
        style={{ x: leftX, opacity: ornamentOpacity }}
        className="absolute top-0 left-6 lg:left-14 xl:left-24 h-full flex flex-col justify-start py-10"
      >
        <motion.svg
          viewBox="0 0 140 280"
          className="w-28 lg:w-36 h-auto overflow-visible"
          fill="none"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.g
            animate={{ rotate: [1, -1, 1] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "70px 0px" }}
          >
            <line
              x1="70"
              y1="0"
              x2="70"
              y2="110"
              stroke="var(--accent-gold)"
              strokeWidth="1.2"
              strokeOpacity="0.65"
              strokeDasharray="3 4"
            />
            <circle cx="70" cy="48" r="3" stroke="var(--accent-gold)" strokeWidth="1.2" />

            <g transform="translate(70, 152)">
              <path
                d="M-12 -38 L12 -38 L18 -24 L-18 -24 Z"
                stroke="var(--accent-gold)"
                strokeWidth="1.3"
              />
              <path
                d="M-22 -24 C-26 4, -18 28, 0 38 C18 28, 26 4, 22 -24 Z"
                stroke="var(--accent-gold)"
                strokeWidth="1.4"
                fill="var(--accent-gold)"
                fillOpacity="0.05"
              />
              <path
                d="M-10 -24 L-10 24 M10 -24 L10 24"
                stroke="var(--accent-gold)"
                strokeWidth="0.9"
                strokeOpacity="0.45"
              />
              <motion.path
                d="M0 -10 C5 -2, 8 4, 8 9 A8 8 0 0 1 -8 9 C-8 4, -5 -2, 0 -10 Z"
                stroke="var(--accent-ruby)"
                strokeWidth="1.3"
                fill="var(--accent-ruby)"
                fillOpacity="0.7"
                animate={{ scale: [1, 1.12, 0.96, 1], opacity: [0.8, 1, 0.75, 0.8] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
              />
              <circle cx="0" cy="48" r="2.2" fill="var(--accent-gold)" />
              <path d="M0 38v8" stroke="var(--accent-gold)" strokeWidth="1.1" />
            </g>
          </motion.g>
        </motion.svg>
      </motion.div>
    </div>
  );
}
