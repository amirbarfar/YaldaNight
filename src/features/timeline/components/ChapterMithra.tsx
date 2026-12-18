"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { TIMELINE_STATIONS } from "@/data/timeline";
import { toPersianDigits } from "@/lib/persian";

export function ChapterMithra() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const sunRiseY = useTransform(scrollYProgress, [0.05, 0.52], [36, 0]);
  const raysOpacity = useTransform(scrollYProgress, [0.08, 0.48], [0.45, 1]);
  const station = TIMELINE_STATIONS[0];

  return (
    <motion.article
      ref={ref}
      id={`chapter-${station.id}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75 }}
      className="scroll-mt-24 relative text-center max-w-3xl mx-auto py-4 sm:py-8"
    >
      <div
        className="relative mx-auto w-60 h-32 sm:w-96 sm:h-48 flex items-end justify-center mb-6 sm:mb-10"
        aria-hidden="true"
      >
        <svg viewBox="0 0 260 144" className="w-full h-full overflow-visible" fill="none">
          <defs>
            <clipPath id="mithra-horizon-clip">
              <rect x="0" y="0" width="260" height="132" />
            </clipPath>
          </defs>

          <g clipPath="url(#mithra-horizon-clip)">
            <motion.g style={{ y: sunRiseY }}>
              <motion.path
                d="M66 132 A64 64 0 0 1 194 132"
                fill="var(--accent-gold)"
                fillOpacity="0.16"
                stroke="var(--accent-gold)"
                strokeWidth="2"
                animate={{ opacity: [0.85, 1, 0.85] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.path
                d="M92 132 A38 38 0 0 1 168 132"
                fill="var(--accent-ruby)"
                fillOpacity="0.22"
                stroke="var(--accent-ruby)"
                strokeWidth="1.8"
                animate={{ opacity: [0.8, 1, 0.8] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.g
                style={{ opacity: raysOpacity, transformOrigin: "130px 132px" }}
                animate={{ rotate: [-3, 3, -3] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              >
                {[-68, -45, -22, 0, 22, 45, 68].map((deg) => (
                  <line
                    key={deg}
                    x1="130"
                    y1="56"
                    x2="130"
                    y2="32"
                    stroke="var(--accent-gold)"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    transform={`rotate(${deg} 130 132)`}
                  />
                ))}
              </motion.g>
            </motion.g>
          </g>

          <path
            d="M12 132 H248"
            stroke="var(--accent-gold)"
            strokeWidth="1.6"
            strokeOpacity="0.7"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="pt-1 sm:pt-2">
        <span className="text-xs font-bold text-ruby">
          فصل {toPersianDigits(1)} — {station.era}
        </span>
        <h3 className="font-display text-2xl sm:text-5xl text-primary mt-2 mb-3.5 sm:mb-5">
          {station.title}
        </h3>
        <div className="space-y-3.5 sm:space-y-4 text-[15px] sm:text-lg text-primary/90 leading-8 sm:leading-9 max-w-2xl mx-auto">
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
        <p className="text-[13px] sm:text-sm font-medium text-gold mt-5 sm:mt-6">
          {station.highlight}
        </p>
      </div>
    </motion.article>
  );
}
