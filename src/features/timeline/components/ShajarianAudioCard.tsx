"use client";

import { motion } from "framer-motion";
import { EASE_OUT_EXPO } from "@/lib/motion";

export function ShajarianAudioCard() {
  return (
    <motion.div
      id="documentary"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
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
            title="شب چله - شب یلدا"
            width="100%"
            height="175"
            allow="autoplay"
            loading="lazy"
            src="https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/pedram-nafisi-415777884/shabe-chele-shabe-yalda&color=%239b1b30&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=false"
            className="w-full border-0"
          />
        </div>
      </div>
    </motion.div>
  );
}
