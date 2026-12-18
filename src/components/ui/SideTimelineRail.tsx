"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { padTwoDigitsPersian } from "@/lib/persian";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { scrollToElementById } from "@/lib/scroll";

interface RailNode {
  id: string;
  label: string;
}

const RAIL_NODES: RailNode[] = [
  { id: "hero", label: "آغاز" },
  { id: "chapter-mithraism", label: "آیین مهر" },
  { id: "chapter-cheleh", label: "راز چله" },
  { id: "chapter-sofreh", label: "سفره یلدا" },
  { id: "chapter-gathering", label: "شب‌نشینی" },
  { id: "documentary", label: "آوا و پادکست" },
  { id: "secrets", label: "رازها" },
  { id: "shahnameh", label: "شاهنامه" },
  { id: "fal", label: "فال حافظ" },
];

export function SideTimelineRail() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const handleScroll = () => {
      const viewportTrigger = window.innerHeight * 0.42;
      let currentIdx = 0;

      RAIL_NODES.forEach((node, idx) => {
        const el = document.getElementById(node.id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportTrigger) {
          currentIdx = idx;
        }
      });

      setActiveIndex(currentIdx);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleJump = (id: string) => {
    scrollToElementById(id, lenis, 1.15);
  };

  const progressPct =
    RAIL_NODES.length > 1 ? (activeIndex / (RAIL_NODES.length - 1)) * 100 : 0;

  return (
    <aside
      dir="ltr"
      aria-label="فهرست بخش‌های صفحه"
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
      className="fixed left-4 xl:left-6 top-1/2 -translate-y-1/2 z-40 hidden lg:block"
    >
      <motion.nav
        layout
        transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
        className="relative flex flex-col gap-1 rounded-2xl border border-gold/30 bg-main/92 backdrop-blur-md p-2 shadow-[0_14px_38px_rgba(31,26,23,0.09)]"
      >
        <div className="relative flex flex-col gap-1.5">
          <div
            className="absolute left-[11px] top-3 bottom-3 w-[1.5px] rounded-full bg-gold/20 pointer-events-none"
            aria-hidden="true"
          >
            <motion.div
              animate={{ height: `${progressPct}%` }}
              transition={{ type: "spring", stiffness: 220, damping: 26 }}
              className="w-full rounded-full bg-gradient-to-b from-gold to-ruby"
            />
          </div>

          {RAIL_NODES.map((node, index) => {
            const isActive = activeIndex === index;
            const isPassed = index < activeIndex;

            return (
              <button
                key={node.id}
                type="button"
                onClick={() => handleJump(node.id)}
                onFocus={() => setIsExpanded(true)}
                onBlur={() => setIsExpanded(false)}
                aria-current={isActive ? "location" : undefined}
                aria-label={node.label}
                className={`group relative z-10 flex items-center gap-2.5 rounded-xl px-1.5 py-1.5 transition-colors cursor-pointer focus:outline-none ${
                  isExpanded
                    ? isActive
                      ? "bg-ruby/10 text-ruby"
                      : "hover:bg-surface text-secondary hover:text-primary"
                    : "hover:bg-surface/80"
                }`}
              >
                <span className="relative flex h-3 w-3 shrink-0 items-center justify-center">
                  {isActive && (
                    <motion.span
                      layoutId="rail-active-ring"
                      transition={{ type: "spring", stiffness: 320, damping: 26 }}
                      className="absolute inset-0 rounded-full bg-ruby/20 scale-150"
                      aria-hidden="true"
                    />
                  )}
                  <span
                    className={`block transition-all duration-200 ${
                      isActive
                        ? "h-2.5 w-2.5 rotate-45 rounded-[2px] bg-ruby shadow-[0_0_8px_rgba(155,27,48,0.45)]"
                        : isPassed
                          ? "h-2 w-2 rounded-full bg-gold"
                          : "h-1.5 w-1.5 rounded-full bg-gold/45 group-hover:bg-ruby/70 group-hover:scale-125"
                    }`}
                  />
                </span>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.span
                      dir="rtl"
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: "auto" }}
                      exit={{ opacity: 0, width: 0 }}
                      transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                      className="overflow-hidden whitespace-nowrap"
                    >
                      <span
                        className={`min-w-[108px] flex items-center justify-start gap-1.5 pr-1 text-right text-xs ${
                          isActive
                            ? "font-bold text-ruby"
                            : "font-medium text-secondary group-hover:text-primary"
                        }`}
                      >
                        <span className="tabular-nums text-[10px] text-gold font-bold shrink-0">
                          {padTwoDigitsPersian(index + 1)}
                        </span>
                        <span>{node.label}</span>
                      </span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            );
          })}
        </div>
      </motion.nav>
    </aside>
  );
}
