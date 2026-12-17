"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { TIMELINE_STATIONS } from "@/data/timeline";
import { toPersianDigits } from "@/lib/persian";

function ChapterMithra() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const sunY = useTransform(scrollYProgress, [0, 0.55], [40, -10]);
  const sunScale = useTransform(scrollYProgress, [0, 0.55], [0.82, 1.08]);
  const station = TIMELINE_STATIONS[0];

  return (
    <motion.article
      ref={ref}
      id={`chapter-${station.id}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75 }}
      className="scroll-mt-24 relative text-center max-w-3xl mx-auto py-8"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none select-none font-display text-[120px] sm:text-[170px] leading-none text-gold/10 block -mb-16 sm:-mb-24"
      >
        {toPersianDigits("01")}
      </span>

      <motion.div
        style={{ y: sunY, scale: sunScale }}
        className="mx-auto w-56 h-28 overflow-hidden flex items-end justify-center mb-6"
        aria-hidden="true"
      >
        <div className="w-44 h-44 rounded-full border-2 border-gold/60 bg-gradient-to-t from-ruby/20 via-gold/15 to-transparent translate-y-22 flex items-start justify-center pt-5">
          <div className="w-20 h-20 rounded-full bg-ruby/15 border border-ruby/50" />
        </div>
      </motion.div>

      <div className="border-t border-gold/40 pt-8">
        <span className="text-xs font-bold text-ruby tracking-wide">
          {station.era}
        </span>
        <h3 className="font-display text-3xl sm:text-5xl text-primary mt-2 mb-4">
          {station.title}
        </h3>
        <p className="text-base sm:text-xl text-primary/90 leading-9 mb-6 max-w-2xl mx-auto">
          هزاران سال پیش، نیاکان ما در فلات ایران با رصد ستارگان دریافتند شبِ
          سی‌ام آذر بلندترین و تاریک‌ترین شب سال است؛ اما به جای هراس، آن را لحظه{" "}
          <span className="text-ruby font-bold">زایش دوباره مهر و خورشید</span>{" "}
          نامیدند.
        </p>
        <p className="text-sm font-medium text-gold">{station.highlight}</p>
      </div>
    </motion.article>
  );
}

function ChapterCheleh() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const leftX = useTransform(scrollYProgress, [0, 0.5], [-24, 0]);
  const rightX = useTransform(scrollYProgress, [0, 0.5], [24, 0]);
  const station = TIMELINE_STATIONS[1];

  return (
    <motion.article
      ref={ref}
      id={`chapter-${station.id}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75 }}
      className="scroll-mt-24 max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
    >
      <motion.div
        style={{ x: rightX }}
        className="lg:col-span-6 space-y-4"
      >
        <span className="text-xs font-bold text-gold">
          فصل {toPersianDigits(2)} — {station.era}
        </span>
        <h3 className="text-3xl sm:text-4xl font-black text-primary">
          {station.title}
        </h3>
        <p className="text-base sm:text-lg text-primary/90 leading-9">
          واژه «یلدا» در زبان سریانی به معنای <span className="text-ruby font-bold">زایش</span> است و در فرهنگ ایرانی زمستان به دو بخش تقسیم می‌شد: چله بزرگ در آغاز سرما و چله کوچک در آستانه بیدار شدن زمین.
        </p>
        <p className="border-r-2 border-ruby pr-4 text-sm text-secondary leading-relaxed">
          {station.highlight}
        </p>
      </motion.div>

      <motion.div
        style={{ x: leftX }}
        className="lg:col-span-6 flex items-stretch justify-center divide-x divide-gold-subtle border-y border-gold-subtle py-8"
        dir="ltr"
      >
        <div className="flex-1 text-center px-4 sm:px-8">
          <span className="font-display text-5xl sm:text-6xl text-gold block">
            {toPersianDigits(20)}
          </span>
          <span className="text-sm font-bold text-primary mt-2 block">
            چله کوچک
          </span>
          <span className="text-xs text-secondary mt-1 block">
            ۱۰ بهمن تا پایان بهمن
          </span>
        </div>
        <div className="flex-1 text-center px-4 sm:px-8">
          <span className="font-display text-5xl sm:text-6xl text-ruby block">
            {toPersianDigits(40)}
          </span>
          <span className="text-sm font-bold text-primary mt-2 block">
            چله بزرگ
          </span>
          <span className="text-xs text-secondary mt-1 block">
            ۱ دی تا ۱۰ بهمن
          </span>
        </div>
      </motion.div>
    </motion.article>
  );
}

