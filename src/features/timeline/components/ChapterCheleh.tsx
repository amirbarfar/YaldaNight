"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { TIMELINE_STATIONS } from "@/data/timeline";
import { toPersianDigits } from "@/lib/persian";

export function ChapterCheleh() {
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
      <motion.div style={{ x: rightX }} className="lg:col-span-6 space-y-4">
        <span className="text-xs font-bold text-gold">
          فصل {toPersianDigits(2)} — {station.era}
        </span>
        <h3 className="font-display text-3xl sm:text-4xl text-primary">
          {station.title}
        </h3>
        <p className="text-base sm:text-lg text-primary/90 leading-9">
          واژه «یلدا» در زبان سریانی به معنای{" "}
          <span className="text-ruby font-bold">زایش</span> است و پس از هم‌نشینی
          فرهنگ‌های کهن در کنار نام اصیل «شب چله» نشست.
        </p>
        <p className="text-sm sm:text-base text-secondary leading-8">
          در گاه‌شماری مردمی ایران، زمستان بر پایه تجربه زیستن با طبیعت به دو
          دوره تقسیم می‌شد: چله بزرگ در آغاز سرما و چله کوچک که با گذشتن از
          سردترین روزهای بهمن، نوید بیداری زمین و نزدیکی بهار را می‌داد.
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
          <span className="text-xs text-secondary mt-1.5 block leading-6">
            ۱۰ تا پایان بهمن • سوز زمستان و آستانه بهار
          </span>
        </div>
        <div className="flex-1 text-center px-4 sm:px-8">
          <span className="font-display text-5xl sm:text-6xl text-ruby block">
            {toPersianDigits(40)}
          </span>
          <span className="text-sm font-bold text-primary mt-2 block">
            چله بزرگ
          </span>
          <span className="text-xs text-secondary mt-1.5 block leading-6">
            ۱ دی تا ۱۰ بهمن • سرمای استوار و جشن سده
          </span>
        </div>
      </motion.div>
    </motion.article>
  );
}
