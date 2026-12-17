"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { TIMELINE_STATIONS } from "@/data/timeline";
import { TimelineStation } from "@/types/yalda";
import { toPersianDigits } from "@/lib/persian";
import { ambientAudio } from "@/lib/ambientAudio";
import { ChapterArtwork } from "./ChapterArtwork";

interface ChapterRowProps {
  station: TimelineStation;
  index: number;
}

function ChapterRow({ station, index }: ChapterRowProps) {
  const rowRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });

  const artworkY = useTransform(scrollYProgress, [0, 1], [45, -45]);
  const artworkRotate = useTransform(
    scrollYProgress,
    [0, 1],
    index % 2 === 0 ? [-10, 10] : [10, -10]
  );
  const artworkScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.92, 1.04, 0.94]);

  const isReversed = index % 2 === 1;

  return (
    <motion.article
      id={`chapter-${station.id}`}
      ref={rowRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
    >
      <div
        className={`lg:col-span-7 ${
          isReversed ? "lg:order-2" : "lg:order-1"
        }`}
      >
        <div className="flex items-baseline gap-3 mb-3">
          <span className="text-2xl sm:text-3xl font-black text-ruby tabular-nums">
            {toPersianDigits(String(index + 1).padStart(2, "0"))}
          </span>
          <span className="text-xs sm:text-sm font-medium text-gold">
            {station.era.replace(" • ", " / ")}
          </span>
        </div>

        <h3 className="text-2xl sm:text-4xl font-extrabold text-primary mb-2 tracking-tight">
          {station.title}
        </h3>
        <p className="text-sm sm:text-base font-medium text-gold mb-5">
          {station.subtitle}
        </p>

        <p className="text-base sm:text-[17px] text-primary/90 leading-9 mb-6">
          {station.narrative}
        </p>

        <motion.p
          initial={{ opacity: 0, x: 14 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="border-r-2 border-ruby pr-4 text-sm font-medium text-secondary leading-relaxed"
        >
          {station.highlight}
        </motion.p>
      </div>

      <motion.div
        style={{ y: artworkY, rotate: artworkRotate, scale: artworkScale }}
        className={`lg:col-span-5 flex items-center justify-center py-4 ${
          isReversed ? "lg:order-1" : "lg:order-2"
        }`}
      >
        <ChapterArtwork iconKey={station.iconKey} />
      </motion.div>
    </motion.article>
  );
}

export function TimelineSection() {
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);

  useEffect(() => {
    setIsAudioPlaying(ambientAudio.getIsPlaying());
    return ambientAudio.subscribe(() => {
      setIsAudioPlaying(ambientAudio.getIsPlaying());
    });
  }, []);

  const handleToggleAudio = () => {
    ambientAudio.toggle();
  };

  return (
    <section
      id="timeline"
      className="relative py-24 sm:py-32 px-5 sm:px-8 max-w-6xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-gold-subtle pb-8 mb-20 sm:mb-28"
      >
        <div>
          <span className="block text-xs font-medium text-gold mb-2">
            روایت تاریخی
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-primary tracking-tight">
            سفر در زمان
          </h2>
        </div>

        <button
          type="button"
          onClick={handleToggleAudio}
          className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-medium text-ruby hover:text-primary transition-colors cursor-pointer"
        >
          <span
            className={`w-2 h-2 rounded-full ${
              isAudioPlaying ? "bg-ruby animate-ping" : "bg-gold"
            }`}
          />
          <span>
            {isAudioPlaying
              ? "توقف نوای شب چله"
              : "شنیدن نوای سنتی همراه با روایت"}
          </span>
        </button>
      </motion.div>

      <div className="flex flex-col gap-24 sm:gap-36">
        {TIMELINE_STATIONS.map((station, index) => (
          <ChapterRow key={station.id} station={station} index={index} />
        ))}
      </div>

      <motion.div
        id="documentary"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="scroll-mt-24 mt-24 sm:mt-32 pt-16 border-t border-gold-subtle"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="block text-xs font-medium text-gold mb-2">
              مستند تصویری
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-primary">
              تاریخچه شب یلدا (شب چله)
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-secondary max-w-md leading-relaxed">
            نگاهی کوتاه و شنیدنی به ریشه‌های تاریخی، فلسفه زایش خورشید و آیین‌های
            کهن ایرانی در بلندترین شب سال.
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
