"use client";

import { AnimatePresence, motion } from "framer-motion";
import { toPersianDigits } from "@/lib/persian";
import { useFooterLantern } from "../hooks/useFooterLantern";
import { LanternButton } from "./LanternButton";

export function FooterSection() {
  const {
    litCount,
    blessingIndex,
    isLit,
    activeBlessing,
    copied,
    lightLantern,
    copyPageLink,
    handleScrollTop,
  } = useFooterLantern();

  return (
    <footer className="relative mt-14 sm:mt-24 pt-12 sm:pt-20 pb-24 sm:pb-6 px-4 sm:px-8 overflow-hidden">
      <svg
        viewBox="0 0 1200 90"
        className="w-full max-w-6xl mx-auto h-10 sm:h-16 mb-8 sm:mb-10 overflow-visible"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 88 Q600 0 1200 88"
          stroke="var(--accent-gold)"
          strokeWidth="1.2"
          strokeOpacity="0.45"
        />
      </svg>

      <div className="max-w-3xl mx-auto text-center relative">
        <div className="relative flex flex-col items-center mb-6 sm:mb-8">
          <LanternButton
            litCount={litCount}
            isLit={isLit}
            onLight={lightLantern}
          />

          <p className="mt-2 text-xs sm:text-sm font-bold text-ruby select-none">
            {isLit
              ? `چراغ سپیده روشن شد (${toPersianDigits(litCount)}) • دوباره بزنید`
              : "برای بدرقهٔ شب، لالهٔ سپیده را روشن کن"}
          </p>
        </div>

        <h2 className="font-nastaliq text-4xl sm:text-6xl font-normal text-primary leading-[1.7] mb-3 sm:mb-4">
          یلدایتان روشن و پربرکت
        </h2>

        <div className="min-h-14 sm:min-h-16 flex items-center justify-center mb-8 sm:mb-10">
          <AnimatePresence mode="wait">
            <motion.p
              key={isLit ? blessingIndex : "default"}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.4 }}
              className="text-[13px] sm:text-base text-secondary leading-7 sm:leading-8 max-w-lg mx-auto"
            >
              {isLit
                ? activeBlessing
                : "هر شبِ تاریک و بلند، سرانجام به سپیدهٔ مهر می‌رسد. این یادگارِ کهن ایرانی را با عزیزانتان شریک شوید."}
            </motion.p>
          </AnimatePresence>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mb-10 sm:mb-14">
          <button
            type="button"
            onClick={copyPageLink}
            className="text-xs sm:text-sm font-bold text-ruby border-b border-ruby/50 pb-1 hover:text-primary hover:border-primary transition-colors cursor-pointer"
          >
            {copied ? "لینک کپی شد ✓" : "کپی لینک برای اشتراک‌گذاری"}
          </button>

          <button
            type="button"
            onClick={handleScrollTop}
            className="text-xs sm:text-sm font-medium text-secondary hover:text-primary border-b border-gold-subtle pb-1 transition-colors cursor-pointer"
          >
            بازگشت به آغاز شب ↑
          </button>
        </div>

        <div className="pt-6 sm:pt-8 border-t border-gold-subtle/70 flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-4">
          <span className="font-nastaliq text-lg sm:text-2xl font-normal text-ruby leading-[1.9] sm:leading-[2]">
            یادگارِ کهنِ ایران‌زمین — شبِ پیروزیِ روشنایی بر تاریکی
          </span>
          <span className="font-nastaliq text-lg sm:text-2xl font-normal text-gold leading-[1.9] sm:leading-[2]">
            با مهر و ارادت به فرهنگ، شعر و تاریخِ جاودانِ ایران
          </span>
        </div>

        <p className="mt-8 sm:mt-12 text-xs text-secondary/85">
          طراحی و توسعه با مهر توسط{" "}
          <a
            href="https://www.instagram.com/amir.h.barfar/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-ruby hover:text-gold transition-colors"
          >
            امیر برفر
          </a>
        </p>
      </div>
    </footer>
  );
}
