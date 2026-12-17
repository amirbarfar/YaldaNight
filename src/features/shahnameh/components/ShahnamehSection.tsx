"use client";

import { AnimatePresence, motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { toPersianDigits } from "@/lib/persian";
import { useShahnamehBook } from "../hooks/useShahnamehBook";
import { SHAHNAMEH_SHORT_TITLES } from "../services/shahnameh.service";
import { BookArtPage, BookTextPage } from "./ShahnamehBookPages";

export function ShahnamehSection() {
  const {
    tales,
    total,
    selectedIndex,
    activeTale,
    flipState,
    mobileDirection,
    leftBaseIndex,
    rightBaseIndex,
    bookRef,
    leafRef,
    sheenFrontRef,
    sheenBackRef,
    underShadowRef,
    triggerFlip,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
  } = useShahnamehBook();

  return (
    <section
      id="shahnameh"
      className="scroll-mt-16 py-24 sm:py-32 px-5 sm:px-8 max-w-5xl mx-auto"
    >
      <SectionHeader
        title="کتابِ قصه‌های شب چله"
        subtitle="صفحهٔ کتاب را به راست یا چپ بکشید (یا دکمه‌های ورق را بزنید)؛ همان قصه‌هایی که بزرگان در شب یلدا گردِ کرسی می‌خواندند."
        className="max-w-2xl mb-10"
      />

      <nav
        aria-label="فهرست حکایت‌ها"
        className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 border-b border-gold-subtle pb-4 mb-10"
      >
        {tales.map((tale, index) => {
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
              <span>{SHAHNAMEH_SHORT_TITLES[index] ?? tale.title}</span>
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
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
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
            className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-10 bg-gradient-to-r from-black/[0.02] via-black/[0.14] to-black/[0.02] pointer-events-none z-30"
            aria-hidden="true"
          />

          <div className="relative h-full border-r border-gold-subtle rounded-l-[14px] overflow-hidden">
            <BookArtPage
              tale={tales[leftBaseIndex]}
              index={leftBaseIndex}
              total={total}
              onPrev={() => triggerFlip(selectedIndex - 1)}
              onNext={() => triggerFlip(selectedIndex + 1)}
            />
          </div>

          <div className="relative h-full rounded-r-[14px] overflow-hidden">
            <BookTextPage
              tale={tales[rightBaseIndex]}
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
                  tale={tales[selectedIndex]}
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
                  tale={tales[flipState.targetIndex]}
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
                  tale={tales[selectedIndex]}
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
                  tale={tales[flipState.targetIndex]}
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
