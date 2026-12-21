"use client";

import { motion } from "framer-motion";
import { padTwoDigitsPersian } from "@/lib/persian";
import { useCountdown } from "../hooks/useCountdown";
import { CountdownUnit } from "../types/hero.types";

function SparkleIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-3.5 h-3.5 text-gold shrink-0"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2L14.3 9.7L22 12L14.3 14.3L12 22L9.7 14.3L2 12L9.7 9.7L12 2Z" />
    </svg>
  );
}

export function CountdownTimer() {
  const timeLeft = useCountdown();

  if (!timeLeft) {
    return (
      <div className="h-20 flex items-center justify-center">
        <span className="text-xs text-secondary tracking-widest">...</span>
      </div>
    );
  }

  if (timeLeft.isYaldaPassed) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mt-2 sm:mt-3 flex flex-col items-center gap-2.5 px-4"
      >
        <div className="flex items-center justify-center gap-3 sm:gap-4">
          <span
            className="h-px w-10 sm:w-16 bg-gradient-to-r from-gold/55 to-transparent"
            aria-hidden="true"
          />
          <div className="inline-flex items-center gap-2 text-ruby">
            <SparkleIcon />
            <span className="font-display text-xl sm:text-2xl tracking-wide text-ruby">
              یلدا مبارک
            </span>
            <SparkleIcon />
          </div>
          <span
            className="h-px w-10 sm:w-16 bg-gradient-to-l from-gold/55 to-transparent"
            aria-hidden="true"
          />
        </div>
        <span className="text-xs sm:text-sm text-secondary/90 leading-relaxed">
          خورشید از دل بلندترین شب سال دوباره متولد شد
        </span>
      </motion.div>
    );
  }

  const units: CountdownUnit[] = [
    { label: "ثانیه", value: timeLeft.seconds },
    { label: "دقیقه", value: timeLeft.minutes },
    { label: "ساعت", value: timeLeft.hours },
    { label: "روز", value: timeLeft.days },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="flex flex-col items-center gap-3 sm:gap-4"
    >
      <div
        className="inline-flex items-center divide-x divide-gold-subtle border-y border-gold-subtle py-3 sm:py-3.5 px-1.5 sm:px-6"
        dir="ltr"
      >
        {units.map((unit) => (
          <div
            key={unit.label}
            className="flex flex-col items-center px-3 sm:px-7"
          >
            <span className="text-xl sm:text-3xl font-light text-primary tabular-nums tracking-tight">
              {padTwoDigitsPersian(unit.value)}
            </span>
            <span className="text-[10px] sm:text-[11px] text-secondary mt-1">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
      <p className="text-[11px] sm:text-xs text-secondary/80">
        تا لحظه آغاز شب چله
      </p>
    </motion.div>
  );
}
