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
            viewBox="0 0 88 104"
            className="w-36 h-44 sm:w-44 sm:h-52 overflow-visible"
            fill="none"
          >
            <path
              d="M44 6 V14"
              stroke="var(--accent-gold)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M32 22 L44 14 L56 22 Z"
              stroke="var(--accent-gold)"
              strokeWidth="1.5"
              fill="var(--accent-gold)"
              fillOpacity="0.14"
            />
            <path
              d="M26 22 C18 42, 22 66, 44 76 C66 66, 70 42, 62 22 Z"
              stroke="var(--accent-gold)"
              strokeWidth="1.6"
              fill={isLit ? "var(--accent-gold)" : "var(--bg-surface)"}
              fillOpacity={isLit ? 0.2 : 0.7}
            />
            <path
              d="M35 22 L35 72 M53 22 L53 72"
              stroke="var(--accent-gold)"
              strokeWidth="0.9"
              strokeOpacity="0.5"
            />
            <motion.path
              d="M44 33 C49 41, 52 47, 52 52 A8 8 0 0 1 36 52 C36 47, 39 41, 44 33 Z"
              fill={isLit ? "var(--accent-ruby)" : "var(--accent-gold)"}
              fillOpacity={isLit ? 0.9 : 0.45}
              stroke="var(--accent-ruby)"
              strokeWidth="1.2"
              animate={
                isLit
                  ? { scale: [1, 1.14, 0.96, 1] }
                  : { opacity: [0.6, 0.9, 0.6] }
              }
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ transformOrigin: "44px 52px" }}
            />
            <path
              d="M34 76 H54 L58 88 H30 Z"
              stroke="var(--accent-gold)"
              strokeWidth="1.5"
              fill="var(--accent-gold)"
              fillOpacity="0.12"
            />
            <path
              d="M26 92 H62"
              stroke="var(--accent-gold)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>
      </motion.button>
    </div>
  );
}
