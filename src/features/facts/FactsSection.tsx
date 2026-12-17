"use client";

import { motion } from "framer-motion";
import { YALDA_FACTS } from "@/data/facts";
import { FlipCard } from "./FlipCard";

export function FactsSection() {
  return (
    <section
      id="facts"
      className="scroll-mt-16 py-24 sm:py-32 px-5 sm:px-8 max-w-6xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gold-subtle pb-8 mb-14"
      >
        <div>
          <span className="block text-xs font-medium text-gold mb-2">
            شگفتی‌های تاریخ
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-primary tracking-tight">
            رازهای کمدانسته‌شده
          </h2>
        </div>
        <p className="text-sm text-secondary max-w-md leading-relaxed">
          روی هر کارت بزنید تا روایت تاریخی پنهان در پسِ آیین‌های شب چله آشکار
          شود.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {YALDA_FACTS.map((fact, index) => (
          <FlipCard key={fact.id} item={fact} index={index} />
        ))}
      </div>
    </section>
  );
}
