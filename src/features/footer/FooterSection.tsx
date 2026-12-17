"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function FooterSection() {
  const [copied, setCopied] = useState(false);

  const handleShareOrCopy = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: "شب یلدا | آیین مهر و روشنایی",
          text: "این روایت تعاملی و فال حافظ شب یلدا را ببین!",
          url,
        });
        return;
      } catch {
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
    }
  };

  return (
    <footer className="border-t border-gold-subtle mt-16 py-16 px-5 sm:px-8 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-right">
        <div className="max-w-lg">
          <p className="font-display text-2xl sm:text-3xl text-ruby mb-2">
            یلدایتان روشن و پربرکت
          </p>
          <p className="text-sm text-secondary leading-relaxed">
            هر شبِ تاریک و بلند، سرانجام به سپیده مهر می‌رسد. این یادگار کهن
            ایرانی را با عزیزانتان شریک شوید.
          </p>
        </div>

        <div className="flex flex-col items-center md:items-end gap-3">
          <motion.button
            type="button"
            onClick={handleShareOrCopy}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-ruby/40 bg-surface px-6 py-3 text-sm font-bold text-ruby transition-colors hover:bg-ruby hover:text-[#FAF6EE] cursor-pointer"
          >
            <span>کپی لینک برای اشتراک‌گذاری</span>
          </motion.button>

          <AnimatePresence>
            {copied && (
              <motion.span
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-xs font-medium text-gold"
              >
                لینک کپی شد — برای دوستانتان بفرستید
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-12 pt-6 border-t border-gold-subtle/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-secondary">
        <span>میراث فرهنگی شب چله</span>
        <span>ساخته‌شده با عشق به فرهنگ و ادبیات ایران</span>
      </div>
    </footer>
  );
}
