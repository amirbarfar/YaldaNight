"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TIMELINE_STATIONS } from "@/data/timeline";
import { toPersianDigits } from "@/lib/persian";
import { ChapterArtwork } from "./ChapterArtwork";

const SOFREH_ITEMS = [
  {
    id: "anar",
    label: "انار سرخ",
    meaning: "دانه‌های یاقوتی انار نماد برکت، زایش و سرخی سپیده‌دم خورشید در دل زمستان است.",
  },
  {
    id: "hendevaneh",
    label: "هندوانه",
    meaning: "باور داشتند خوردن هندوانه در شب چله، گرمای تابستان را در تن ذخیره می‌کند تا در زمستان بیمار نشوید.",
  },
  {
    id: "ajil",
    label: "آجیل هفت‌مغز",
    meaning: "ترکیب پسته، بادام، گردو و توت خشک برای شیرین‌کامی، سلامتی و گشایش در روزهای سرد پیش رو.",
  },
];

function InteractiveChapterToy({ stationId }: { stationId: string }) {
  const [sunLit, setSunLit] = useState(false);
  const [activeCheleh, setActiveCheleh] = useState<"bozorg" | "koochak">("bozorg");
  const [activeSofreh, setActiveSofreh] = useState(SOFREH_ITEMS[0]);
  const [candleLit, setCandleLit] = useState(false);

  if (stationId === "mithraism") {
    return (
      <div className="mt-5 rounded-2xl border border-gold-subtle bg-surface/80 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold text-ruby mb-1">تجربه آیین مهر</p>
          <p className="text-xs text-secondary leading-relaxed">
            {sunLit
              ? "خورشید از دل بلندترین شب زاده شد؛ از فردا روزها لحظه‌به‌لحظه بلندتر می‌شوند."
              : "اکنون اوج تاریکیِ سی‌ام آذر است. برای بیدار کردنِ خورشید دکمه را بزنید."}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setSunLit((prev) => !prev)}
          className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
            sunLit
              ? "bg-gold text-main shadow-[0_0_24px_rgba(166,124,38,0.45)]"
              : "bg-ruby text-[#FAF6EE] hover:bg-ruby/90"
          }`}
        >
          {sunLit ? "خورشید طلوع کرد ☀" : "زایش خورشید"}
        </button>
      </div>
    );
  }

  if (stationId === "cheleh") {
    return (
      <div className="mt-5 rounded-2xl border border-gold-subtle bg-surface/80 p-4">
        <div className="flex items-center gap-2 mb-3">
          <button
            type="button"
            onClick={() => setActiveCheleh("bozorg")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
              activeCheleh === "bozorg"
                ? "bg-ruby text-[#FAF6EE]"
                : "bg-main text-secondary hover:text-primary"
            }`}
          >
            چله بزرگ ({toPersianDigits(40)} روز)
          </button>
          <button
            type="button"
            onClick={() => setActiveCheleh("koochak")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
              activeCheleh === "koochak"
                ? "bg-gold text-main"
                : "bg-main text-secondary hover:text-primary"
            }`}
          >
            چله کوچک ({toPersianDigits(20)} روز)
          </button>
        </div>
        <p className="text-xs sm:text-sm text-primary/90 leading-7">
          {activeCheleh === "bozorg"
            ? "از یکم دی تا دهم بهمن؛ چهل روزِ نخستِ زمستان که سرمای استوار و بارش برف از آنِ اوست."
            : "از دهم بهمن تا پایان بهمن؛ بیست روزِ پایانیِ سرما که با وجود سوزِ شدیدش، نوید نزدیکیِ بهار و نوروز را می‌دهد."}
        </p>
      </div>
    );
  }

  if (stationId === "sofreh") {
    return (
      <div className="mt-5 rounded-2xl border border-gold-subtle bg-surface/80 p-4">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          {SOFREH_ITEMS.map((item) => {
            const isSelected = activeSofreh.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveSofreh(item)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-ruby text-[#FAF6EE]"
                    : "bg-main text-secondary hover:text-primary"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <AnimatePresence mode="wait">
          <motion.p
            key={activeSofreh.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.25 }}
            className="text-xs sm:text-sm text-primary/90 leading-7"
          >
            {activeSofreh.meaning}
          </motion.p>
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="mt-5 rounded-2xl border border-gold-subtle bg-surface/80 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <p className="text-xs sm:text-sm text-primary/90 leading-7">
        {candleLit
          ? "چراغِ کرسی روشن شد! امشب به یاد همه‌کسانی که دوستشان دارید لبخندی هدیه دهید."
          : "نیاکان ما در بلندترین شب سال، چراغ خانه را تا سپیده‌دم روشن نگه می‌داشتند."}
      </p>
      <button
        type="button"
        onClick={() => setCandleLit((prev) => !prev)}
        className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
          candleLit
            ? "bg-gold text-main shadow-[0_0_20px_rgba(166,124,38,0.4)]"
            : "border border-ruby text-ruby hover:bg-ruby hover:text-[#FAF6EE]"
        }`}
      >
        {candleLit ? "کرسی گرم و روشن است" : "روشن کردن چراغ یلدا"}
      </button>
    </div>
  );
}

