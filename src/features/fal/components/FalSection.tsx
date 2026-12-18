"use client";

import { AnimatePresence, motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { toPersianDigits } from "@/lib/persian";
import { useFalDivination } from "../hooks/useFalDivination";
import { STORY_THEMES } from "../services/fal.service";
import { FalOrbEmblem } from "./FalOrbEmblem";
import { StoryCardPreview } from "./StoryCardPreview";

export function FalSection() {
  const {
    selectedPoem,
    isDivining,
    shufflingVerse,
    isDownloading,
    copiedFal,
    customWish,
    setCustomWish,
    themeId,
    setThemeId,
    cardRef,
    drawFortune,
    downloadStory,
    copyPoem,
  } = useFalDivination();

  return (
    <section
      id="fal"
      className="scroll-mt-16 py-14 sm:py-32 px-4 sm:px-8 max-w-6xl mx-auto"
    >
      <SectionHeader
        title="تفال به دیوان حافظ"
        subtitle="نیت کنید، فال شب یلدای خود را بگیرید و کارت استوری اختصاصی‌اش را با طرح دلخواه برای دوستانتان بفرستید."
        titleClassName="text-3xl sm:text-5xl text-ruby"
        className="max-w-xl mb-8 sm:mb-14"
      />

      <AnimatePresence mode="wait">
        {!selectedPoem && !isDivining && (
          <motion.div
            key="fal-idle"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="py-4 sm:py-14 px-2 sm:px-6 text-center flex flex-col items-center"
          >
            <FalOrbEmblem />

            <h3 className="font-display text-xl sm:text-3xl text-primary mb-2.5 sm:mb-3">
              چشم‌ها را ببندید و نیت کنید
            </h3>
            <p className="text-[13.5px] sm:text-sm text-secondary max-w-md leading-7 sm:leading-relaxed mb-7 sm:mb-8">
              در سنت شب چله، دیوان حافظ با دلِ صاف و نیت روشن گشوده می‌شود تا
              پیامی از امید و روشنایی برای سال پیش رو دریافت کنید.
            </p>

            <motion.button
              type="button"
              onClick={drawFortune}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="group relative inline-flex items-center gap-3 border border-ruby/55 bg-surface px-8 sm:px-9 py-3 sm:py-3.5 text-sm sm:text-base font-bold text-ruby transition-colors hover:bg-ruby hover:text-[#FAF6EE] cursor-pointer"
            >
              <span className="absolute inset-1 border border-gold/30 pointer-events-none" />
              <span>نیت کن و فال بگیر</span>
            </motion.button>
          </motion.div>
        )}

        {isDivining && (
          <motion.div
            key="fal-loading"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.03 }}
            transition={{ duration: 0.35 }}
            className="py-14 sm:py-24 px-4 sm:px-6 text-center flex flex-col items-center justify-center"
          >
            <motion.div
              animate={{ rotate: 360, scale: [1, 1.12, 1] }}
              transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-gold border-t-ruby mb-5 sm:mb-6"
            />
            <p className="text-sm sm:text-lg font-bold text-primary mb-2">
              در حال گشودن دیوان خواجه شیراز...
            </p>
            <p className="font-nastaliq text-2xl sm:text-3xl font-normal text-ruby/85 min-h-12 sm:min-h-14 flex items-center justify-center leading-[2]">
              {shufflingVerse}
            </p>
          </motion.div>
        )}

        {selectedPoem && !isDivining && (
          <motion.div
            key={`fal-result-${selectedPoem.id}`}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center"
          >
            <div className="lg:col-span-6 space-y-6 sm:space-y-8">
              <div>
                <span className="block text-xs font-bold text-gold mb-2.5 sm:mb-3">
                  غزل شماره {toPersianDigits(selectedPoem.ghazalNumber)} —{" "}
                  <span className="text-ruby">{selectedPoem.mood}</span>
                </span>

                <div className="space-y-1.5 sm:space-y-2 border-r-2 border-ruby/70 pr-4 sm:pr-5 py-1">
                  <p className="font-nastaliq text-2xl sm:text-4xl font-normal text-primary leading-[2.05] sm:leading-[2.2]">
                    {selectedPoem.firstHemistich}
                  </p>
                  <p className="font-nastaliq text-2xl sm:text-4xl font-normal text-ruby leading-[2.05] sm:leading-[2.2]">
                    {selectedPoem.secondHemistich}
                  </p>
                </div>
              </div>

              <p className="text-[13.5px] sm:text-base text-secondary leading-7 sm:leading-8">
                {selectedPoem.interpretation}
              </p>

              <div className="space-y-4 sm:space-y-5 pt-2 border-t border-gold-subtle">
                <div className="flex items-center justify-between gap-4 pt-2.5 sm:pt-3">
                  <span className="text-xs font-medium text-secondary">
                    رنگ کارت استوری
                  </span>
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    {STORY_THEMES.map((theme) => {
                      const isSelected = theme.id === themeId;
                      return (
                        <button
                          key={theme.id}
                          type="button"
                          onClick={() => setThemeId(theme.id)}
                          title={theme.label}
                          aria-label={theme.label}
                          className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full border transition-transform cursor-pointer ${
                            isSelected
                              ? "scale-115 ring-2 ring-ruby ring-offset-2 ring-offset-main border-gold"
                              : "border-gold/50 hover:scale-105"
                          }`}
                          style={{ backgroundColor: theme.bg }}
                        />
                      );
                    })}
                  </div>
                </div>

                <div>
                  <input
                    id="custom-wish"
                    type="text"
                    maxLength={42}
                    value={customWish}
                    onChange={(e) => setCustomWish(e.target.value)}
                    placeholder="نام یا آرزوی خود را روی کارت بنویسید (اختیاری)..."
                    aria-label="نام یا آرزوی کوتاه"
                    className="w-full border-b border-gold/45 bg-transparent py-2 sm:py-2.5 px-1 text-[13.5px] sm:text-sm text-primary placeholder:text-secondary/60 focus:border-ruby focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-1">
                <motion.button
                  type="button"
                  onClick={downloadStory}
                  disabled={isDownloading}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="relative border border-ruby/55 bg-surface px-6 sm:px-7 py-2.5 sm:py-3 text-[13px] sm:text-sm font-bold text-ruby transition-colors hover:bg-ruby hover:text-[#FAF6EE] disabled:opacity-60 cursor-pointer"
                >
                  <span className="absolute inset-1 border border-gold/30 pointer-events-none" />
                  <span>
                    {isDownloading
                      ? "در حال آماده‌سازی..."
                      : "دریافت کارت استوری"}
                  </span>
                </motion.button>

                <button
                  type="button"
                  onClick={copyPoem}
                  className="text-xs sm:text-sm font-medium text-primary border-b border-gold/50 pb-0.5 hover:text-ruby hover:border-ruby transition-colors cursor-pointer"
                >
                  {copiedFal ? "کپی شد ✓" : "کپی متن فال"}
                </button>

                <button
                  type="button"
                  onClick={drawFortune}
                  className="text-xs sm:text-sm font-medium text-secondary hover:text-primary border-b border-transparent hover:border-gold/50 pb-0.5 transition-colors cursor-pointer"
                >
                  نیت دوباره ↺
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.94, rotate: -1 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
              >
                <StoryCardPreview
                  ref={cardRef}
                  poem={selectedPoem}
                  customWish={customWish}
                  themeId={themeId}
                />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
