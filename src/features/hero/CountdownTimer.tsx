"use client";

import { motion } from "framer-motion";
import { useCountdown } from "@/hooks/useCountdown";
import { padTwoDigitsPersian } from "@/lib/persian";

export function CountdownTimer() {
  const timeLeft = useCountdown();

  if (!timeLeft) {
    return (
      <div className="h-24 flex items-center justify-center">
        <div className="w-6 h-6 rounded-full border border-gold/40 border-t-gold animate-spin" />
      </div>
    );
  }

  if (timeLeft.isYaldaPassed) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="inline-flex flex-col items-center gap-2 rounded-2xl border border-gold/30 bg-surface/80 px-8 py-5 backdrop-blur-sm"
      >
        <span className="font-display text-2xl sm:text-3xl text-gold">
          یلدا مبارک
        </span>
        <span className="text-xs sm:text-sm text-secondary">
          خورشید از دل بلندترین شب سال دوباره متولد شد
        </span>
      </motion.div>
    );
  }

  const units = [
    { label: "ثانیه", value: timeLeft.seconds },
    { label: "دقیقه", value: timeLeft.minutes },
    { label: "ساعت", value: timeLeft.hours },
    { label: "روز", value: timeLeft.days },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.35 }}
      className="flex flex-col items-center gap-3"
    >
      <p className="text-xs sm:text-sm text-secondary tracking-wide">
        شمارش معکوس تا آستانه شب چله
      </p>
      <div className="grid grid-cols-4 gap-2.5 sm:gap-4" dir="ltr">
        {units.map((unit) => (
          <div
            key={unit.label}
            className="flex flex-col items-center justify-center w-16 h-18 sm:w-20 sm:h-22 rounded-xl border border-gold-subtle bg-surface/75 backdrop-blur-sm"
          >
            <span className="text-xl sm:text-3xl font-bold text-primary tabular-nums">
              {padTwoDigitsPersian(unit.value)}
            </span>
            <span className="text-[11px] sm:text-xs text-gold/80 mt-1">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
