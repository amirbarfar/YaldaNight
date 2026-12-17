"use client";

import { motion } from "framer-motion";
import { YALDA_FACTS } from "@/data/facts";
import { toPersianDigits } from "@/lib/persian";
import { useSecrets } from "./SecretsContext";

export function SecretCounter() {
  const { discoveredIds } = useSecrets();
  const total = YALDA_FACTS.length;
  const count = discoveredIds.length;
  const allFound = count === total;

  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.6 }}
      className="fixed top-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-gold/35 bg-surface/90 px-3.5 py-1.5 text-[11px] font-bold text-primary shadow-[0_6px_20px_rgba(31,26,23,0.08)] backdrop-blur-sm"
    >
      <span
        className={`w-2 h-2 rounded-full ${
          allFound ? "bg-gold" : "bg-ruby animate-ping"
        }`}
      />
      <span className="tabular-nums">
        {allFound
          ? "هر ۴ راز شب یلدا کشف شد"
          : `${toPersianDigits(count)} از ${toPersianDigits(total)} راز پنهان`}
      </span>
    </motion.div>
  );
}
