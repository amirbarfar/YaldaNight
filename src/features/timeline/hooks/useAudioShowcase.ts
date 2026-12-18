"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { AUDIO_SHOWCASE_ITEMS } from "../services/timeline.service";

const AUTO_SWIPE_MS = 10000;

export function useAudioShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const pointerStartXRef = useRef<number | null>(null);

  const total = AUDIO_SHOWCASE_ITEMS.length;
  const activeItem = AUDIO_SHOWCASE_ITEMS[activeIndex];

  useEffect(() => {
    if (total <= 1 || isAudioPlaying) return;
    const timeout = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTO_SWIPE_MS);

    return () => clearTimeout(timeout);
  }, [activeIndex, total, isAudioPlaying]);

  const selectIndex = (index: number) => {
    setActiveIndex(index);
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("button, a, input")) return;
    pointerStartXRef.current = event.clientX;
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerStartXRef.current === null) return;
    const deltaX = event.clientX - pointerStartXRef.current;
    pointerStartXRef.current = null;
    if (Math.abs(deltaX) < 40) return;
    if (deltaX > 0) {
      nextSlide();
    } else {
      prevSlide();
    }
  };

  return {
    items: AUDIO_SHOWCASE_ITEMS,
    activeIndex,
    activeItem,
    setIsAudioPlaying,
    selectIndex,
    nextSlide,
    prevSlide,
    handlePointerDown,
    handlePointerUp,
  };
}
