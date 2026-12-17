"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { YaldaFact } from "@/types/yalda";
import { toPersianDigits } from "@/lib/persian";
import { FactEmblem } from "./FactEmblem";

interface FlipCardProps {
  item: YaldaFact;
  index: number;
}

export function FlipCard({ item, index }: FlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, delay: index * 0.08 }}
      whileHover={{ y: -4 }}
      className="h-72 sm:h-80 [perspective:1200px] cursor-pointer"
      onClick={() => setIsFlipped((prev) => !prev)}
      role="button"
      tabIndex={0}
      aria-pressed={isFlipped}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setIsFlipped((prev) => !prev);
        }
      }}
    >
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 220, damping: 24 }}
        className="relative w-full h-full [transform-style:preserve-3d]"
      >
        <div className="absolute inset-0 [backface-visibility:hidden] rounded-2xl border border-gold-subtle bg-surface p-7 sm:p-8 flex flex-col justify-between shadow-[0_10px_30px_rgba(31,26,23,0.05)]">
          <div className="flex items-center justify-between">
            <FactEmblem emblemKey={item.emblemKey} />
            <span className="text-xs font-bold text-gold tabular-nums">
              {toPersianDigits(String(index + 1).padStart(2, "0"))}
            </span>
          </div>

          <div>
            <p className="text-xs font-medium text-gold mb-2">{item.title}</p>
            <h3 className="text-lg sm:text-xl font-bold text-primary leading-relaxed">
              {item.question}
            </h3>
          </div>

          <div className="flex items-center gap-2 text-xs text-secondary">
            <span>برای خواندن روایت لمس کنید</span>
            <span aria-hidden="true">↺</span>
          </div>
        </div>

        <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-2xl border-2 border-ruby/45 bg-main p-7 sm:p-8 flex flex-col justify-between shadow-[0_14px_36px_rgba(155,27,48,0.08)]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-ruby">{item.title}</span>
            <FactEmblem emblemKey={item.emblemKey} />
          </div>

          <p className="text-sm sm:text-[15px] text-primary/90 leading-7 sm:leading-8">
            {item.fact}
          </p>

          <span className="text-xs text-secondary">بازگشت ↺</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
