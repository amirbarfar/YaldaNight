"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ambientAudio } from "@/lib/ambientAudio";

export function AmbientToggle() {
  const [isPlaying, setIsPlaying] = useState(false);

  const handleToggle = () => {
    const nextState = ambientAudio.toggle();
    setIsPlaying(nextState);
  };

  return (
    <motion.button
      type="button"
      onClick={handleToggle}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.8 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label={isPlaying ? "قطع نوای محیطی" : "پخش نوای محیطی"}
      className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2.5 rounded-full border border-gold/35 bg-surface/95 px-4 py-2.5 text-xs font-medium text-primary shadow-[0_8px_24px_rgba(31,26,23,0.12)] backdrop-blur-sm transition-colors hover:border-ruby cursor-pointer"
    >
      <span className="flex items-end gap-[3px] h-3.5" aria-hidden="true">
        {[0.5, 1, 0.7].map((scale, idx) => (
          <motion.span
            key={idx}
            animate={
              isPlaying
                ? { height: ["4px", "14px", "6px", "12px", "4px"] }
                : { height: `${Math.round(scale * 7)}px` }
            }
            transition={
              isPlaying
                ? {
                    duration: 1.1 + idx * 0.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
                : { duration: 0.2 }
            }
            className={`w-[2.5px] rounded-full ${
              isPlaying ? "bg-ruby" : "bg-gold"
            }`}
          />
        ))}
      </span>
      <span>{isPlaying ? "نوای شب چله" : "پخش نوا"}</span>
    </motion.button>
  );
}
