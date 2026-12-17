"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ambientAudio } from "@/lib/ambientAudio";

export function AmbientToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [trackName, setTrackName] = useState(ambientAudio.getCurrentTrack().name);

  useEffect(() => {
    const sync = () => {
      setIsPlaying(ambientAudio.getIsPlaying());
      setTrackName(ambientAudio.getCurrentTrack().name);
    };

    const unsubscribe = ambientAudio.subscribe(sync);

    const handleFirstInteraction = () => {
      ambientAudio.tryAutoStart();
      window.removeEventListener("pointerdown", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
    };

    window.addEventListener("pointerdown", handleFirstInteraction, { once: true });
    window.addEventListener("keydown", handleFirstInteraction, { once: true });

    return () => {
      unsubscribe();
      window.removeEventListener("pointerdown", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
    };
  }, []);

  const handleToggle = () => {
    ambientAudio.toggle();
  };

  const handleNextTrack = () => {
    ambientAudio.nextTrack();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.6 }}
      className="fixed bottom-6 right-6 z-40 inline-flex items-center rounded-full border border-gold/35 bg-surface/95 p-1 shadow-[0_8px_24px_rgba(31,26,23,0.12)] backdrop-blur-sm"
    >
      <button
        type="button"
        onClick={handleToggle}
        aria-label={isPlaying ? "قطع نوای محیطی" : "پخش نوای محیطی"}
        className="inline-flex items-center gap-2.5 rounded-full px-3.5 py-2 text-xs font-medium text-primary transition-colors hover:text-ruby cursor-pointer"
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
        <span>{isPlaying ? trackName : "پخش نوا"}</span>
      </button>

      <span className="h-4 w-px bg-gold-subtle" aria-hidden="true" />

      <button
        type="button"
        onClick={handleNextTrack}
        title="تعویض نوا"
        aria-label="تعویض نوا"
        className="px-3 py-2 text-[11px] font-medium text-gold hover:text-ruby transition-colors cursor-pointer"
      >
        تعویض نوا
      </button>
    </motion.div>
  );
}
