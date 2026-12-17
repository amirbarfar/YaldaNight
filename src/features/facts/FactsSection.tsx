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
        className="text-center max-w-xl mx-auto mb-14"
      >
        <h2 className="font-display text-4xl sm:text-5xl text-primary mb-3">
          رازهای کمدانسته‌شده
        </h2>
        <p className="text-sm sm:text-base text-secondary leading-relaxed">
          چهار پرسش کوتاه که کمتر کسی پاسخشان را می‌داند؛ هر کارت را لمس کنید.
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
