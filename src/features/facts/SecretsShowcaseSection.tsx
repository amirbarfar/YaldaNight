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

const ORBIT_ANGLES = [0, 90, 180, 270];
const DEGREE_TICKS = Array.from({ length: 24 }, (_, i) => i * 15).map((deg) => {
  const rad = (deg * Math.PI) / 180;
  return {
    deg,
    x1: Number((160 + Math.cos(rad) * 142).toFixed(2)),
    y1: Number((160 + Math.sin(rad) * 142).toFixed(2)),
    x2: Number((160 + Math.cos(rad) * (deg % 45 === 0 ? 152 : 147)).toFixed(2)),
    y2: Number((160 + Math.sin(rad) * (deg % 45 === 0 ? 152 : 147)).toFixed(2)),
  };
});

export function SecretsShowcaseSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    restDelta: 0.001,
  });

  const outerRingRotate = useTransform(smoothProgress, [0, 1], [0, 140]);
  const midRingRotate = useTransform(smoothProgress, [0, 1], [0, -110]);
  const innerStarRotate = useTransform(smoothProgress, [0, 1], [0, 220]);
  const dialScale = useTransform(smoothProgress, [0, 0.5, 1], [0.92, 1.06, 0.96]);
  const progressBarScaleX = useTransform(smoothProgress, [0, 1], [0.25, 1]);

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
            اسطرلابِ رازهای یلدا
          </h2>
          <p className="text-xs sm:text-sm text-secondary">
            با اسکرول، چرخِ نجومی می‌چرخد و رازهای پنهانِ تاریخ را باز می‌کند
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFact.id}
                initial={{ opacity: 0, x: 32, filter: "blur(5px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: -24, filter: "blur(5px)" }}
                transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-5 text-right"
              >
                <div className="flex items-center gap-3">
                  <span className="font-display text-3xl sm:text-4xl text-ruby tabular-nums">
                    {toPersianDigits(String(activeIndex + 1).padStart(2, "0"))}
                  </span>
                  <span className="h-px w-10 bg-gold/50" />
                  <span className="text-xs sm:text-sm font-bold text-gold">
                    {activeFact.title}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-4xl font-black text-primary leading-snug">
                  {activeFact.question}
                </h3>

                <p className="border-r-2 border-ruby/70 pr-4 text-base sm:text-lg text-primary/90 leading-9">
                  {activeFact.fact}
                </p>

                <div className="pt-4 space-y-3">
                  <div className="h-1 w-full max-w-xs bg-gold-subtle/40 rounded-full overflow-hidden">
                    <motion.div
                      style={{ scaleX: progressBarScaleX }}
                      className="h-full origin-right bg-gradient-to-l from-ruby to-gold"
                    />
                  </div>
                  <div className="flex items-center gap-3">
                    {YALDA_FACTS.map((fact, idx) => {
                      const isCurrent = idx === activeIndex;
                      return (
                        <button
                          key={fact.id}
                          type="button"
                          onClick={() => handleJump(idx)}
                          className={`text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                            isCurrent
                              ? "text-ruby"
                              : "text-secondary/60 hover:text-primary"
                          }`}
                        >
                          {toPersianDigits(String(idx + 1).padStart(2, "0"))}
                        </button>
                      );
                    })}
                    <span className="text-xs text-secondary mr-2 tabular-nums">
                      ({toPersianDigits(activeIndex + 1)} از {toPersianDigits(total)})
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 flex items-center justify-center">
            <motion.div
              style={{ scale: dialScale }}
              className="relative w-72 h-72 sm:w-96 sm:h-96 flex items-center justify-center"
            >
              <svg
                viewBox="0 0 320 320"
                className="w-full h-full overflow-visible"
                fill="none"
              >
                <motion.g
                  style={{
                    rotate: outerRingRotate,
                    transformOrigin: "160px 160px",
                  }}
                >
                  <circle
                    cx="160"
                    cy="160"
                    r="150"
                    stroke="var(--accent-gold)"
                    strokeWidth="1.2"
                    strokeOpacity="0.45"
                  />
                  <circle
                    cx="160"
                    cy="160"
                    r="138"
                    stroke="var(--accent-gold)"
                    strokeWidth="1"
                    strokeOpacity="0.35"
                    strokeDasharray="3 6"
                  />
                  {DEGREE_TICKS.map((tick) => (
                    <line
                      key={tick.deg}
                      x1={tick.x1}
                      y1={tick.y1}
                      x2={tick.x2}
                      y2={tick.y2}
                      stroke="var(--accent-gold)"
                      strokeWidth={tick.deg % 45 === 0 ? "1.6" : "1"}
                      strokeOpacity="0.7"
                    />
                  ))}
                </motion.g>

                <motion.g
                  style={{
                    rotate: midRingRotate,
                    transformOrigin: "160px 160px",
                  }}
                >
                  <circle
                    cx="160"
                    cy="160"
                    r="112"
                    stroke="var(--accent-ruby)"
                    strokeWidth="1.4"
                    strokeOpacity="0.45"
                    strokeDasharray="8 6"
                  />
                  <rect
                    x="84"
                    y="84"
                    width="152"
                    height="152"
                    stroke="var(--accent-gold)"
                    strokeWidth="1"
                    strokeOpacity="0.35"
                  />
                  <rect
                    x="84"
                    y="84"
                    width="152"
                    height="152"
                    stroke="var(--accent-ruby)"
                    strokeWidth="1"
                    strokeOpacity="0.3"
                    transform="rotate(45 160 160)"
                  />
                </motion.g>

                <motion.g
                  style={{
                    rotate: innerStarRotate,
                    transformOrigin: "160px 160px",
                  }}
                >
                  <circle
                    cx="160"
                    cy="160"
                    r="74"
                    stroke="var(--accent-gold)"
                    strokeWidth="1.3"
                    strokeOpacity="0.6"
                  />
                  {ORBIT_ANGLES.map((deg) => (
                    <line
                      key={deg}
                      x1="160"
                      y1="72"
                      x2="160"
                      y2="92"
                      stroke="var(--accent-ruby)"
                      strokeWidth="1.5"
                      transform={`rotate(${deg} 160 160)`}
                    />
                  ))}
                </motion.g>
              </svg>

              {YALDA_FACTS.map((fact, idx) => {
                const angleRad = ((idx * 90 - 90) * Math.PI) / 180;
                const radiusPct = 46;
                const leftPct = 50 + Math.cos(angleRad) * radiusPct;
                const topPct = 50 + Math.sin(angleRad) * radiusPct;
                const isActive = idx === activeIndex;

                return (
                  <motion.button
                    key={fact.id}
                    type="button"
                    onClick={() => handleJump(idx)}
                    aria-label={fact.title}
                    style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                    animate={{ scale: isActive ? 1.25 : 0.92 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full border flex items-center justify-center text-xs font-bold tabular-nums cursor-pointer transition-colors ${
                      isActive
                        ? "bg-ruby text-[#FAF6EE] border-gold shadow-[0_0_24px_rgba(155,27,48,0.45)]"
                        : "bg-main text-secondary border-gold/50 hover:border-ruby hover:text-ruby"
                    }`}
                  >
                    {toPersianDigits(idx + 1)}
                  </motion.button>
                );
              })}

              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeFact.id}
                    initial={{ opacity: 0, scale: 0.7, rotate: -12 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.7, rotate: 12 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-main/95 border border-gold/55 shadow-[0_12px_36px_rgba(31,26,23,0.12)] flex flex-col items-center justify-center text-center p-3"
                  >
                    <FactEmblem emblemKey={activeFact.emblemKey} />
                    <span className="font-display text-lg text-ruby mt-1 tabular-nums">
                      {toPersianDigits(String(activeIndex + 1).padStart(2, "0"))}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
