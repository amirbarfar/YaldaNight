"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { toPersianDigits } from "@/lib/persian";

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
  { id: "documentary", label: "ساندکلاد" },
  { id: "secrets", label: "رازها" },
  { id: "shahnameh", label: "شاهنامه" },
  { id: "fal", label: "فال حافظ" },
];

export function SideTimelineRail() {
  const [activeId, setActiveId] = useState<string>("hero");
  const { scrollYProgress } = useScroll();
  const smoothScaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      const viewportTrigger = window.innerHeight * 0.42;
      let current = RAIL_NODES[0].id;

      for (const node of RAIL_NODES) {
        const el = document.getElementById(node.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportTrigger) {
          current = node.id;
        }
      }

      setActiveId(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleJump = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <aside
      dir="ltr"
      aria-label="خط زمان صفحه"
      className="fixed left-0 inset-y-0 z-40 hidden lg:flex flex-col justify-between py-14 pl-4 pointer-events-none"
    >
      <div
        className="absolute left-4 top-0 bottom-0 w-px bg-gold/25"
        aria-hidden="true"
      />

      <motion.div
        style={{ scaleY: smoothScaleY }}
        className="absolute left-4 top-0 bottom-0 w-[2px] origin-top bg-gradient-to-b from-gold via-ruby to-ruby"
        aria-hidden="true"
      />

      {RAIL_NODES.map((node, index) => {
        const isActive = activeId === node.id;
        return (
          <button
            key={node.id}
            type="button"
            onClick={() => handleJump(node.id)}
            className="group relative flex items-center gap-2.5 pointer-events-auto cursor-pointer focus:outline-none"
          >
            <motion.span
              animate={{
                width: isActive ? 22 : 10,
                backgroundColor: isActive ? "#9B1B30" : "rgba(166, 124, 38, 0.45)",
              }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              className="h-[2px] rounded-full group-hover:!w-5 group-hover:!bg-ruby transition-colors"
            />

            <span
              dir="rtl"
              className={`inline-flex items-center gap-1.5 text-[11px] transition-all duration-300 whitespace-nowrap ${
                isActive
                  ? "text-ruby font-bold opacity-100 translate-x-0"
                  : "text-secondary/50 font-medium opacity-55 group-hover:opacity-100 group-hover:text-primary"
              }`}
            >
              <span className="tabular-nums opacity-70">
                {toPersianDigits(String(index + 1).padStart(2, "0"))}
              </span>
              <span>{node.label}</span>
            </span>
          </button>
        );
      })}
    </aside>
  );
}
