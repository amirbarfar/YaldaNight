"use client";

import { useRef, useState } from "react";
import {
  animate,
  AnimatePresence,
  motion,
  useMotionValue,
  useTransform,
} from "framer-motion";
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
}

export function ShahnamehSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [flipState, setFlipState] = useState<FlipState | null>(null);
  const [mobileDirection, setMobileDirection] = useState(1);

  const bookRef = useRef<HTMLDivElement>(null);
  const dragSessionRef = useRef<{
    startX: number;
    direction: "next" | "prev";
    targetIndex: number;
  } | null>(null);
  const isAnimatingRef = useRef(false);

  const flipProgress = useMotionValue(0);
  const leafRotateNext = useTransform(flipProgress, [0, 1], [0, 180]);
  const leafRotatePrev = useTransform(flipProgress, [0, 1], [0, -180]);
  const leafSkewNext = useTransform(flipProgress, [0, 0.5, 1], [0, -4, 0]);
  const leafSkewPrev = useTransform(flipProgress, [0, 0.5, 1], [0, 4, 0]);
  const leafScale = useTransform(flipProgress, [0, 0.5, 1], [1, 1.035, 1]);
  const leafSheenOpacity = useTransform(flipProgress, [0, 0.45, 0.55, 1], [0, 0.28, 0.28, 0]);
  const castShadowOpacity = useTransform(flipProgress, [0, 0.5, 1], [0, 0.3, 0]);

  const total = SHAHNAMEH_TALES.length;
  const activeTale = SHAHNAMEH_TALES[selectedIndex];

  const completeFlip = (targetIndex: number) => {
    setSelectedIndex(targetIndex);
    setFlipState(null);
    flipProgress.set(0);
    isAnimatingRef.current = false;
  };

  const triggerFlip = (nextIndex: number) => {
    if (
      isAnimatingRef.current ||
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

    isAnimatingRef.current = true;
    flipProgress.set(0);
    setFlipState({ direction, targetIndex: nextIndex });

    animate(flipProgress, 1, {
      duration: 0.88,
      ease: [0.24, 0.82, 0.28, 1],
      onComplete: () => completeFlip(nextIndex),
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isAnimatingRef.current || !bookRef.current) return;
    if ((e.target as HTMLElement).closest("button")) return;

    const rect = bookRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const isLeftHalf = clickX < rect.width / 2;

    if (isLeftHalf && selectedIndex < total - 1) {
      const targetIndex = selectedIndex + 1;
      dragSessionRef.current = {
        startX: e.clientX,
        direction: "next",
        targetIndex,
      };
      flipProgress.set(0);
      setFlipState({ direction: "next", targetIndex });
      e.currentTarget.setPointerCapture(e.pointerId);
    } else if (!isLeftHalf && selectedIndex > 0) {
      const targetIndex = selectedIndex - 1;
      dragSessionRef.current = {
        startX: e.clientX,
        direction: "prev",
        targetIndex,
      };
      flipProgress.set(0);
      setFlipState({ direction: "prev", targetIndex });
      e.currentTarget.setPointerCapture(e.pointerId);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const session = dragSessionRef.current;
    if (!session || !bookRef.current) return;

    const bookWidth = bookRef.current.offsetWidth || 800;
    const deltaX = e.clientX - session.startX;
    const rawProgress =
      session.direction === "next"
        ? deltaX / (bookWidth * 0.45)
        : -deltaX / (bookWidth * 0.45);
    const clamped = Math.max(0, Math.min(1, rawProgress));
    flipProgress.set(clamped);
  };

  const handlePointerUp = () => {
    const session = dragSessionRef.current;
    if (!session) return;
    dragSessionRef.current = null;

    const currentProgress = flipProgress.get();
    isAnimatingRef.current = true;

    if (currentProgress > 0.28) {
      animate(flipProgress, 1, {
        duration: 0.42,
        ease: [0.22, 1, 0.36, 1],
        onComplete: () => completeFlip(session.targetIndex),
      });
    } else {
      animate(flipProgress, 0, {
        duration: 0.3,
        ease: [0.22, 1, 0.36, 1],
        onComplete: () => {
          setFlipState(null);
          flipProgress.set(0);
          isAnimatingRef.current = false;
        },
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
          لبهٔ صفحه را بگیرید و روی کتاب بکشید تا واقعاً ورق بخورد؛ قصه‌هایی
          که بزرگان در شب یلدا گردِ کرسی می‌خواندند.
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
            initial={{ opacity: 0, rotateY: mobileDirection > 0 ? -35 : 35, scale: 0.96 }}
            animate={{ opacity: 1, rotateY: 0, scale: 1 }}
            exit={{ opacity: 0, rotateY: mobileDirection > 0 ? 35 : -35, scale: 0.96 }}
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
          className="relative grid grid-cols-2 min-h-[540px] rounded-2xl border-2 border-gold/50 bg-surface shadow-[0_28px_72px_rgba(31,26,23,0.15)] overflow-visible cursor-grab active:cursor-grabbing"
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
            <motion.div
              style={{ opacity: castShadowOpacity }}
              className="absolute inset-0 rounded-[14px] bg-black pointer-events-none z-10"
              aria-hidden="true"
            />
          )}

          {flipState?.direction === "next" && (
            <motion.div
              style={{
                rotateY: leafRotateNext,
                skewY: leafSkewNext,
                scale: leafScale,
                transformOrigin: "right center",
                transformStyle: "preserve-3d",
              }}
              className="absolute top-0 bottom-0 left-0 w-1/2 z-20 pointer-events-none"
            >
              <div
                style={{ backfaceVisibility: "hidden" }}
                className="absolute inset-0 rounded-l-[14px] border-r border-gold-subtle shadow-[-12px_8px_32px_rgba(31,26,23,0.2)]"
              >
                <BookArtPage
                  tale={SHAHNAMEH_TALES[selectedIndex]}
                  index={selectedIndex}
                  total={total}
                />
                <motion.div
                  style={{ opacity: leafSheenOpacity }}
                  className="absolute inset-0 rounded-l-[14px] bg-gradient-to-l from-black/35 via-transparent to-white/25 pointer-events-none"
                />
              </div>

              <div
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
                className="absolute inset-0 rounded-r-[14px] border-l border-gold-subtle shadow-[12px_8px_32px_rgba(31,26,23,0.2)]"
              >
                <BookTextPage
                  tale={SHAHNAMEH_TALES[flipState.targetIndex]}
                  index={flipState.targetIndex}
                  total={total}
                />
                <motion.div
                  style={{ opacity: leafSheenOpacity }}
                  className="absolute inset-0 rounded-r-[14px] bg-gradient-to-r from-black/35 via-transparent to-white/25 pointer-events-none"
                />
              </div>
            </motion.div>
          )}

          {flipState?.direction === "prev" && (
            <motion.div
              style={{
                rotateY: leafRotatePrev,
                skewY: leafSkewPrev,
                scale: leafScale,
                transformOrigin: "left center",
                transformStyle: "preserve-3d",
              }}
              className="absolute top-0 bottom-0 left-1/2 w-1/2 z-20 pointer-events-none"
            >
              <div
                style={{ backfaceVisibility: "hidden" }}
                className="absolute inset-0 rounded-r-[14px] border-l border-gold-subtle shadow-[12px_8px_32px_rgba(31,26,23,0.2)]"
              >
                <BookTextPage
                  tale={SHAHNAMEH_TALES[selectedIndex]}
                  index={selectedIndex}
                  total={total}
                />
                <motion.div
                  style={{ opacity: leafSheenOpacity }}
                  className="absolute inset-0 rounded-r-[14px] bg-gradient-to-r from-black/35 via-transparent to-white/25 pointer-events-none"
                />
              </div>

              <div
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
                className="absolute inset-0 rounded-l-[14px] border-r border-gold-subtle shadow-[-12px_8px_32px_rgba(31,26,23,0.2)]"
              >
                <BookArtPage
                  tale={SHAHNAMEH_TALES[flipState.targetIndex]}
                  index={flipState.targetIndex}
                  total={total}
                />
                <motion.div
                  style={{ opacity: leafSheenOpacity }}
                  className="absolute inset-0 rounded-l-[14px] bg-gradient-to-l from-black/35 via-transparent to-white/25 pointer-events-none"
                />
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
