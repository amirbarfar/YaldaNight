"use client";

import { useState } from "react";
import { useLenis } from "lenis/react";
import { copyToClipboard } from "@/lib/clipboard";
import { scrollToTop } from "@/lib/scroll";
import { YALDA_BLESSINGS } from "../services/blessings.service";

export function useFooterLantern() {
  const [litCount, setLitCount] = useState(0);
  const [blessingIndex, setBlessingIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const lenis = useLenis();

  const isLit = litCount > 0;
  const activeBlessing = YALDA_BLESSINGS[blessingIndex];

  const lightLantern = () => {
    setLitCount((prev) => prev + 1);
    setBlessingIndex((prev) => (prev + 1) % YALDA_BLESSINGS.length);
  };

  const copyPageLink = async () => {
    if (typeof window === "undefined") return;
    const success = await copyToClipboard(window.location.href);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    }
  };

  const handleScrollTop = () => {
    scrollToTop(lenis, 1.3);
  };

  return {
    litCount,
    blessingIndex,
    isLit,
    activeBlessing,
    copied,
    lightLantern,
    copyPageLink,
    handleScrollTop,
  };
}
