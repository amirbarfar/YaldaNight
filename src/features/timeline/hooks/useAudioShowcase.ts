"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { AUDIO_SHOWCASE_ITEMS } from "../services/timeline.service";

const AUTO_SWIPE_SECONDS = 10;

export function useAudioShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(AUTO_SWIPE_SECONDS);
  const [isAutoEnabled, setIsAutoEnabled] = useState(true);
  const [isInteracting, setIsInteracting] = useState(false);
  const pointerStartXRef = useRef<number | null>(null);

  const total = AUDIO_SHOWCASE_ITEMS.length;
  const activeItem = AUDIO_SHOWCASE_ITEMS[activeIndex];
  const isPaused = !isAutoEnabled || isInteracting;

  useEffect(() => {
    if (isPaused || total <= 1) return;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setActiveIndex((idx) => (idx + 1) % total);
          return AUTO_SWIPE_SECONDS;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPaused, total]);

  const selectIndex = (index: number) => {
    setActiveIndex(index);
    setSecondsLeft(AUTO_SWIPE_SECONDS);
  };

  const nextSlide = () => {
    selectIndex((activeIndex + 1) % total);
  };

  const prevSlide = () => {
    selectIndex((activeIndex - 1 + total) % total);
  };

  const toggleAuto = () => {
    setIsAutoEnabled((prev) => !prev);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    pointerStartXRef.current = event.clientX;
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerStartXRef.current === null) return;
    const deltaX = event.clientX - pointerStartXRef.current;
    pointerStartXRef.current = null;
    if (Math.abs(deltaX) < 40) return;
    if (deltaX < 0) {
      nextSlide();
    } else {
      prevSlide();
    }
  };

  return {
    items: AUDIO_SHOWCASE_ITEMS,
    activeIndex,
    activeItem,
    secondsLeft,
    totalSeconds: AUTO_SWIPE_SECONDS,
    isAutoEnabled,
    isPaused,
    selectIndex,
    nextSlide,
    prevSlide,
    toggleAuto,
    setIsInteracting,
    handlePointerDown,
    handlePointerUp,
  };
}
