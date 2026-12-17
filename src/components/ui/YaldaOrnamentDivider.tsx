"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useSecrets } from "@/features/facts/SecretsContext";

interface YaldaOrnamentDividerProps {
  variant?: "pomegranate" | "crescent" | "feather";
}

export function YaldaOrnamentDivider({
  variant = "pomegranate",
}: YaldaOrnamentDividerProps) {
  const { discoverSecret, discoveredIds } = useSecrets();
  const isPomegranateDiscovered = discoveredIds.includes("pomegranate-sun");
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const emblemRotate = useTransform(scrollYProgress, [0, 1], [-22, 22]);
  const emblemScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.75, 1.15, 0.75]);
  const lineScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 1, 0.3]);

  return (
    <div
      ref={ref}
      className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-center gap-5"
    >
      <motion.span
        style={{ scaleX: lineScale }}
        className="h-px flex-1 origin-left bg-gradient-to-l from-gold/55 to-transparent"
        aria-hidden="true"
      />
      <motion.div
        style={{ rotate: emblemRotate, scale: emblemScale }}
        className="relative"
      >
        {variant === "pomegranate" && !isPomegranateDiscovered && (
          <span
            className="absolute -top-1 -right-1 flex h-2.5 w-2.5 pointer-events-none"
            aria-hidden="true"
          >
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ruby opacity-80" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-ruby" />
          </span>
        )}

      {variant === "pomegranate" && (
        <motion.svg
          viewBox="0 0 64 40"
          className="w-14 h-9 overflow-visible shrink-0 cursor-pointer"
          fill="none"
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => discoverSecret("pomegranate-sun")}
          role="button"
          tabIndex={0}
          aria-label="انار یلدا"
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              discoverSecret("pomegranate-sun");
            }
          }}
        >
          <path
            d="M8 20 C16 14, 24 14, 32 20 C40 14, 48 14, 56 20"
            stroke="var(--accent-gold)"
            strokeWidth="1.1"
            strokeOpacity="0.65"
          />
          <g transform="translate(32, 22)">
            <path d="M-4 -11 L-2 -15 L0 -13 L2 -15 L4 -11" stroke="var(--accent-gold)" strokeWidth="1.1" />
            <circle
              cx="0"
              cy="0"
              r="11"
              stroke="var(--accent-ruby)"
              strokeWidth="1.4"
              fill="var(--accent-ruby)"
              fillOpacity="0.07"
            />
            <circle cx="-3" cy="-1" r="1.3" fill="var(--accent-ruby)" />
            <circle cx="3" cy="1" r="1.3" fill="var(--accent-ruby)" />
            <circle cx="0" cy="4" r="1.1" fill="var(--accent-gold)" />
          </g>
        </motion.svg>
      )}

      {variant === "crescent" && (
        <motion.svg
          viewBox="0 0 64 40"
          className="w-14 h-9 overflow-visible shrink-0"
          fill="none"
          whileHover={{ scale: 1.12 }}
        >
          <path
            d="M34 8 A12 12 0 1 0 43 29 A9.5 9.5 0 1 1 34 8 Z"
            stroke="var(--accent-ruby)"
            strokeWidth="1.4"
          />
          <path
            d="M16 16 L17.5 19.5 L21 21 L17.5 22.5 L16 26 L14.5 22.5 L11 21 L14.5 19.5 Z"
            fill="var(--accent-gold)"
          />
          <circle cx="48" cy="14" r="1.6" fill="var(--accent-gold)" />
        </motion.svg>
      )}

      {variant === "feather" && (
        <motion.svg
          viewBox="0 0 64 40"
          className="w-14 h-9 overflow-visible shrink-0"
          fill="none"
          whileHover={{ scale: 1.12 }}
        >
          <path
            d="M14 28 C24 22, 38 14, 50 10 C44 20, 32 28, 14 28 Z"
            stroke="var(--accent-gold)"
            strokeWidth="1.3"
            fill="var(--accent-gold)"
            fillOpacity="0.08"
          />
          <path d="M12 29 L46 12" stroke="var(--accent-ruby)" strokeWidth="1.2" />
          <circle cx="46" cy="12" r="2" fill="var(--accent-ruby)" />
        </motion.svg>
      )}

      </motion.div>

      <motion.span
        style={{ scaleX: lineScale }}
        className="h-px flex-1 origin-right bg-gradient-to-r from-gold/55 to-transparent"
      />
    </div>
  );
}
