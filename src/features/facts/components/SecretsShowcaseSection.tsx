"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { padTwoDigitsPersian } from "@/lib/persian";
import { useSecretsShowcase } from "../hooks/useSecretsShowcase";
import { FactEmblem } from "./FactEmblem";
import { SecretLightbox } from "./SecretLightbox";

export function SecretsShowcaseSection() {
  const {
    facts,
    activeIndex,
    setActiveIndex,
    activeFact,
    prevIndex,
    nextIndex,
    prevFact,
    nextFact,
    isLightboxOpen,
    openLightbox,
    closeLightbox,
    handleKeyDown,
  } = useSecretsShowcase();

  return (
    <section
      id="secrets"
      onKeyDown={handleKeyDown}
      className="relative py-14 sm:py-28 px-4 sm:px-8 max-w-6xl mx-auto"
    >
      <SectionHeader
        eyebrow="گنجینه اسرارِ شب چله"
        title="رازهای پنهانِ یلدا"
        subtitle="پشتِ هر رسم و نشانه‌ی یلدا، داستانی از برابری، دانشِ نجوم و ستایشِ روشنایی نهفته است"
        animated={false}
      />

      <div
        role="tablist"
        aria-label="فهرست رازهای یلدا"
        className="grid grid-cols-2 lg:grid-cols-4 border-b border-gold/25 mb-6 sm:mb-10"
      >
        {facts.map((fact, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={fact.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(idx)}
              className={`relative group flex items-center gap-2 sm:gap-3 py-3 sm:py-4 px-2 sm:px-4 text-right transition-colors cursor-pointer ${
                isActive ? "text-primary" : "text-secondary hover:text-primary"
              }`}
            >
              <span
                className={`font-display text-base sm:text-2xl tabular-nums transition-colors ${
                  isActive ? "text-ruby" : "text-gold/75 group-hover:text-gold"
                }`}
              >
                {padTwoDigitsPersian(idx + 1)}
              </span>

              <div className="min-w-0 flex-1">
                <span
                  className={`block text-[11.5px] sm:text-sm font-bold truncate ${
                    isActive ? "text-ruby" : "text-primary/85"
                  }`}
                >
                  {fact.title}
                </span>
                <span className="hidden sm:block text-[11px] text-secondary truncate mt-0.5">
                  {fact.eraTag}
                </span>
              </div>

              <FactEmblem
                emblemKey={fact.emblemKey}
                className={`w-4 h-4 sm:w-5 sm:h-5 shrink-0 transition-opacity ${
                  isActive ? "opacity-100" : "opacity-50 group-hover:opacity-85"
                }`}
              />

              {isActive && (
                <motion.span
                  layoutId="secret-active-underline"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-x-0 -bottom-px h-[2px] bg-ruby"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-gold/30 bg-main shadow-[0_22px_55px_rgba(31,26,23,0.08)]">
        <div
          className="absolute inset-0 pointer-events-none select-none"
          aria-hidden="true"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFact.id}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
              className="absolute inset-0"
            >
              <Image
                src={activeFact.image}
                alt=""
                fill
                sizes="(max-width: 1200px) 100vw, 1152px"
                className="object-cover object-center"
                priority={activeIndex === 0}
              />
            </motion.div>
          </AnimatePresence>

          <div className="absolute inset-0 bg-main/84 lg:bg-transparent lg:bg-gradient-to-l lg:from-main/[0.94] lg:via-main/[0.84] lg:to-main/[0.45]" />
          <div className="absolute inset-0 bg-gradient-to-b from-main/60 via-transparent to-main/90" />
        </div>

        <div
          className="absolute inset-2.5 sm:inset-4 border border-gold/20 rounded-xl sm:rounded-2xl pointer-events-none z-10"
          aria-hidden="true"
        />

        <div className="relative z-20 p-5 sm:p-10 lg:p-14 text-right">
          <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 mb-4 sm:mb-6">
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="font-display text-2xl sm:text-4xl text-ruby tabular-nums">
                {padTwoDigitsPersian(activeIndex + 1)}
              </span>
              <span className="h-3.5 sm:h-4 w-px bg-gold/45" aria-hidden="true" />
              <FactEmblem
                emblemKey={activeFact.emblemKey}
                className="w-5 h-5 sm:w-6 sm:h-6 shrink-0"
              />
              <span className="text-[11px] sm:text-sm font-medium text-gold">
                {activeFact.eraTag}
              </span>
            </div>

            <button
              type="button"
              onClick={openLightbox}
              className="inline-flex items-center gap-1.5 rounded-full bg-main/85 backdrop-blur-sm border border-gold/35 px-3 py-1 sm:px-3.5 sm:py-1.5 text-[11px] sm:text-xs font-medium text-primary hover:border-ruby/50 hover:text-ruby transition-colors cursor-pointer"
            >
              <span>مشاهده کامل نگاره</span>
              <span aria-hidden="true">↗</span>
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.article
              key={activeFact.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
              className="max-w-3xl space-y-4 sm:space-y-5"
            >
              <h3 className="font-display text-xl sm:text-4xl lg:text-[2.6rem] text-primary leading-snug">
                {activeFact.question}
              </h3>

              <div className="space-y-3 sm:space-y-4">
                <p className="text-[14.5px] sm:text-[17px] text-primary/95 leading-7 sm:leading-9">
                  {activeFact.fact}
                </p>
                <p className="text-[13px] sm:text-base text-primary/80 leading-7 sm:leading-8">
                  {activeFact.deepDive}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-7 pt-4 sm:pt-6 border-t border-gold/30">
                {activeFact.details.map((item) => (
                  <div key={item.label} className="space-y-1 sm:space-y-1.5">
                    <span className="block text-xs font-bold text-ruby">
                      {item.label}
                    </span>
                    <p className="text-xs sm:text-[13px] text-primary/85 leading-6">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-1 sm:pt-2 flex items-start gap-2.5 text-xs sm:text-sm text-primary/90 leading-6 sm:leading-7">
                <span className="text-gold shrink-0 mt-0.5" aria-hidden="true">
                  ◆
                </span>
                <p>
                  <span className="font-bold text-ruby ml-1.5">ردپای امروز:</span>
                  {activeFact.todayEcho}
                </p>
              </div>
            </motion.article>
          </AnimatePresence>

          <div className="mt-6 sm:mt-9 pt-4 sm:pt-5 border-t border-gold/25 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setActiveIndex(prevIndex)}
              className="group inline-flex items-center gap-2 text-xs sm:text-sm text-secondary hover:text-primary transition-colors cursor-pointer"
            >
              <span aria-hidden="true">→</span>
              <span>
                <span className="font-medium">راز قبلی</span>
                <span className="hidden sm:inline text-secondary/75 group-hover:text-secondary">
                  {" "}
                  — {prevFact.title}
                </span>
              </span>
            </button>

            <span className="hidden md:inline text-[11px] text-secondary/80">
              {activeFact.imageCaption}
            </span>

            <button
              type="button"
              onClick={() => setActiveIndex(nextIndex)}
              className="group inline-flex items-center gap-2 text-xs sm:text-sm text-ruby hover:text-primary transition-colors cursor-pointer"
            >
              <span>
                <span className="font-bold">راز بعدی</span>
                <span className="hidden sm:inline text-ruby/75 group-hover:text-primary">
                  {" "}
                  — {nextFact.title}
                </span>
              </span>
              <span aria-hidden="true">←</span>
            </button>
          </div>
        </div>
      </div>

      <SecretLightbox
        fact={activeFact}
        isOpen={isLightboxOpen}
        onClose={closeLightbox}
      />
    </section>
  );
}
