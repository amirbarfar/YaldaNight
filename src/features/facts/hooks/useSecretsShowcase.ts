"use client";

import { useEffect, useState, type KeyboardEvent } from "react";
import { YALDA_FACTS } from "@/data/facts";

export function useSecretsShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const total = YALDA_FACTS.length;
  const activeFact = YALDA_FACTS[activeIndex];
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;
  const prevFact = YALDA_FACTS[prevIndex];
  const nextFact = YALDA_FACTS[nextIndex];

  useEffect(() => {
    if (!isLightboxOpen) return;
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsLightboxOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isLightboxOpen]);

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (isLightboxOpen) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setActiveIndex(nextIndex);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setActiveIndex(prevIndex);
    }
  };

  return {
    facts: YALDA_FACTS,
    activeIndex,
    setActiveIndex,
    activeFact,
    prevIndex,
    nextIndex,
    prevFact,
    nextFact,
    isLightboxOpen,
    openLightbox: () => setIsLightboxOpen(true),
    closeLightbox: () => setIsLightboxOpen(false),
    handleKeyDown,
  };
}
