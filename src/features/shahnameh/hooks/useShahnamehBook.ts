"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from "react";
import { SHAHNAMEH_TALES } from "@/data/shahnameh";
import { easeInOutCubic } from "@/lib/motion";
import { FlipDirection, FlipState } from "../types/shahnameh.types";

export function useShahnamehBook() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [flipState, setFlipState] = useState<FlipState | null>(null);
  const [mobileDirection, setMobileDirection] = useState(1);

  const bookRef = useRef<HTMLDivElement>(null);
  const leafRef = useRef<HTMLDivElement>(null);
  const sheenFrontRef = useRef<HTMLDivElement>(null);
  const sheenBackRef = useRef<HTMLDivElement>(null);
  const underShadowRef = useRef<HTMLDivElement>(null);

  const progressRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const dragSessionRef = useRef<{
    startX: number;
    direction: FlipDirection | null;
    targetIndex: number | null;
  } | null>(null);

  const total = SHAHNAMEH_TALES.length;
  const activeTale = SHAHNAMEH_TALES[selectedIndex];

  const applyProgressStyles = useCallback(
    (p: number, direction: FlipDirection) => {
      progressRef.current = p;
      const angle = direction === "next" ? p * 180 : -p * 180;
      const sheen = Math.sin(p * Math.PI) * 0.36;
      const shadow = Math.sin(p * Math.PI) * 0.28;

      if (leafRef.current) {
        leafRef.current.style.transform = `rotateY(${angle}deg)`;
      }
      if (sheenFrontRef.current) {
        sheenFrontRef.current.style.opacity = String(sheen);
      }
      if (sheenBackRef.current) {
        sheenBackRef.current.style.opacity = String(sheen);
      }
      if (underShadowRef.current) {
        underShadowRef.current.style.opacity = String(shadow);
      }
    },
    []
  );

  const runProgressAnimation = useCallback(
    (
      from: number,
      to: number,
      durationMs: number,
      direction: FlipDirection,
      onDone: () => void
    ) => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }

      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const rawT = Math.min(1, elapsed / durationMs);
        const eased = easeInOutCubic(rawT);
        const current = from + (to - from) * eased;
        applyProgressStyles(current, direction);

        if (rawT < 1) {
          rafRef.current = requestAnimationFrame(step);
        } else {
          rafRef.current = null;
          onDone();
        }
      };

      rafRef.current = requestAnimationFrame(step);
    },
    [applyProgressStyles]
  );

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!flipState || flipState.mode !== "auto") return;

    applyProgressStyles(0, flipState.direction);
    const id = requestAnimationFrame(() => {
      runProgressAnimation(0, 1, 880, flipState.direction, () => {
        setSelectedIndex(flipState.targetIndex);
        setFlipState(null);
        progressRef.current = 0;
      });
    });

    return () => {
      cancelAnimationFrame(id);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [flipState, applyProgressStyles, runProgressAnimation]);

  const triggerFlip = (nextIndex: number) => {
    if (
      flipState !== null ||
      nextIndex === selectedIndex ||
      nextIndex < 0 ||
      nextIndex >= total
    ) {
      return;
    }

    const direction: FlipDirection =
      nextIndex > selectedIndex ? "next" : "prev";
    setMobileDirection(direction === "next" ? 1 : -1);

    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      setSelectedIndex(nextIndex);
      return;
    }

    progressRef.current = 0;
    setFlipState({ direction, targetIndex: nextIndex, mode: "auto" });
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (flipState !== null || !bookRef.current) return;
    if ((e.target as HTMLElement).closest("button")) return;

    dragSessionRef.current = {
      startX: e.clientX,
      direction: null,
      targetIndex: null,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const session = dragSessionRef.current;
    if (!session || !bookRef.current) return;

    const deltaX = e.clientX - session.startX;

    if (!session.direction) {
      if (Math.abs(deltaX) < 6) return;

      if (deltaX > 0 && selectedIndex < total - 1) {
        session.direction = "next";
        session.targetIndex = selectedIndex + 1;
        progressRef.current = 0;
        setFlipState({
          direction: "next",
          targetIndex: session.targetIndex,
          mode: "drag",
        });
      } else if (deltaX < 0 && selectedIndex > 0) {
        session.direction = "prev";
        session.targetIndex = selectedIndex - 1;
        progressRef.current = 0;
        setFlipState({
          direction: "prev",
          targetIndex: session.targetIndex,
          mode: "drag",
        });
      } else {
        return;
      }
    }

    const bookWidth = bookRef.current.offsetWidth || 800;
    const rawProgress =
      session.direction === "next"
        ? deltaX / (bookWidth * 0.44)
        : -deltaX / (bookWidth * 0.44);
    const clamped = Math.max(0, Math.min(1, rawProgress));
    applyProgressStyles(clamped, session.direction);
  };

  const handlePointerUp = () => {
    const session = dragSessionRef.current;
    if (!session) return;
    dragSessionRef.current = null;

    if (!session.direction || session.targetIndex === null) {
      setFlipState(null);
      progressRef.current = 0;
      return;
    }

    const dir = session.direction;
    const targetIdx = session.targetIndex;
    const currentProgress = progressRef.current;

    if (currentProgress > 0.25) {
      runProgressAnimation(currentProgress, 1, 460, dir, () => {
        setSelectedIndex(targetIdx);
        setFlipState(null);
        progressRef.current = 0;
      });
    } else {
      runProgressAnimation(currentProgress, 0, 320, dir, () => {
        setFlipState(null);
        progressRef.current = 0;
      });
    }
  };

  const leftBaseIndex =
    flipState?.direction === "next" ? flipState.targetIndex : selectedIndex;
  const rightBaseIndex =
    flipState?.direction === "prev" ? flipState.targetIndex : selectedIndex;

  return {
    tales: SHAHNAMEH_TALES,
    total,
    selectedIndex,
    activeTale,
    flipState,
    mobileDirection,
    leftBaseIndex,
    rightBaseIndex,
    bookRef,
    leafRef,
    sheenFrontRef,
    sheenBackRef,
    underShadowRef,
    triggerFlip,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
  };
}
