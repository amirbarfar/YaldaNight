"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { toPng } from "html-to-image";
import hafezData from "@/data/hafez.json";
import { HafezPoem } from "@/types/yalda";
import { toPersianDigits } from "@/lib/persian";
import { StoryCardPreview } from "./StoryCardPreview";

const POEMS = hafezData as HafezPoem[];

export function FalSection() {
  const [selectedPoem, setSelectedPoem] = useState<HafezPoem | null>(null);
  const [isDivining, setIsDivining] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [customWish, setCustomWish] = useState("");
  const cardRef = useRef<HTMLDivElement>(null);

  const drawFortune = () => {
    setIsDivining(true);
    setTimeout(() => {
      const nextPoem = POEMS[Math.floor(Math.random() * POEMS.length)];
      setSelectedPoem(nextPoem);
      setIsDivining(false);
    }, 950);
  };

  const handleDownloadStory = async () => {
    if (!cardRef.current || isDownloading) return;
    setIsDownloading(true);
    try {
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 3,
        backgroundColor: "#FAF6EE",
      });
      const link = document.createElement("a");
      link.download = `yalda-hafez-${selectedPoem?.ghazalNumber ?? "fal"}.png`;
      link.href = dataUrl;
      link.click();
    } finally {
      setIsDownloading(false);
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
        className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gold-subtle pb-8 mb-14"
      >
        <div>
          <span className="block text-xs font-medium text-ruby mb-2">
            آیین تفال به لسان‌الغیب
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-primary tracking-tight">
            فال حافظ و کارت استوری
          </h2>
        </div>
        <p className="text-sm text-secondary max-w-md leading-relaxed">
          نیت کنید، فال شب یلدای خود را بگیرید و کارت اختصاصی‌اش را برای
          اشتراک‌گذاری در استوری دانلود کنید.
        </p>
      </motion.div>

      <AnimatePresence mode="wait">
        {!selectedPoem && !isDivining && (
          <motion.div
            key="fal-idle"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-gold-subtle bg-surface/70 py-16 sm:py-24 px-6 text-center flex flex-col items-center"
          >
            <motion.svg
              viewBox="0 0 80 80"
              className="w-16 h-16 text-gold mb-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              aria-hidden="true"
            >
              <circle cx="40" cy="40" r="34" strokeDasharray="3 5" />
              <circle cx="40" cy="40" r="22" stroke="var(--accent-ruby)" strokeOpacity="0.6" />
              <path d="M40 12v10M40 58v10M12 40h10M58 40h10" />
            </motion.svg>

            <h3 className="text-xl sm:text-2xl font-bold text-primary mb-3">
              چشم‌ها را ببندید و نیت کنید
            </h3>
            <p className="text-sm text-secondary max-w-md leading-relaxed mb-8">
              در سنت شب چله، دیوان حافظ با دلِ صاف و نیت روشن گشوده می‌شود تا
              پیامی از امید و روشنایی برای سال پیش رو دریافت کنید.
            </p>

            <motion.button
              type="button"
              onClick={drawFortune}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="rounded-full bg-ruby px-8 py-4 text-sm sm:text-base font-bold text-[#FAF6EE] shadow-[0_12px_32px_rgba(155,27,48,0.28)] transition-colors hover:bg-ruby/90 cursor-pointer"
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
            className="rounded-3xl border border-gold-subtle bg-surface/70 py-24 px-6 text-center flex flex-col items-center justify-center"
          >
            <motion.div
              animate={{ rotate: 360, scale: [1, 1.12, 1] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
              className="w-16 h-16 rounded-full border-2 border-gold border-t-ruby mb-6"
            />
            <p className="text-base sm:text-lg font-medium text-primary">
              در حال گشودن دیوان خواجه شیراز...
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
                <p className="text-xl sm:text-2xl font-extrabold text-primary leading-10">
                  {selectedPoem.firstHemistich}
                </p>
                <p className="text-xl sm:text-2xl font-extrabold text-ruby leading-10">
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

              <div className="pt-2">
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

              <div className="flex flex-wrap items-center gap-3 pt-2">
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
                  onClick={drawFortune}
                  className="rounded-full border border-gold-subtle bg-surface px-6 py-3.5 text-sm font-medium text-primary hover:border-gold transition-colors cursor-pointer"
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
                />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
