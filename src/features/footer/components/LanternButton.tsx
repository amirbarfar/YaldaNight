"use client";

import { AnimatePresence, motion } from "framer-motion";
import { SPARK_POSITIONS } from "../services/blessings.service";

interface LanternButtonProps {
  litCount: number;
  isLit: boolean;
  onLight: () => void;
}

export function LanternButton({
  litCount,
  isLit,
  onLight,
}: LanternButtonProps) {
  return (
    <div className="relative inline-flex items-center justify-center">
      <AnimatePresence>
        {isLit &&
          SPARK_POSITIONS.map((spark, idx) => (
            <motion.span
              key={`${litCount}-${idx}`}
              initial={{ opacity: 0.9, y: 0, x: 0, scale: 1 }}
              animate={{ opacity: 0, y: -125, x: spark.x, scale: 0.3 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 1.35,
                delay: spark.delay,
                ease: "easeOut",
              }}
              className={`pointer-events-none absolute top-8 w-2.5 h-2.5 rounded-full ${
                idx % 2 === 0 ? "bg-ruby" : "bg-gold"
              }`}
            />
          ))}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={onLight}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.92 }}
        className="group relative flex items-center justify-center w-44 h-52 sm:w-52 sm:h-60 cursor-pointer focus:outline-none"
        aria-label="روشن کردن لاله و چراغ سپیده‌دم یلدا"
      >
        {isLit && (
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{
              scale: [1, 1.25, 1.08],
              opacity: [0.35, 0.16, 0.3],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute inset-6 rounded-full bg-gold blur-2xl"
          />
        )}

        <motion.div
          key={litCount}
          initial={litCount > 0 ? { y: -14, scale: 1.06 } : false}
          animate={{ y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 360, damping: 18 }}
          className="relative z-10 flex items-center justify-center"
        >
          <svg
            viewBox="0 0 88 108"
            className="w-36 h-44 sm:w-44 sm:h-52 overflow-visible"
            fill="none"
          >
            <defs>
              <radialGradient id="lantern-glass-glow" cx="50%" cy="46%" r="52%">
                <stop offset="0%" stopColor="#F8D27A" stopOpacity={isLit ? "0.45" : "0.14"} />
                <stop offset="55%" stopColor="#D4AF37" stopOpacity={isLit ? "0.2" : "0.06"} />
                <stop offset="100%" stopColor="#FAF6EE" stopOpacity="0.02" />
              </radialGradient>
              <linearGradient id="lantern-flame-outer" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#F6C453" />
                <stop offset="55%" stopColor="#D96B27" />
                <stop offset="100%" stopColor="#9B1B30" />
              </linearGradient>
            </defs>

            <circle
              cx="44"
              cy="8"
              r="3.2"
              stroke="var(--accent-gold)"
              strokeWidth="1.4"
            />
            <path
              d="M44 11.2 V15"
              stroke="var(--accent-gold)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M29 24 L44 15 L59 24 Z"
              stroke="var(--accent-gold)"
              strokeWidth="1.5"
              fill="var(--accent-gold)"
              fillOpacity="0.16"
            />
            <path
              d="M24 24 H64"
              stroke="var(--accent-gold)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />

            <path
              d="M26 24 C17 44, 21 67, 44 77 C67 67, 71 44, 62 24 Z"
              stroke="var(--accent-gold)"
              strokeWidth="1.6"
              fill="url(#lantern-glass-glow)"
            />
            <path
              d="M34 24 C29 44, 31 64, 44 77 M54 24 C59 44, 57 64, 44 77"
              stroke="var(--accent-gold)"
              strokeWidth="0.9"
              strokeOpacity="0.45"
            />

            {isLit && (
              <motion.g
                animate={{ opacity: [0.45, 0.9, 0.45], scale: [0.95, 1.06, 0.95] }}
                transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformOrigin: "44px 45px" }}
              >
                <line x1="44" y1="27" x2="44" y2="30" stroke="#E5A93B" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="30" y1="43" x2="33" y2="43" stroke="#E5A93B" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="55" y1="43" x2="58" y2="43" stroke="#E5A93B" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="34" y1="32" x2="36.5" y2="34.5" stroke="#E5A93B" strokeWidth="1.1" strokeLinecap="round" />
                <line x1="54" y1="32" x2="51.5" y2="34.5" stroke="#E5A93B" strokeWidth="1.1" strokeLinecap="round" />
              </motion.g>
            )}

            <motion.g
              animate={
                isLit
                  ? { scaleY: [1, 1.1, 0.95, 1], scaleX: [1, 0.95, 1.04, 1], rotate: [-1.5, 1.5, -1.5] }
                  : { opacity: [0.7, 0.95, 0.7] }
              }
              transition={{
                duration: 1.9,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ transformOrigin: "44px 55px" }}
            >
              <path
                d="M44 31 C49 38, 52 44, 52 49 A8 8 0 0 1 36 49 C36 44, 39 38, 44 31 Z"
                fill="url(#lantern-flame-outer)"
                fillOpacity={isLit ? 0.95 : 0.6}
              />
              <path
                d="M44 37 C46.8 41.5, 48.2 45, 48.2 48.5 A4.2 4.2 0 0 1 39.8 48.5 C39.8 45, 41.2 41.5, 44 37 Z"
                fill="#FCE39D"
                fillOpacity={isLit ? 0.95 : 0.75}
              />
              <ellipse
                cx="44"
                cy="51"
                rx="2"
                ry="2.8"
                fill="#FFFDF5"
              />
            </motion.g>

            <line
              x1="44"
              y1="54"
              x2="44"
              y2="58"
              stroke="#3B2F2A"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <rect
              x="40.5"
              y="58"
              width="7"
              height="10.5"
              rx="1.2"
              fill="#FAF6EE"
              stroke="var(--accent-gold)"
              strokeWidth="1.1"
            />
            <path
              d="M35 68.5 H53 L50 72.5 H38 Z"
              fill="var(--accent-gold)"
              fillOpacity="0.35"
              stroke="var(--accent-gold)"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />

            <path
              d="M34 77 H54 L59 90 H29 Z"
              stroke="var(--accent-gold)"
              strokeWidth="1.5"
              fill="var(--accent-gold)"
              fillOpacity="0.14"
            />
            <path
              d="M25 94 H63"
              stroke="var(--accent-gold)"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>
      </motion.button>
    </div>
  );
}
