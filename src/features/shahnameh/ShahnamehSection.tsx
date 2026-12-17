"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SHAHNAMEH_TALES } from "@/data/shahnameh";
import { toPersianDigits } from "@/lib/persian";
import { BookArtPage, BookTextPage } from "./ShahnamehBookPages";

const SHORT_TITLES = [
  "کاوه آهنگر",
  "زال و سیمرغ",
  "هفت‌خوان رستم",
  "آرش کمانگیر",
  "سیاوش",
  "نوروز جمشید",
  "وفاداری رخش",
];

interface FlipState {
  direction: "next" | "prev";
  targetIndex: number;
  mode: "auto" | "drag";
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function ShahnamehSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [flipState, setFlipState] = useState<FlipState | null>(null);
  const [mobileDirection, setMobileDirection] = useState(1);

  const bookRef = useRef<HTMLDivElement>(null);
  const leafRef = useRef<HTMLDivElement>(null);
  const sheenFrontRef = useRef<HTMLDivElement>(null);
  const sheenBackRef = useRef<HTMLDivElement>(null);
  const underShadowRef = useRef<HTMLDivElement>(null);

  const progressRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const dragSessionRef = useRef<{
    startX: number;
    direction: "next" | "prev" | null;
    targetIndex: number | null;
  } | null>(null);

  const total = SHAHNAMEH_TALES.length;
  const activeTale = SHAHNAMEH_TALES[selectedIndex];

  const applyProgressStyles = (
    p: number,
    direction: "next" | "prev"
  ) => {
    progressRef.current = p;
    const angle = direction === "next" ? p * 180 : -p * 180;
    const sheen = Math.sin(p * Math.PI) * 0.36;
    const shadow = Math.sin(p * Math.PI) * 0.28;

    if (leafRef.current) {
      leafRef.current.style.transform = `rotateY(${angle}deg)`;
    }
    if (sheenFrontRef.current) {
      sheenFrontRef.current.style.opacity = String(sheen);
    }
    if (sheenBackRef.current) {
      sheenBackRef.current.style.opacity = String(sheen);
    }
    if (underShadowRef.current) {
      underShadowRef.current.style.opacity = String(shadow);
    }
  };

