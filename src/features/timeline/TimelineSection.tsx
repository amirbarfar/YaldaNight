"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { TIMELINE_STATIONS } from "@/data/timeline";
import { toPersianDigits } from "@/lib/persian";
import { useSecrets } from "@/features/facts/SecretsContext";

function ChapterMithra() {
  const { discoverSecret, discoveredIds } = useSecrets();
  const isSunDiscovered = discoveredIds.includes("ancient-astronomy");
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
      <motion.div
        style={{ y: sunY, scale: sunScale }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => discoverSecret("ancient-astronomy")}
        role="button"
        tabIndex={0}
        aria-label="خورشید در حال طلوع"
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            discoverSecret("ancient-astronomy");
          }
        }}
        className="relative mx-auto w-72 h-36 sm:w-88 sm:h-44 flex items-end justify-center mb-6 cursor-pointer"
      >
        {!isSunDiscovered && (
          <span
            className="absolute top-6 right-16 flex h-3 w-3 pointer-events-none"
            aria-hidden="true"
          >
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ruby opacity-80" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-ruby" />
          </span>
        )}
        <svg viewBox="0 0 260 130" className="w-full h-full overflow-visible" fill="none">
          <path
            d="M10 122 H250"
            stroke="var(--accent-gold)"
            strokeWidth="1.5"
            strokeOpacity="0.65"
          />
          <motion.path
            d="M66 122 A64 64 0 0 1 194 122"
            fill="var(--accent-gold)"
            fillOpacity="0.16"
            stroke="var(--accent-gold)"
            strokeWidth="2"
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "130px 122px" }}
          />
          <motion.path
            d="M92 122 A38 38 0 0 1 168 122"
            fill="var(--accent-ruby)"
            fillOpacity="0.22"
            stroke="var(--accent-ruby)"
            strokeWidth="1.8"
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "130px 122px" }}
          />
          <motion.g
            animate={{ rotate: [-4, 4, -4] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "130px 122px" }}
          >
            {[-68, -45, -22, 0, 22, 45, 68].map((deg) => (
              <line
                key={deg}
                x1="130"
                y1="48"
                x2="130"
                y2="24"
                stroke="var(--accent-gold)"
                strokeWidth="1.8"
                strokeLinecap="round"
                transform={`rotate(${deg} 130 122)`}
              />
            ))}
          </motion.g>
        </svg>
      </motion.div>

      <div className="pt-2">
        <span className="text-xs font-bold text-ruby tracking-wide">
          فصل {toPersianDigits(1)} — {station.era}
        </span>
        <h3 className="font-display text-3xl sm:text-5xl text-primary mt-2 mb-5">
          {station.title}
        </h3>
        <div className="space-y-4 text-base sm:text-lg text-primary/90 leading-9 max-w-2xl mx-auto">
          <p>
            هزاران سال پیش، پیش از آنکه بسیاری از تمدن‌های جهان تقویمی دقیق برای
            گردش آسمان داشته باشند، نیاکان ما در فلات ایران با رصد ستارگان
            دریافتند شبِ سی‌ام آذر بلندترین و تاریک‌ترین شب سال است.
          </p>
          <p>
            اما ایرانیان به جای ترس از این تاریکی، آن را لحظه{" "}
            <span className="text-ruby font-bold">
              زایش دوباره مهر (ایزد روشنایی، راستی و پیمان)
            </span>{" "}
            نامیدند؛ چرا که از فردای این شب، خورشید پیروزمندانه اوج می‌گیرد و
            روزها لحظه‌به‌لحظه بلندتر می‌شوند.
          </p>
        </div>
        <p className="text-sm font-medium text-gold mt-6">{station.highlight}</p>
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

