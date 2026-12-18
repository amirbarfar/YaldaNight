"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { useInView } from "framer-motion";
import { AUDIO_SHOWCASE_ITEMS } from "../services/timeline.service";

const AUTO_SWIPE_MS = 10000;
const SOUNDCLOUD_ORIGIN = "https://w.soundcloud.com";

export function useAudioShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isSoundCloudPlaying, setIsSoundCloudPlaying] = useState(false);
  const [isCastboxActive, setIsCastboxActive] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const soundcloudIframeRef = useRef<HTMLIFrameElement | null>(null);
  const castboxIframeRef = useRef<HTMLIFrameElement | null>(null);
  const pointerStartXRef = useRef<number | null>(null);

  const isInView = useInView(containerRef, { amount: 0.25 });
  const total = AUDIO_SHOWCASE_ITEMS.length;
  const activeItem = AUDIO_SHOWCASE_ITEMS[activeIndex];
  const isPlaying = isSoundCloudPlaying || isCastboxActive;

  const registerSoundCloudListeners = useCallback(() => {
    const win = soundcloudIframeRef.current?.contentWindow;
    if (!win) return;
    ["play", "pause", "finish"].forEach((eventName) => {
      win.postMessage(
        JSON.stringify({ method: "addEventListener", value: eventName }),
        SOUNDCLOUD_ORIGIN
      );
    });
  }, []);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== SOUNDCLOUD_ORIGIN) return;
      try {
        const data =
          typeof event.data === "string" ? JSON.parse(event.data) : event.data;
        if (data?.method === "ready") {
          registerSoundCloudListeners();
        } else if (data?.method === "play") {
          setIsSoundCloudPlaying(true);
        } else if (data?.method === "pause" || data?.method === "finish") {
          setIsSoundCloudPlaying(false);
        }
      } catch {
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [registerSoundCloudListeners]);

  useEffect(() => {
    const handleWindowBlur = () => {
      if (document.activeElement === castboxIframeRef.current) {
        setIsCastboxActive(true);
      }
    };

    window.addEventListener("blur", handleWindowBlur);
    return () => window.removeEventListener("blur", handleWindowBlur);
  }, []);

  useEffect(() => {
    if (total <= 1 || isPlaying || !isInView) return;
    const timeout = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTO_SWIPE_MS);

    return () => clearTimeout(timeout);
  }, [activeIndex, total, isPlaying, isInView]);

  const selectIndex = (index: number) => {
    if (index !== 1) {
      setIsCastboxActive(false);
    }
    setActiveIndex(index);
  };

  const nextSlide = () => {
    selectIndex((activeIndex + 1) % total);
  };

  const prevSlide = () => {
    selectIndex((activeIndex - 1 + total) % total);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("button, a")) return;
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
    containerRef,
    soundcloudIframeRef,
    castboxIframeRef,
    registerSoundCloudListeners,
    selectIndex,
    handlePointerDown,
    handlePointerUp,
  };
}
