"use client";

import { motion } from "framer-motion";
import { EASE_OUT_EXPO } from "@/lib/motion";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle: string;
  titleClassName?: string;
  className?: string;
  animated?: boolean;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  titleClassName = "text-3xl sm:text-5xl text-primary",
  className = "max-w-2xl mb-8 sm:mb-14",
  animated = true,
}: SectionHeaderProps) {
  const content = (
    <>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-ruby mb-2">
          <span className="w-6 h-px bg-gold/60" aria-hidden="true" />
          <span>{eyebrow}</span>
          <span className="w-6 h-px bg-gold/60" aria-hidden="true" />
        </span>
      )}
      <h2 className={`font-display ${titleClassName} mb-2.5 sm:mb-3`}>{title}</h2>
      <p className="text-[13px] sm:text-base text-secondary leading-relaxed text-balance">
        {subtitle}
      </p>
    </>
  );

  if (!animated) {
    return <div className={`text-center mx-auto ${className}`}>{content}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
      className={`text-center mx-auto ${className}`}
    >
      {content}
    </motion.div>
  );
}