function ChapterSofreh() {
  const station = TIMELINE_STATIONS[2];
  const symbols = [
    {
      name: "انار سرخ",
      meaning:
        "تاج انار و دانه‌های یاقوتی بی‌شمارش در باور نیاکان ما نماد خورشید، زایش و برکت بود؛ شکافتن آن در شب چله نشانه گشوده شدن آسمان به روی روشنایی است.",
      accent: "border-ruby/45 text-ruby",
    },
    {
      name: "هندوانه",
      meaning:
        "نگه‌داشتن هندوانه از تابستان تا شب چله، رسم ذخیره گرمای خورشید بود؛ باور داشتند کسی که در این شب هندوانه بخورد در سراسر زمستان از بیماری ایمن می‌ماند.",
      accent: "border-gold/50 text-gold",
    },
    {
      name: "آجیل شیرین",
      meaning:
        "پسته، بادام، گردو، کشمش و توت خشک برای شیرین‌کامی جمع و گره‌گشایی از کارها بر سفره می‌نشست تا سال پیش رو با مهر و سلامتی همراه شود.",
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
      className="scroll-mt-24 max-w-5xl mx-auto text-center"
    >
      <span className="text-xs font-bold text-ruby">
        فصل {toPersianDigits(3)} — {station.era}
      </span>
      <h3 className="font-display text-3xl sm:text-4xl text-primary mt-2 mb-4">
        {station.title}
      </h3>
      <p className="text-base sm:text-lg text-secondary leading-8 max-w-2xl mx-auto mb-12">
        سفره یلدا یک پذیرایی ساده نیست؛ هر خوراکیِ روی سفره، یک دعای قدیمی و
        شاعرانه برای گرما، برکت و سلامتی در دل زمستان است.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {symbols.map((sym, idx) => (
          <motion.div
            key={sym.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: idx * 0.1 }}
            whileHover={{ y: -4 }}
            className={`border-t-2 ${sym.accent} pt-6 text-center px-2`}
          >
            <h4 className="font-display text-2xl sm:text-3xl mb-3">
              {sym.name}
            </h4>
            <p className="text-sm text-secondary leading-8">{sym.meaning}</p>
          </motion.div>
        ))}
      </div>
    </motion.article>
  );
}

function ChapterGathering() {
  const { discoverSecret, discoveredIds } = useSecrets();
  const isFlameDiscovered = discoveredIds.includes("vigil-of-light");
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
        <motion.button
          type="button"
          onClick={() => discoverSecret("vigil-of-light")}
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.92 }}
          aria-label="شعله چراغ کرسی"
          className="relative w-12 h-12 mx-auto mb-5 flex items-center justify-center cursor-pointer"
        >
          {!isFlameDiscovered && (
            <span
              className="absolute -top-1 -right-1 flex h-2.5 w-2.5 pointer-events-none"
              aria-hidden="true"
            >
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ruby opacity-80" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-ruby" />
            </span>
          )}
          <motion.svg
            viewBox="0 0 40 48"
            className="w-8 h-10"
            fill="none"
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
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
        </motion.button>

        <span className="text-xs font-bold text-gold block mb-2">
          فصل {toPersianDigits(4)} — {station.era}
        </span>
        <h3 className="font-display text-3xl sm:text-4xl text-primary mb-5">
          {station.title}
        </h3>
        <div className="space-y-4 text-base sm:text-lg text-primary/90 leading-9 mb-6">
          <p>
            در شب یلدا، خانه‌ها پناهگاه نور و همبستگی می‌شدند. خانواده‌ها از
            پیر و جوان گردِ کرسی گرم می‌نشستند و چراغ‌ها را تا سپیده‌دم روشن
            نگه می‌داشتند تا خورشید را در نبرد با تاریکی تنها نگذارند.
          </p>
          <p className="text-sm sm:text-base text-secondary leading-8">
            بزرگان خانواده قصه‌های کهن و حماسه‌های شاهنامه می‌خواندند و در پایان،
            دیوان حافظ گشوده می‌شد تا هر کس با نیتی روشن، پیام سال تازه را از
            لسان‌الغیب شیراز بگیرد.
          </p>
        </div>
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
          چهار پرده از یک آیین چند هزار ساله؛ از رصدخانه‌های باستان تا کرسیِ امشب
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
        className="scroll-mt-24 mt-28 sm:mt-36 max-w-3xl mx-auto"
      >
        <div className="text-center max-w-xl mx-auto mb-8">
          <h3 className="font-display text-3xl sm:text-4xl text-primary mb-2">
            آوای شب یلدا با صدای استاد شجریان
          </h3>
          <p className="text-xs sm:text-sm text-secondary leading-relaxed">
            لحظه‌ای ماندگار با صدای جاودانهٔ استاد محمدرضا شجریان از ساندکلاد
          </p>
        </div>

        <div className="relative rounded-2xl border border-gold/35 bg-surface p-2 sm:p-3 shadow-[0_20px_60px_rgba(31,26,23,0.1)]">
          <div className="relative w-full overflow-hidden rounded-xl bg-main">
            <iframe
              title="آوای استاد شجریان - شب یلدا"
              width="100%"
              height="320"
              allow="autoplay"
              loading="lazy"
              src="https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/gooshe-net/sets/shajariyan_love_songs&color=%239b1b30&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=false"
              className="w-full border-0"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