function ChapterSofreh() {
  const station = TIMELINE_STATIONS[2];
  const symbols = [
    {
      name: "انار سرخ",
      meaning: "نماد برکت، زایش و سرخی سپیده‌دم خورشید",
      accent: "border-ruby/45 text-ruby",
    },
    {
      name: "هندوانه",
      meaning: "ذخیره گرمای تابستان برای تندرستی در زمستان",
      accent: "border-gold/50 text-gold",
    },
    {
      name: "آجیل شیرین",
      meaning: "شیرین‌کامی جمع و آرزوی گشایش در سال نو",
      accent: "border-ruby/45 text-primary",
    },
  ];

  return (
    <motion.article
      id={`chapter-${station.id}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75 }}
      className="scroll-mt-24 max-w-4xl mx-auto text-center"
    >
      <span className="text-xs font-bold text-ruby">
        فصل {toPersianDigits(3)} — {station.era}
      </span>
      <h3 className="text-3xl sm:text-4xl font-black text-primary mt-2 mb-4">
        {station.title}
      </h3>
      <p className="text-base sm:text-lg text-secondary leading-8 max-w-2xl mx-auto mb-10">
        سفره یلدا یک پذیرایی ساده نیست؛ هر خوراکیِ روی سفره، یک دعای قدیمی برای
        گرما، برکت و سلامتی در دل زمستان است.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
        {symbols.map((sym, idx) => (
          <motion.div
            key={sym.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: idx * 0.1 }}
            whileHover={{ y: -4 }}
            className={`border-t-2 ${sym.accent} pt-5 text-center`}
          >
            <h4 className="font-display text-2xl mb-2">{sym.name}</h4>
            <p className="text-sm text-secondary leading-7">{sym.meaning}</p>
          </motion.div>
        ))}
      </div>
    </motion.article>
  );
}

function ChapterGathering() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const archScale = useTransform(scrollYProgress, [0, 0.5], [0.94, 1.02]);
  const station = TIMELINE_STATIONS[3];

  return (
    <motion.article
      ref={ref}
      id={`chapter-${station.id}`}
      style={{ scale: archScale }}
      className="scroll-mt-24 max-w-2xl mx-auto"
    >
      <div className="rounded-t-[160px] border border-gold/40 bg-surface/55 pt-16 pb-12 px-7 sm:px-14 text-center relative">
        <div className="w-10 h-10 mx-auto mb-5 flex items-center justify-center">
          <motion.svg
            viewBox="0 0 40 48"
            className="w-8 h-10"
            fill="none"
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden="true"
          >
            <path
              d="M20 4c6 10 10 17 10 24a10 10 0 0 1-20 0c0-7 4-14 10-24Z"
              fill="var(--accent-gold)"
              fillOpacity="0.22"
              stroke="var(--accent-gold)"
              strokeWidth="1.6"
            />
            <path
              d="M20 16c3 5 5 9 5 13a5 5 0 0 1-10 0c0-4 2-8 5-13Z"
              fill="var(--accent-ruby)"
            />
          </motion.svg>
        </div>

        <span className="text-xs font-bold text-gold block mb-2">
          فصل {toPersianDigits(4)} — {station.era}
        </span>
        <h3 className="font-display text-3xl sm:text-4xl text-primary mb-4">
          {station.title}
        </h3>
        <p className="text-base sm:text-lg text-primary/90 leading-9 mb-6">
          خانواده‌ها از پیر و جوان گردِ کرسی گرم می‌نشستند، چراغ‌ها را روشن
          نگه می‌داشتند و با شاهنامه‌خوانی و تفال به حافظ، تا سپیده‌دم خورشید
          را همراهی می‌کردند.
        </p>
        <p className="text-sm font-medium text-ruby">{station.highlight}</p>
      </div>
    </motion.article>
  );
}

export function TimelineSection() {
  return (
    <section
      id="timeline"
      className="relative py-20 sm:py-28 px-5 sm:px-8 max-w-6xl mx-auto overflow-hidden"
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
          چهار پرده از یک آیین چند هزار ساله
        </p>
      </motion.div>

      <div className="flex flex-col gap-28 sm:gap-36">
        <ChapterMithra />
        <ChapterCheleh />
        <ChapterSofreh />
        <ChapterGathering />
      </div>

      <motion.div
        id="documentary"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="scroll-mt-24 mt-28 sm:mt-36 max-w-4xl mx-auto"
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
