"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { toPng } from "html-to-image";
import hafezData from "@/data/hafez.json";
import { HafezPoem } from "@/types/yalda";
import { toPersianDigits } from "@/lib/persian";
import {
  STORY_THEMES,
  StoryCardPreview,
  StoryThemeId,
} from "./StoryCardPreview";

const POEMS = hafezData as HafezPoem[];

export function FalSection() {
  const [selectedPoem, setSelectedPoem] = useState<HafezPoem | null>(null);
  const [isDivining, setIsDivining] = useState(false);
  const [shufflingVerse, setShufflingVerse] = useState("");
  const [isDownloading, setIsDownloading] = useState(false);
  const [copiedFal, setCopiedFal] = useState(false);
  const [customWish, setCustomWish] = useState("");
  const [themeId, setThemeId] = useState<StoryThemeId>("parchment");
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isDivining) return;
    const interval = setInterval(() => {
      const randomPoem = POEMS[Math.floor(Math.random() * POEMS.length)];
      setShufflingVerse(randomPoem.firstHemistich);
    }, 140);
    return () => clearInterval(interval);
  }, [isDivining]);

  const drawFortune = () => {
    setIsDivining(true);
    setTimeout(() => {
      const nextPoem = POEMS[Math.floor(Math.random() * POEMS.length)];
      setSelectedPoem(nextPoem);
      setIsDivining(false);
    }, 1150);
  };

  const handleDownloadStory = async () => {
    if (!cardRef.current || isDownloading) return;
    setIsDownloading(true);
    const activeTheme =
      STORY_THEMES.find((item) => item.id === themeId) ?? STORY_THEMES[0];
    try {
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 3,
        backgroundColor: activeTheme.bg,
      });
      const link = document.createElement("a");
      link.download = `yalda-hafez-${selectedPoem?.ghazalNumber ?? "fal"}.png`;
      link.href = dataUrl;
      link.click();
    } finally {
      setIsDownloading(false);
    }
  };

  const handleCopyPoem = async () => {
    if (!selectedPoem) return;
    const text = `فال شب یلدا (غزل ${toPersianDigits(
      selectedPoem.ghazalNumber
    )} حافظ):\n\n${selectedPoem.firstHemistich}\n${
      selectedPoem.secondHemistich
    }\n\nتعبیر: ${selectedPoem.interpretation}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedFal(true);
      setTimeout(() => setCopiedFal(false), 2500);
    } catch {
    }
  };

  return (
    <section
      id="fal"
      className="scroll-mt-16 py-24 sm:py-32 px-5 sm:px-8 max-w-6xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7 }}
        className="text-center max-w-xl mx-auto mb-14"
      >
        <h2 className="font-display text-4xl sm:text-5xl text-ruby mb-3">
          تفال به دیوان حافظ
        </h2>
        <p className="text-sm sm:text-base text-secondary leading-relaxed">
          نیت کنید، فال شب یلدای خود را بگیرید و کارت استوری اختصاصی‌اش را با
          طرح دلخواه برای دوستانتان بفرستید.
        </p>
      </motion.div>

      <AnimatePresence mode="wait">
        {!selectedPoem && !isDivining && (
          <motion.div
            key="fal-idle"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="py-8 sm:py-14 px-6 text-center flex flex-col items-center"
          >
            <div className="relative w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center mb-6">
              <motion.svg
                viewBox="0 0 180 180"
                className="w-full h-full overflow-visible"
                fill="none"
                aria-hidden="true"
              >
                <g transform="translate(90, 90)">
                  <motion.circle
                    cx="0"
                    cy="0"
                    r="80"
                    stroke="var(--accent-gold)"
                    strokeWidth="1.2"
                    strokeDasharray="4 6"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
                  />
                  <motion.rect
                    x="-46"
                    y="-46"
                    width="92"
                    height="92"
                    stroke="var(--accent-gold)"
                    strokeWidth="1.3"
                    strokeOpacity="0.7"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 75, repeat: Infinity, ease: "linear" }}
                  />
                  <motion.rect
                    x="-46"
                    y="-46"
                    width="92"
                    height="92"
                    stroke="var(--accent-ruby)"
                    strokeWidth="1.3"
                    strokeOpacity="0.7"
                    initial={{ rotate: 45 }}
                    animate={{ rotate: 405 }}
                    transition={{ duration: 75, repeat: Infinity, ease: "linear" }}
                  />
                  <circle
                    cx="0"
                    cy="0"
                    r="24"
                    fill="var(--accent-ruby)"
                    fillOpacity="0.1"
                    stroke="var(--accent-ruby)"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M0 -12 L3 -3 L12 0 L3 3 L0 12 L-3 3 L-12 0 L-3 -3 Z"
                    fill="var(--accent-gold)"
                  />
                </g>
              </motion.svg>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl text-primary mb-3">
              چشم‌ها را ببندید و نیت کنید
            </h3>
            <p className="text-sm text-secondary max-w-md leading-relaxed mb-8">
              در سنت شب چله، دیوان حافظ با دلِ صاف و نیت روشن گشوده می‌شود تا
              پیامی از امید و روشنایی برای سال پیش رو دریافت کنید.
            </p>

            <motion.button
              type="button"
              onClick={drawFortune}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="rounded-full bg-ruby px-9 py-4 text-sm sm:text-base font-bold text-[#FAF6EE] shadow-[0_12px_32px_rgba(155,27,48,0.28)] transition-colors hover:bg-ruby/90 cursor-pointer"
            >
              نیت کن و فال بگیر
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
            className="py-24 px-6 text-center flex flex-col items-center justify-center"
          >
            <motion.div
              animate={{ rotate: 360, scale: [1, 1.12, 1] }}
              transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
              className="w-16 h-16 rounded-full border-2 border-gold border-t-ruby mb-6"
            />
            <p className="text-base sm:text-lg font-bold text-primary mb-2">
              در حال گشودن دیوان خواجه شیراز...
            </p>
            <p className="font-display text-xl text-ruby/80 h-8">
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
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
          >
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-ruby bg-ruby/10 px-3 py-1 rounded-full">
                  {selectedPoem.mood}
                </span>
                <span className="text-xs text-gold font-medium">
                  غزل شماره {toPersianDigits(selectedPoem.ghazalNumber)}
                </span>
              </div>

              <div className="space-y-2 border-r-2 border-gold pr-4 py-1">
                <p className="font-display text-2xl sm:text-3xl text-primary leading-10">
                  {selectedPoem.firstHemistich}
                </p>
                <p className="font-display text-2xl sm:text-3xl text-ruby leading-10">
                  {selectedPoem.secondHemistich}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold text-gold mb-2">
                  تعبیر فال شما
                </h3>
                <p className="text-base text-primary/90 leading-8">
                  {selectedPoem.interpretation}
                </p>
              </div>

              <div>
                <span className="block text-xs font-medium text-secondary mb-2.5">
                  انتخاب رنگ کارت استوری
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  {STORY_THEMES.map((theme) => {
                    const isSelected = theme.id === themeId;
                    return (
                      <button
                        key={theme.id}
                        type="button"
                        onClick={() => setThemeId(theme.id)}
                        className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium border transition-all cursor-pointer ${
                          isSelected
                            ? "border-ruby bg-ruby/10 text-ruby font-bold"
                            : "border-gold-subtle bg-surface text-secondary hover:text-primary"
                        }`}
                      >
                        <span
                          className="w-3 h-3 rounded-full border border-gold/50"
                          style={{ backgroundColor: theme.bg }}
                        />
                        <span>{theme.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="custom-wish"
                  className="block text-xs font-medium text-secondary mb-2"
                >
                  نام یا آرزوی کوتاه (اختیاری برای درج روی کارت استوری)
                </label>
                <input
                  id="custom-wish"
                  type="text"
                  maxLength={42}
                  value={customWish}
                  onChange={(e) => setCustomWish(e.target.value)}
                  placeholder="مثلاً: به نیت سلامتی و روزهای روشن..."
                  className="w-full rounded-xl border border-gold-subtle bg-surface px-4 py-3 text-sm text-primary placeholder:text-secondary/60 focus:border-ruby focus:outline-none transition-colors"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <motion.button
                  type="button"
                  onClick={handleDownloadStory}
                  disabled={isDownloading}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 rounded-full bg-ruby px-6 py-3.5 text-sm font-bold text-[#FAF6EE] shadow-[0_10px_24px_rgba(155,27,48,0.22)] hover:bg-ruby/90 disabled:opacity-60 cursor-pointer"
                >
                  <span>
                    {isDownloading
                      ? "در حال ساخت تصویر..."
                      : "دانلود کارت استوری (PNG)"}
                  </span>
                </motion.button>

                <button
                  type="button"
                  onClick={handleCopyPoem}
                  className="rounded-full border border-gold-subtle bg-surface px-5 py-3.5 text-sm font-medium text-primary hover:border-gold transition-colors cursor-pointer"
                >
                  {copiedFal ? "کپی شد ✓" : "کپی متن فال"}
                </button>

                <button
                  type="button"
                  onClick={drawFortune}
                  className="rounded-full border border-gold-subtle bg-transparent px-5 py-3.5 text-sm font-medium text-secondary hover:text-primary hover:border-gold transition-colors cursor-pointer"
                >
                  فال دوباره
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.94, rotate: -1 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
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
