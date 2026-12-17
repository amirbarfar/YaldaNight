"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { TimelineIconKey } from "@/types/yalda";

interface ChapterArtworkProps {
  iconKey: TimelineIconKey;
}

export function ChapterArtwork({ iconKey }: ChapterArtworkProps) {
  const [activated, setActivated] = useState(false);

  switch (iconKey) {
    case "mithra":
      return (
        <motion.button
          type="button"
          onClick={() => setActivated((prev) => !prev)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          className="relative w-52 h-52 sm:w-64 sm:h-64 mx-auto flex items-center justify-center cursor-pointer focus:outline-none"
          aria-label="خورشید مهر"
        >
          <motion.div
            animate={{
              scale: activated ? 1.25 : 0.95,
              opacity: activated ? 0.35 : 0.14,
            }}
            transition={{ duration: 0.6 }}
            className="absolute inset-4 rounded-full blur-2xl bg-gold"
          />
          <svg viewBox="0 0 240 240" className="w-full h-full overflow-visible" fill="none">
            <g transform="translate(120, 120)">
              <motion.circle
                cx="0"
                cy="0"
                r="92"
                stroke="var(--accent-gold)"
                strokeWidth="1.2"
                strokeDasharray="4 7"
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              />
              <motion.circle
                cx="0"
                cy="0"
                r={activated ? 52 : 42}
                fill="var(--accent-gold)"
                fillOpacity={activated ? 0.18 : 0.08}
                stroke="var(--accent-gold)"
                strokeWidth="1.8"
                transition={{ type: "spring", stiffness: 200, damping: 18 }}
              />
              <circle
                cx="0"
                cy="0"
                r="22"
                fill="var(--accent-ruby)"
                fillOpacity={activated ? 0.25 : 0.12}
                stroke="var(--accent-ruby)"
                strokeWidth="1.6"
              />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <motion.line
                  key={deg}
                  x1="0"
                  y1={activated ? -60 : -52}
                  x2="0"
                  y2={activated ? -84 : -70}
                  stroke="var(--accent-ruby)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  transform={`rotate(${deg})`}
                  transition={{ type: "spring", stiffness: 220, damping: 20 }}
                />
              ))}
            </g>
          </svg>
        </motion.button>
      );
    case "cheleh":
      return (
        <motion.button
          type="button"
          onClick={() => setActivated((prev) => !prev)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          className="relative w-52 h-52 sm:w-64 sm:h-64 mx-auto flex items-center justify-center cursor-pointer focus:outline-none"
          aria-label="گاه‌شماری چله"
        >
          <svg viewBox="0 0 240 240" className="w-full h-full overflow-visible" fill="none">
            <g transform="translate(120, 120)">
              <motion.circle
                cx="0"
                cy="0"
                r="88"
                stroke="var(--accent-gold)"
                strokeWidth="1.2"
                strokeOpacity="0.4"
                strokeDasharray="2 6"
                animate={{ rotate: activated ? -180 : 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              />
              <path
                d="M0 -88 A88 88 0 1 1 -62 62"
                stroke="var(--accent-gold)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M-62 62 A88 88 0 0 1 0 -88"
                stroke="var(--accent-ruby)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <motion.path
                d="M10 -38 A38 38 0 1 0 38 28 A30 30 0 1 1 10 -38 Z"
                fill="var(--accent-gold)"
                fillOpacity="0.16"
                stroke="var(--accent-gold)"
                strokeWidth="1.8"
                animate={{ rotate: activated ? 20 : 0 }}
                transition={{ type: "spring", stiffness: 180, damping: 16 }}
              />
              <circle cx="-38" cy="-36" r="2.5" fill="var(--accent-ruby)" />
              <circle cx="44" cy="-42" r="2.5" fill="var(--accent-gold)" />
            </g>
          </svg>
        </motion.button>
      );
    case "sofreh":
      return (
        <motion.button
          type="button"
          onClick={() => setActivated((prev) => !prev)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          className="relative w-52 h-52 sm:w-64 sm:h-64 mx-auto flex items-center justify-center cursor-pointer focus:outline-none"
          aria-label="انار شب یلدا"
        >
          <motion.div
            animate={{
              scale: activated ? 1.2 : 0.9,
              opacity: activated ? 0.25 : 0.1,
            }}
            className="absolute inset-8 rounded-full blur-2xl bg-ruby"
          />
          <svg viewBox="0 0 240 240" className="w-full h-full overflow-visible" fill="none">
            <path d="M108 62l6-12 6 6 6-6 6 12" stroke="var(--accent-gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <motion.circle
              cx="120"
              cy="118"
              r="54"
              fill="var(--accent-ruby)"
              fillOpacity={activated ? 0.16 : 0.08}
              stroke="var(--accent-ruby)"
              strokeWidth="2"
              animate={{ scale: activated ? 1.06 : 1 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
            />
            <path d="M92 94c14-14 42-14 56 0" stroke="var(--accent-gold)" strokeWidth="1.5" />
            {[
              [104, 114],
              [120, 106],
              [136, 116],
              [112, 130],
              [128, 134],
              [104, 136],
              [136, 132],
            ].map(([cx, cy], idx) => (
              <motion.circle
                key={idx}
                cx={cx}
                cy={cy}
                r={activated ? 4 : 3}
                fill={idx % 3 === 0 ? "var(--accent-gold)" : "var(--accent-ruby)"}
                animate={{ y: activated ? [0, -3, 0] : 0 }}
                transition={{ duration: 1.4, delay: idx * 0.08, repeat: activated ? Infinity : 0 }}
              />
            ))}
            <ellipse cx="120" cy="190" rx="74" ry="12" stroke="var(--accent-gold)" strokeWidth="1.3" strokeOpacity="0.55" />
          </svg>
        </motion.button>
      );
    case "gathering":
      return (
        <motion.button
          type="button"
          onClick={() => setActivated((prev) => !prev)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          className="relative w-52 h-52 sm:w-64 sm:h-64 mx-auto flex items-center justify-center cursor-pointer focus:outline-none"
          aria-label="چراغ کرسی"
        >
          <motion.div
            animate={{
              scale: activated ? 1.25 : 0.95,
              opacity: activated ? 0.32 : 0.14,
            }}
            className="absolute inset-8 rounded-full blur-2xl bg-gold"
          />
          <svg viewBox="0 0 240 240" className="w-full h-full overflow-visible" fill="none">
            <path d="M56 184h128" stroke="var(--accent-gold)" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M76 184v-30c0-24 20-44 44-44s44 20 44 44v30" fill="var(--accent-gold)" fillOpacity="0.08" stroke="var(--accent-gold)" strokeWidth="1.6" />
            <g transform="translate(120, 86)">
              <motion.path
                d="M0 -34c9 14 15 24 15 34a15 15 0 0 1-30 0c0-10 6-20 15-34Z"
                fill="var(--accent-gold)"
                fillOpacity={activated ? 0.35 : 0.16}
                stroke="var(--accent-gold)"
                strokeWidth="1.8"
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              />
              <path
                d="M0 -14c4 6 6 10 6 14a6 6 0 0 1-12 0c0-4 2-8 6-14Z"
                fill="var(--accent-ruby)"
              />
            </g>
          </svg>
        </motion.button>
      );
  }
}
