"use client";

import { motion } from "framer-motion";
import { padTwoDigitsPersian } from "@/lib/persian";
import { useCountdown } from "../hooks/useCountdown";
import { CountdownUnit } from "../types/hero.types";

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
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="flex flex-col items-center gap-1.5 border-y border-gold-subtle py-3.5 sm:py-4 px-5 sm:px-8"
      >
        <span className="font-nastaliq text-3xl sm:text-5xl font-normal text-gold leading-[1.7]">
          یلدا مبارک
        </span>
        <span className="text-xs text-secondary">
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
