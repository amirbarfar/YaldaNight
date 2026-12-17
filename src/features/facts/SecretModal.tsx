"use client";

import { AnimatePresence, motion } from "framer-motion";
import { YALDA_FACTS } from "@/data/facts";
import { useSecrets } from "./SecretsContext";
import { FactEmblem } from "./FactEmblem";

export function SecretModal() {
  const { activeSecretId, closeModal } = useSecrets();
  const activeFact = YALDA_FACTS.find((f) => f.id === activeSecretId) ?? null;

  return (
    <AnimatePresence>
      {activeFact && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-primary/40 backdrop-blur-sm p-5"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 10 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-md w-full rounded-3xl border border-gold/45 bg-main p-7 sm:p-9 text-center shadow-[0_24px_80px_rgba(31,26,23,0.22)]"
          >
            <div className="flex justify-center mb-4">
              <FactEmblem emblemKey={activeFact.emblemKey} />
            </div>
            <span className="inline-block text-xs font-bold text-ruby mb-2">
              یک راز کهن کشف شد
            </span>
            <h3 className="font-display text-2xl sm:text-3xl text-primary mb-3">
              {activeFact.title}
            </h3>
            <p className="text-xs font-medium text-gold mb-4">
              {activeFact.question}
            </p>
            <p className="text-sm sm:text-base text-primary/90 leading-8 mb-7">
              {activeFact.fact}
            </p>
            <button
              type="button"
              onClick={closeModal}
              className="rounded-full bg-ruby px-7 py-2.5 text-sm font-bold text-[#FAF6EE] hover:bg-ruby/90 transition-colors cursor-pointer"
            >
              ادامه جست‌وجو
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
