"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface SecretsContextValue {
  discoveredIds: string[];
  activeSecretId: string | null;
  discoverSecret: (id: string) => void;
  closeModal: () => void;
  revealAll: () => void;
}

const SecretsContext = createContext<SecretsContextValue | null>(null);

export const SECRET_HINTS: Record<string, string> = {
  "sasanian-equality":
    "در بخش آغاز صفحه، نشانِ خورشید و هلالِ ماه را لمس کن.",
  "ancient-astronomy":
    "در فصل اولِ داستان شب یلدا، روی خورشیدِ در حال طلوع بزن.",
  "pomegranate-sun":
    "روی یکی از انارهای جداکنندهٔ بین بخش‌ها لمس کن.",
  "vigil-of-light":
    "در طاق‌نمای فصل چهارم (گرد کرسی)، شعلهٔ چراغِ روشن را لمس کن.",
};

export function SecretsProvider({ children }: { children: ReactNode }) {
  const [discoveredIds, setDiscoveredIds] = useState<string[]>([]);
  const [activeSecretId, setActiveSecretId] = useState<string | null>(null);

  const discoverSecret = (id: string) => {
    setDiscoveredIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setActiveSecretId(id);
  };

  const closeModal = () => {
    setActiveSecretId(null);
  };

  const revealAll = () => {
    setDiscoveredIds(Object.keys(SECRET_HINTS));
  };

  return (
    <SecretsContext.Provider
      value={{
        discoveredIds,
        activeSecretId,
        discoverSecret,
        closeModal,
        revealAll,
      }}
    >
      {children}
    </SecretsContext.Provider>
  );
}

export function useSecrets() {
  const ctx = useContext(SecretsContext);
  if (!ctx) {
    throw new Error("useSecrets must be used inside SecretsProvider");
  }
  return ctx;
}