export function TimelineSection() {
  return (
    <section
      id="timeline"
      className="relative py-20 sm:py-28 px-5 sm:px-8 max-w-5xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7 }}
        className="text-center max-w-2xl mx-auto mb-20 sm:mb-28"
      >
        <h2 className="font-display text-4xl sm:text-6xl text-primary mb-4">
          چطور یلدا ساخته شد؟
        </h2>
        <p className="text-sm sm:text-base text-secondary leading-relaxed">
          چهار ایستگاه کوتاه و تعاملی از ریشه‌های باستانی تا سفره امشب؛ هر بخش را
          لمس کنید و امتحان کنید.
        </p>
      </motion.div>

      <div className="flex flex-col gap-20 sm:gap-28">
        {TIMELINE_STATIONS.map((station, index) => {
          const isReversed = index % 2 === 1;
          const sentences = station.narrative.split(".").filter(Boolean);
          const leadSentence = sentences[0] ? `${sentences[0].trim()}.` : "";
          const restNarrative = sentences.slice(1).join(".").trim();

          return (
            <motion.article
              key={station.id}
              id={`chapter-${station.id}`}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              <div
                className={`lg:col-span-7 ${
                  isReversed ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <div className="inline-flex items-center gap-2.5 text-xs font-bold text-ruby mb-3">
                  <span className="tabular-nums">
                    {toPersianDigits(String(index + 1).padStart(2, "0"))}
                  </span>
                  <span className="w-4 h-px bg-ruby/50" />
                  <span className="text-gold">{station.era.replace(" • ", " — ")}</span>
                </div>

                <h3 className="text-2xl sm:text-4xl font-black text-primary mb-2">
                  {station.title}
                </h3>
                <p className="text-sm font-medium text-ruby/90 mb-5">
                  {station.subtitle}
                </p>

                <p className="text-base sm:text-lg font-medium text-primary leading-8 mb-3">
                  {leadSentence}
                </p>

                {restNarrative && (
                  <p className="text-sm sm:text-[15px] text-secondary leading-8 mb-4">
                    {restNarrative}.
                  </p>
                )}

                <InteractiveChapterToy stationId={station.id} />
              </div>

              <motion.div
                whileHover={{ scale: 1.04, rotate: isReversed ? -3 : 3 }}
                transition={{ type: "spring", stiffness: 200, damping: 18 }}
                className={`lg:col-span-5 flex items-center justify-center py-2 ${
                  isReversed ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <ChapterArtwork iconKey={station.iconKey} />
              </motion.div>
            </motion.article>
          );
        })}
      </div>

      <motion.div
        id="documentary"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="scroll-mt-24 mt-24 sm:mt-32"
      >
        <div className="text-center max-w-xl mx-auto mb-8">
          <h3 className="font-display text-3xl sm:text-4xl text-primary mb-2">
            روایت تصویری شب چله
          </h3>
          <p className="text-xs sm:text-sm text-secondary leading-relaxed">
            یک مستند کوتاه و شنیدنی درباره تاریخچه و فلسفه یلدا
          </p>
        </div>

        <div className="relative rounded-2xl border border-gold/30 bg-surface p-2 sm:p-3 shadow-[0_20px_60px_rgba(31,26,23,0.12)]">
          <div className="relative w-full aspect-video overflow-hidden rounded-xl bg-main">
            <iframe
              src="https://www.aparat.com/video/video/embed/videohash/ecimnei/vt/frame"
              title="تاریخچه شب یلدا (شب چله)"
              allowFullScreen
              loading="lazy"
              className="absolute inset-0 w-full h-full border-0"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
