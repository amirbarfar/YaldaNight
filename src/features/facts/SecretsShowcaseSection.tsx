"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { YALDA_FACTS } from "@/data/facts";
import { toPersianDigits } from "@/lib/persian";
import { FactEmblem } from "./FactEmblem";

export function SecretsShowcaseSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 24,
    restDelta: 0.001,
  });

  const circleRotate = useTransform(smoothProgress, [0, 1], [-18, 36]);
  const ringScale = useTransform(smoothProgress, [0, 0.5, 1], [0.95, 1.06, 0.98]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const total = YALDA_FACTS.length;
    const nextIndex = Math.min(total - 1, Math.max(0, Math.floor(latest * total)));
    if (nextIndex !== activeIndex) {
      setActiveIndex(nextIndex);
    }
  });

  const handleJump = (index: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const distance = container.offsetHeight - window.innerHeight;
    const target = top + (distance * (index + 0.15)) / YALDA_FACTS.length;
    window.scrollTo({ top: target, behavior: "smooth" });
  };

  const activeFact = YALDA_FACTS[activeIndex];
  const total = YALDA_FACTS.length;

  return (
    <section id="secrets" ref={containerRef} className="relative h-[340vh]">
      <div className="sticky top-0 min-h-screen flex flex-col justify-center px-5 sm:px-8 py-12 max-w-6xl mx-auto overflow-hidden">
        <div className="text-center max-w-xl mx-auto mb-8 sm:mb-12">
          <h2 className="font-display text-4xl sm:text-5xl text-primary mb-2">
            رازهایِ کمترشنیده‌شده
          </h2>
          <p className="text-xs sm:text-sm text-secondary">
            اسکرول کنید تا دایره‌های راز یکی‌یکی بزرگ شوند و بخوانید
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFact.id}
                initial={{ opacity: 0, y: 24, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -20, filter: "blur(4px)" }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-4 text-right"
              >
                <div className="flex items-center gap-3">
                  <span className="font-display text-3xl text-ruby tabular-nums">
                    {toPersianDigits(String(activeIndex + 1).padStart(2, "0"))}
                  </span>
                  <span className="h-px w-8 bg-gold-subtle" />
                  <span className="text-xs font-bold text-gold">
                    {activeFact.title}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black text-primary leading-snug">
                  {activeFact.question}
                </h3>

                <p className="text-base sm:text-lg text-primary/90 leading-9">
                  {activeFact.fact}
                </p>

                <div className="flex items-center gap-3 pt-4">
                  {YALDA_FACTS.map((fact, idx) => {
                    const isCurrent = idx === activeIndex;
                    return (
                      <button
                        key={fact.id}
                        type="button"
                        onClick={() => handleJump(idx)}
                        aria-label={fact.title}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          isCurrent
                            ? "w-8 bg-ruby"
                            : "w-2.5 bg-gold/40 hover:bg-gold"
                        }`}
                      />
                    );
                  })}
                  <span className="text-xs text-secondary mr-2 tabular-nums">
                    {toPersianDigits(activeIndex + 1)} از {toPersianDigits(total)}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 flex items-center justify-center">
            <motion.div
              style={{ rotate: circleRotate, scale: ringScale }}
              className="relative w-64 h-64 sm:w-88 sm:h-88 flex items-center justify-center"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFact.id}
                  initial={{ opacity: 0, scale: 0.62, y: 30 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.72, y: -30 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="relative w-full h-full rounded-full border-2 border-gold/45 bg-surface/80 flex flex-col items-center justify-center text-center p-8 shadow-[0_24px_70px_rgba(31,26,23,0.1)]"
                >
                  <div className="absolute inset-3.5 rounded-full border border-dashed border-ruby/35 pointer-events-none" />
                  <div className="mb-4 scale-125">
                    <FactEmblem emblemKey={activeFact.emblemKey} />
                  </div>
                  <span className="font-display text-4xl sm:text-5xl text-ruby/85 tabular-nums mb-2">
                    {toPersianDigits(String(activeIndex + 1).padStart(2, "0"))}
                  </span>
                  <span className="text-sm sm:text-base font-bold text-primary max-w-[200px]">
                    {activeFact.title}
                  </span>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