  const runProgressAnimation = (
    from: number,
    to: number,
    durationMs: number,
    direction: "next" | "prev",
    onDone: () => void
  ) => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
    }

    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const rawT = Math.min(1, elapsed / durationMs);
      const eased = easeInOutCubic(rawT);
      const current = from + (to - from) * eased;
      applyProgressStyles(current, direction);

      if (rawT < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        rafRef.current = null;
        onDone();
      }
    };

    rafRef.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!flipState || flipState.mode !== "auto") return;

    applyProgressStyles(0, flipState.direction);
    const id = requestAnimationFrame(() => {
      runProgressAnimation(0, 1, 880, flipState.direction, () => {
        setSelectedIndex(flipState.targetIndex);
        setFlipState(null);
        progressRef.current = 0;
      });
    });

    return () => {
      cancelAnimationFrame(id);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [flipState]);

  const triggerFlip = (nextIndex: number) => {
    if (
      flipState !== null ||
      nextIndex === selectedIndex ||
      nextIndex < 0 ||
      nextIndex >= total
    ) {
      return;
    }

    const direction: "next" | "prev" =
      nextIndex > selectedIndex ? "next" : "prev";
    setMobileDirection(direction === "next" ? 1 : -1);

    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setSelectedIndex(nextIndex);
      return;
    }

    progressRef.current = 0;
    setFlipState({ direction, targetIndex: nextIndex, mode: "auto" });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (flipState !== null || !bookRef.current) return;
    if ((e.target as HTMLElement).closest("button")) return;

    dragSessionRef.current = {
      startX: e.clientX,
      direction: null,
      targetIndex: null,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const session = dragSessionRef.current;
    if (!session || !bookRef.current) return;

    const deltaX = e.clientX - session.startX;

    if (!session.direction) {
      if (Math.abs(deltaX) < 6) return;

      if (deltaX > 0 && selectedIndex < total - 1) {
        session.direction = "next";
        session.targetIndex = selectedIndex + 1;
        progressRef.current = 0;
        setFlipState({
          direction: "next",
          targetIndex: session.targetIndex,
          mode: "drag",
        });
      } else if (deltaX < 0 && selectedIndex > 0) {
        session.direction = "prev";
        session.targetIndex = selectedIndex - 1;
        progressRef.current = 0;
        setFlipState({
          direction: "prev",
          targetIndex: session.targetIndex,
          mode: "drag",
        });
      } else {
        return;
      }
    }

    const bookWidth = bookRef.current.offsetWidth || 800;
    const rawProgress =
      session.direction === "next"
        ? deltaX / (bookWidth * 0.44)
        : -deltaX / (bookWidth * 0.44);
    const clamped = Math.max(0, Math.min(1, rawProgress));
    applyProgressStyles(clamped, session.direction);
  };

  const handlePointerUp = () => {
    const session = dragSessionRef.current;
    if (!session) return;
    dragSessionRef.current = null;

    if (!session.direction || session.targetIndex === null) {
      setFlipState(null);
      progressRef.current = 0;
      return;
    }

    const dir = session.direction;
    const targetIdx = session.targetIndex;
    const currentProgress = progressRef.current;

    if (currentProgress > 0.25) {
      runProgressAnimation(currentProgress, 1, 460, dir, () => {
        setSelectedIndex(targetIdx);
        setFlipState(null);
        progressRef.current = 0;
      });
    } else {
      runProgressAnimation(currentProgress, 0, 320, dir, () => {
        setFlipState(null);
        progressRef.current = 0;
      });
    }
  };

  const leftBaseIndex =
    flipState?.direction === "next" ? flipState.targetIndex : selectedIndex;
  const rightBaseIndex =
    flipState?.direction === "prev" ? flipState.targetIndex : selectedIndex;

  return (
    <section
      id="shahnameh"
      className="scroll-mt-16 py-24 sm:py-32 px-5 sm:px-8 max-w-5xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7 }}
        className="text-center max-w-2xl mx-auto mb-10"
      >
        <h2 className="font-display text-4xl sm:text-5xl text-primary mb-3">
          کتابِ قصه‌های شب چله
        </h2>
        <p className="text-sm sm:text-base text-secondary leading-relaxed">
          صفحهٔ کتاب را به راست یا چپ بکشید (یا دکمه‌های ورق را بزنید)؛ همان
          قصه‌هایی که بزرگان در شب یلدا گردِ کرسی می‌خواندند.
        </p>
      </motion.div>

      <nav
        aria-label="فهرست حکایت‌ها"
        className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 border-b border-gold-subtle pb-4 mb-10"
      >
        {SHAHNAMEH_TALES.map((tale, index) => {
          const isActive = index === selectedIndex;
          return (
            <button
              key={tale.id}
              type="button"
              onClick={() => triggerFlip(index)}
              className={`relative pb-1.5 text-xs sm:text-sm transition-colors cursor-pointer ${
                isActive
                  ? "text-ruby font-bold"
                  : "text-secondary hover:text-primary font-medium"
              }`}
            >
              <span className="ml-1 text-[11px] text-gold tabular-nums">
                {toPersianDigits(index + 1)}.
              </span>
              <span>{SHORT_TITLES[index] ?? tale.title}</span>
              {isActive && (
                <motion.span
                  layoutId="bookIndexUnderline"
                  transition={{ type: "spring", stiffness: 300, damping: 28 }}
                  className="absolute bottom-0 right-0 left-0 h-0.5 bg-ruby"
                />
              )}
            </button>
          );
        })}
      </nav>

      <div className="lg:hidden [perspective:1400px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTale.id}
            initial={{
              opacity: 0,
              rotateY: mobileDirection > 0 ? -35 : 35,
              scale: 0.96,
            }}
            animate={{ opacity: 1, rotateY: 0, scale: 1 }}
            exit={{
              opacity: 0,
              rotateY: mobileDirection > 0 ? 35 : -35,
              scale: 0.96,
            }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border-2 border-gold/45 bg-surface overflow-hidden shadow-[0_20px_50px_rgba(31,26,23,0.12)]"
          >
            <BookTextPage tale={activeTale} index={selectedIndex} total={total} />
            <BookArtPage
              tale={activeTale}
              index={selectedIndex}
              total={total}
              onPrev={() => triggerFlip(selectedIndex - 1)}
              onNext={() => triggerFlip(selectedIndex + 1)}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="hidden lg:block relative">
        <div
          className="absolute -bottom-2 inset-x-3 h-6 rounded-b-2xl border border-gold/30 bg-surface/85 -z-10"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-4 inset-x-6 h-6 rounded-b-2xl border border-gold/20 bg-surface/55 -z-20"
          aria-hidden="true"
        />

        <div
          ref={bookRef}
          dir="ltr"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{ perspective: "1600px" }}
          className="relative grid grid-cols-2 min-h-[540px] rounded-2xl border-2 border-gold/50 bg-surface shadow-[0_28px_72px_rgba(31,26,23,0.15)] overflow-visible cursor-grab active:cursor-grabbing select-none"
        >
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-5 h-12 bg-ruby z-40 shadow-md pointer-events-none"
            style={{
              clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%)",
            }}
            aria-hidden="true"
          />

          <div
            className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-10 bg-gradient-to-r from-black/[0.02] via-black/[0.14] to-black/[0.02] pointer-events-none z-30"
            aria-hidden="true"
          />

          <div className="relative h-full border-r border-gold-subtle rounded-l-[14px] overflow-hidden">
            <BookArtPage
              tale={SHAHNAMEH_TALES[leftBaseIndex]}
              index={leftBaseIndex}
              total={total}
              onPrev={() => triggerFlip(selectedIndex - 1)}
              onNext={() => triggerFlip(selectedIndex + 1)}
            />
          </div>

          <div className="relative h-full rounded-r-[14px] overflow-hidden">
            <BookTextPage
              tale={SHAHNAMEH_TALES[rightBaseIndex]}
              index={rightBaseIndex}
              total={total}
            />
          </div>

          {flipState && (
            <div
              ref={underShadowRef}
              style={{ opacity: 0 }}
              className="absolute inset-0 rounded-[14px] bg-black pointer-events-none z-10"
              aria-hidden="true"
            />
          )}

          {flipState?.direction === "next" && (
            <div
              ref={leafRef}
              style={{
                transformOrigin: "right center",
                transformStyle: "preserve-3d",
                transform: "rotateY(0deg)",
                willChange: "transform",
              }}
              className="absolute top-0 bottom-0 left-0 w-1/2 z-20 pointer-events-none"
            >
              <div
                style={{
                  backfaceVisibility: "hidden",
                  transform: "translateZ(1px)",
                }}
                className="absolute inset-0 rounded-l-[14px] border-r border-gold-subtle shadow-[-14px_10px_34px_rgba(31,26,23,0.22)]"
              >
                <BookArtPage
                  tale={SHAHNAMEH_TALES[selectedIndex]}
                  index={selectedIndex}
                  total={total}
                />
                <div
                  ref={sheenFrontRef}
                  style={{ opacity: 0 }}
                  className="absolute inset-0 rounded-l-[14px] bg-gradient-to-l from-black/40 via-transparent to-white/25 pointer-events-none"
                />
              </div>

              <div
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg) translateZ(1px)",
                }}
                className="absolute inset-0 rounded-r-[14px] border-l border-gold-subtle shadow-[14px_10px_34px_rgba(31,26,23,0.22)]"
              >
                <BookTextPage
                  tale={SHAHNAMEH_TALES[flipState.targetIndex]}
                  index={flipState.targetIndex}
                  total={total}
                />
                <div
                  ref={sheenBackRef}
                  style={{ opacity: 0 }}
                  className="absolute inset-0 rounded-r-[14px] bg-gradient-to-r from-black/40 via-transparent to-white/25 pointer-events-none"
                />
              </div>
            </div>
          )}

          {flipState?.direction === "prev" && (
            <div
              ref={leafRef}
              style={{
                transformOrigin: "left center",
                transformStyle: "preserve-3d",
                transform: "rotateY(0deg)",
                willChange: "transform",
              }}
              className="absolute top-0 bottom-0 left-1/2 w-1/2 z-20 pointer-events-none"
            >
              <div
                style={{
                  backfaceVisibility: "hidden",
                  transform: "translateZ(1px)",
                }}
                className="absolute inset-0 rounded-r-[14px] border-l border-gold-subtle shadow-[14px_10px_34px_rgba(31,26,23,0.22)]"
              >
                <BookTextPage
                  tale={SHAHNAMEH_TALES[selectedIndex]}
                  index={selectedIndex}
                  total={total}
                />
                <div
                  ref={sheenFrontRef}
                  style={{ opacity: 0 }}
                  className="absolute inset-0 rounded-r-[14px] bg-gradient-to-r from-black/40 via-transparent to-white/25 pointer-events-none"
                />
              </div>

              <div
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg) translateZ(1px)",
                }}
                className="absolute inset-0 rounded-l-[14px] border-r border-gold-subtle shadow-[-14px_10px_34px_rgba(31,26,23,0.22)]"
              >
                <BookArtPage
                  tale={SHAHNAMEH_TALES[flipState.targetIndex]}
                  index={flipState.targetIndex}
                  total={total}
                />
                <div
                  ref={sheenBackRef}
                  style={{ opacity: 0 }}
                  className="absolute inset-0 rounded-l-[14px] bg-gradient-to-l from-black/40 via-transparent to-white/25 pointer-events-none"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
