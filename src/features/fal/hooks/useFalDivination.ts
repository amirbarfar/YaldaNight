"use client";

import { useEffect, useRef, useState } from "react";
import { copyToClipboard } from "@/lib/clipboard";
import {
  exportStoryCardPng,
  formatPoemShareText,
  pickRandomPoem,
} from "../services/fal.service";
import { HafezPoem, StoryThemeId } from "../types/fal.types";

export function useFalDivination() {
  const [selectedPoem, setSelectedPoem] = useState<HafezPoem | null>(null);
  const [isDivining, setIsDivining] = useState(false);
  const [shufflingVerse, setShufflingVerse] = useState("");
  const [isDownloading, setIsDownloading] = useState(false);
  const [copiedFal, setCopiedFal] = useState(false);
  const [customWish, setCustomWish] = useState("");
  const [themeId, setThemeId] = useState<StoryThemeId>("parchment");
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isDivining) return;
    const interval = setInterval(() => {
      setShufflingVerse(pickRandomPoem().firstHemistich);
    }, 140);
    return () => clearInterval(interval);
  }, [isDivining]);

  const drawFortune = () => {
    setIsDivining(true);
    setTimeout(() => {
      setSelectedPoem(pickRandomPoem());
      setIsDivining(false);
    }, 1150);
  };

  const downloadStory = async () => {
    if (!cardRef.current || isDownloading) return;
    setIsDownloading(true);
    try {
      await exportStoryCardPng(
        cardRef.current,
        themeId,
        selectedPoem?.ghazalNumber
      );
    } finally {
      setIsDownloading(false);
    }
  };

  const copyPoem = async () => {
    if (!selectedPoem) return;
    const success = await copyToClipboard(formatPoemShareText(selectedPoem));
    if (success) {
      setCopiedFal(true);
      setTimeout(() => setCopiedFal(false), 2500);
    }
  };

  return {
    selectedPoem,
    isDivining,
    shufflingVerse,
    isDownloading,
    copiedFal,
    customWish,
    setCustomWish,
    themeId,
    setThemeId,
    cardRef,
    drawFortune,
    downloadStory,
    copyPoem,
  };
}
