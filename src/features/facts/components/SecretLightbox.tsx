"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { YaldaFact } from "../types/facts.types";

interface SecretLightboxProps {
  fact: YaldaFact;
  isOpen: boolean;
  onClose: () => void;
}

export function SecretLightbox({ fact, isOpen, onClose }: SecretLightboxProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-primary/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={fact.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full rounded-2xl bg-main border border-gold/40 p-3 sm:p-4 shadow-2xl"
          >
            <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-surface">
              <Image
                src={fact.image}
                alt={fact.imageAlt}
                fill
                sizes="(max-width: 1024px) 95vw, 900px"
                className="object-cover"
              />
            </div>
            <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 px-1">
              <div>
                <h4 className="font-display text-base sm:text-xl text-primary">
                  {fact.title}
                </h4>
                <p className="text-xs sm:text-sm text-secondary mt-0.5">
                  {fact.imageCaption}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="self-end sm:self-auto shrink-0 rounded-full border border-gold/35 px-3.5 py-1.5 text-xs font-medium text-primary hover:border-ruby hover:text-ruby transition-colors cursor-pointer"
              >
                بستن
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
