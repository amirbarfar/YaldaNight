"use client";

import { motion } from "framer-motion";
import { YALDA_FACTS } from "@/data/facts";
import { toPersianDigits } from "@/lib/persian";
import { useSecrets } from "./SecretsContext";
import { FlipCard } from "./FlipCard";

export function FactsSection() {
  const { discoveredIds, revealAll } = useSecrets();
  const total = YALDA_FACTS.length;
  const count = discoveredIds.length;
  const allFound = count === total;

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
          شکارِ رازهای پنهان
        </h2>
        <p className="text-sm sm:text-base text-secondary leading-relaxed mb-5">
          چهار راز از شب یلدا در جای‌جای همین صفحه پنهان شده‌اند. با کمک
          سرنخ‌های زیر آن‌ها را پیدا و لمس کنید!
        </p>

        <div className="inline-flex flex-wrap items-center justify-center gap-4">
          <span className="rounded-full border border-gold/40 bg-surface px-4 py-1.5 text-xs font-bold text-ruby tabular-nums">
            {allFound
              ? "تبریک! هر ۴ راز شب چله را کشف کردید"
              : `${toPersianDigits(count)} از ${toPersianDigits(total)} راز کشف شده`}
          </span>
          {!allFound && (
            <button
              type="button"
              onClick={revealAll}
              className="text-xs text-secondary hover:text-primary underline underline-offset-4 cursor-pointer"
            >
              نمایش همه رازها
            </button>
          )}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
        {YALDA_FACTS.map((fact, index) => (
          <FlipCard key={fact.id} item={fact} index={index} />
        ))}
      </div>
    </section>
  );
}
