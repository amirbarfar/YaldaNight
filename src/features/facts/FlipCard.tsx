"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { YaldaFact } from "@/types/yalda";
import { toPersianDigits } from "@/lib/persian";
import { SECRET_HINTS, useSecrets } from "./SecretsContext";
import { FactEmblem } from "./FactEmblem";

interface FlipCardProps {
  item: YaldaFact;
  index: number;
}

export function FlipCard({ item, index }: FlipCardProps) {
  const { discoveredIds } = useSecrets();
  const [isFlipped, setIsFlipped] = useState(false);

  const isDiscovered = discoveredIds.includes(item.id);
  const hint = SECRET_HINTS[item.id];

  const handleClick = () => {
    if (!isDiscovered) return;
    setIsFlipped((prev) => !prev);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, delay: index * 0.08 }}
      whileHover={{ y: isDiscovered ? -6 : -2 }}
      className={`w-72 h-72 sm:w-80 sm:h-80 mx-auto [perspective:1200px] ${
        isDiscovered ? "cursor-pointer" : "cursor-default"
      }`}
      onClick={handleClick}
      role={isDiscovered ? "button" : undefined}
      tabIndex={isDiscovered ? 0 : undefined}
      onKeyDown={(e) => {
        if (isDiscovered && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          setIsFlipped((prev) => !prev);
        }
      }}
    >
      <motion.div
        animate={{ rotateY: isDiscovered && isFlipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 22 }}
        className="relative w-full h-full [transform-style:preserve-3d]"
      >
        <div
          className={`absolute inset-0 [backface-visibility:hidden] rounded-full p-8 flex flex-col items-center justify-center text-center transition-colors ${
            isDiscovered
              ? "border-2 border-ruby/55 bg-surface/85 shadow-[0_14px_40px_rgba(155,27,48,0.1)]"
              : "border border-dashed border-gold/45 bg-surface/35"
          }`}
        >
          <div className="mb-3 opacity-90">
            <FactEmblem emblemKey={item.emblemKey} />
          </div>

          <span className="text-[11px] font-bold text-ruby mb-2 tabular-nums">
            {isDiscovered
              ? `راز ${toPersianDigits(index + 1)} • کشف شد`
              : `سرنخ ${toPersianDigits(index + 1)}`}
          </span>

          {isDiscovered ? (
            <>
              <h3 className="text-base sm:text-lg font-bold text-primary leading-relaxed max-w-[210px]">
                {item.question}
              </h3>
              <span className="mt-4 text-[11px] text-ruby font-medium">
                برای خواندن پاسخ لمس کنید ↺
              </span>
            </>
          ) : (
            <>
              <p className="text-xs sm:text-sm text-secondary leading-7 max-w-[220px]">
                {hint}
              </p>
              <span className="mt-4 text-[11px] text-gold/80">
                در صفحه بگردید...
              </span>
            </>
          )}
        </div>

        <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-full border-2 border-ruby/55 bg-main p-8 sm:p-10 flex flex-col items-center justify-center text-center shadow-[0_16px_44px_rgba(155,27,48,0.1)]">
          <div className="absolute inset-2.5 rounded-full border border-ruby/20 pointer-events-none" />
          <span className="text-xs font-bold text-ruby mb-2">{item.title}</span>
          <p className="text-xs sm:text-[13px] text-primary/90 leading-6 max-w-[230px]">
            {item.fact}
          </p>
          <span className="mt-3 text-[11px] text-secondary">بازگشت ↺</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
