"use client";

import { AnimatePresence, motion } from "framer-motion";
import { YALDA_FACTS } from "@/data/facts";
import { toPersianDigits } from "@/lib/persian";
import { useSecrets } from "./SecretsContext";
import { FactEmblem } from "./FactEmblem";

function ModalCorner({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      className={`w-6 h-6 text-gold/75 pointer-events-none ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      aria-hidden="true"
    >
      <path d="M2 26V8C2 4.7 4.7 2 8 2h18" />
      <circle cx="7" cy="7" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function SecretModal() {
  const { activeSecretId, discoveredIds, closeModal } = useSecrets();
  const activeFact = YALDA_FACTS.find((f) => f.id === activeSecretId) ?? null;

  return (
    <AnimatePresence>
      {activeFact && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-primary/45 backdrop-blur-sm p-5"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: "spring", stiffness: 250, damping: 22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-md w-full rounded-3xl border border-gold/50 bg-main p-8 sm:p-10 text-center shadow-[0_28px_90px_rgba(31,26,23,0.28)] overflow-hidden"
          >
            <div className="absolute inset-3 rounded-2xl border border-gold/20 pointer-events-none" />
            <ModalCorner className="absolute top-3.5 right-3.5" />
            <ModalCorner className="absolute top-3.5 left-3.5 -scale-x-100" />
            <ModalCorner className="absolute bottom-3.5 right-3.5 -scale-y-100" />
            <ModalCorner className="absolute bottom-3.5 left-3.5 -scale-x-100 -scale-y-100" />

            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full border border-gold/40 bg-surface mb-4">
                <FactEmblem emblemKey={activeFact.emblemKey} />
              </div>

              <span className="block text-[11px] font-bold text-ruby tracking-wide mb-2 tabular-nums">
                راز کشف‌شده • {toPersianDigits(discoveredIds.length)} از{" "}
                {toPersianDigits(YALDA_FACTS.length)}
              </span>

              <h3 className="font-display text-2xl sm:text-3xl text-primary mb-2">
                {activeFact.title}
              </h3>

              <p className="text-xs font-medium text-gold mb-4">
                {activeFact.question}
              </p>

              <div className="w-10 h-px bg-ruby/40 mx-auto mb-4" />

              <p className="text-sm sm:text-base text-primary/90 leading-8 mb-7">
                {activeFact.fact}
              </p>

              <motion.button
                type="button"
                onClick={closeModal}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="rounded-full bg-ruby px-8 py-3 text-sm font-bold text-[#FAF6EE] shadow-[0_8px_24px_rgba(155,27,48,0.24)] hover:bg-ruby/90 transition-colors cursor-pointer"
              >
                {discoveredIds.length === YALDA_FACTS.length
                  ? "تبریک! همه رازها کشف شد"
                  : "ادامه جست‌وجو"}
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
