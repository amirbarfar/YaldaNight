"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { TIMELINE_STATIONS } from "@/data/timeline";
import { TimelineStation } from "@/types/yalda";
import { toPersianDigits } from "@/lib/persian";
import { ChapterArtwork } from "./ChapterArtwork";

function ChapterRow({
  station,
  index,
}: {
  station: TimelineStation;
  index: number;
}) {
  const rowRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start end", "end start"],
  });

  const isReversed = index % 2 === 1;

  const textX = useTransform(
    scrollYProgress,
    [0, 0.35, 0.65, 1],
    isReversed ? [-48, 0, 0, 32] : [48, 0, 0, -32]
  );
  const rowOpacity = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0.15, 1, 1, 0.2]);
  const artworkY = useTransform(scrollYProgress, [0, 1], [75, -75]);
  const artworkRotate = useTransform(
    scrollYProgress,
    [0, 1],
    isReversed ? [20, -20] : [-20, 20]
  );
  const artworkScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.78, 1.12, 0.82]);

  const sentences = station.narrative.split(".").filter(Boolean);
  const conciseLead = sentences.slice(0, 2).join(".").trim();

  return (
    <motion.article
      ref={rowRef}
      id={`chapter-${station.id}`}
      style={{ opacity: rowOpacity }}
      className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
    >
      <motion.div
        style={{ x: textX }}
        className={`lg:col-span-7 ${isReversed ? "lg:order-2" : "lg:order-1"}`}
      >
        <span className="inline-block text-xs font-bold text-ruby mb-2 tabular-nums">
          فصل {toPersianDigits(index + 1)}
        </span>

        <h3 className="text-2xl sm:text-4xl font-black text-primary mb-2">
          {station.title}
        </h3>
        <p className="text-sm font-medium text-gold mb-5">{station.subtitle}</p>

        <p className="text-base sm:text-lg text-primary/90 leading-9 mb-5">
          {conciseLead}.
        </p>

        <p className="border-r-2 border-ruby pr-4 text-sm font-medium text-secondary leading-relaxed">
          {station.highlight}
        </p>
      </motion.div>

      <motion.div
        style={{ y: artworkY, rotate: artworkRotate, scale: artworkScale }}
        className={`lg:col-span-5 flex items-center justify-center ${
          isReversed ? "lg:order-1" : "lg:order-2"
        }`}
      >
        <ChapterArtwork iconKey={station.iconKey} />
      </motion.div>
    </motion.article>
  );
}

export function TimelineSection() {
  return (
    <section
      id="timeline"
      className="relative py-20 sm:py-28 px-5 sm:px-8 max-w-5xl mx-auto overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7 }}
        className="text-center max-w-xl mx-auto mb-20 sm:mb-28"
      >
        <h2 className="font-display text-4xl sm:text-6xl text-primary mb-3">
          داستانِ شب یلدا
        </h2>
        <p className="text-sm sm:text-base text-secondary leading-relaxed">
          چهار فصل کوتاه از تولد مهر تا شب‌نشینی امشب؛ روی تصویر هر فصل بزنید.
        </p>
      </motion.div>

      <div className="flex flex-col gap-24 sm:gap-32">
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
