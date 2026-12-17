"use client";

import { motion } from "framer-motion";
import { TimelineIconKey } from "@/types/yalda";

interface ChapterArtworkProps {
  iconKey: TimelineIconKey;
}

export function ChapterArtwork({ iconKey }: ChapterArtworkProps) {
  switch (iconKey) {
    case "mithra":
      return (
        <svg viewBox="0 0 280 280" className="w-56 h-56 sm:w-68 sm:h-68 mx-auto overflow-visible" fill="none" aria-hidden="true">
          <g transform="translate(140, 140)">
            <circle cx="0" cy="0" r="115" stroke="var(--accent-gold)" strokeOpacity="0.4" strokeWidth="1.2" strokeDasharray="4 6" />
            <motion.circle
              cx="0"
              cy="0"
              r="82"
              stroke="var(--accent-gold)"
              strokeWidth="1.3"
              strokeOpacity="0.75"
              strokeDasharray="10 8"
              animate={{ rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
            />
            <motion.circle
              cx="0"
              cy="0"
              r="42"
              stroke="var(--accent-gold)"
              strokeWidth="1.8"
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            <circle cx="0" cy="0" r="24" stroke="var(--accent-ruby)" strokeWidth="1.6" />
            <path
              d="M0 -112v26M0 86v26M-112 0h26M86 0h26M-79 -79l18 18M61 61l18 18M79 -79l-18 18M-61 61l-18 18"
              stroke="var(--accent-gold)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeOpacity="0.85"
            />
            <path d="M-85 75h170" stroke="var(--accent-gold)" strokeWidth="1.2" strokeOpacity="0.5" />
          </g>
        </svg>
      );
    case "cheleh":
      return (
        <svg viewBox="0 0 280 280" className="w-56 h-56 sm:w-68 sm:h-68 mx-auto overflow-visible" fill="none" aria-hidden="true">
          <g transform="translate(140, 140)">
            <circle cx="0" cy="0" r="108" stroke="var(--accent-gold)" strokeWidth="1.2" strokeOpacity="0.55" />
            <motion.circle
              cx="0"
              cy="0"
              r="88"
              stroke="var(--accent-gold)"
              strokeOpacity="0.4"
              strokeWidth="1.2"
              strokeDasharray="2 5"
              animate={{ rotate: -360 }}
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            />
            <path d="M0 -108a108 108 0 0 1 108 108" stroke="var(--accent-gold)" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M0 108a108 108 0 0 1-108-108" stroke="var(--accent-ruby)" strokeWidth="2" strokeLinecap="round" />
            <path d="M12 -44a46 46 0 1 0 34 76 37 37 0 1 1-34-76Z" stroke="var(--accent-gold)" strokeWidth="1.8" strokeLinejoin="round" />
            <circle cx="-44" cy="-44" r="2.6" fill="var(--accent-gold)" />
            <circle cx="52" cy="-52" r="2.2" fill="var(--accent-gold)" />
            <circle cx="-52" cy="46" r="2.2" fill="var(--accent-ruby)" />
          </g>
        </svg>
      );
    case "sofreh":
      return (
        <svg viewBox="0 0 280 280" className="w-56 h-56 sm:w-68 sm:h-68 mx-auto overflow-visible" fill="none" aria-hidden="true">
          <ellipse cx="140" cy="212" rx="95" ry="16" stroke="var(--accent-gold)" strokeWidth="1.3" strokeOpacity="0.6" />
          <path d="M126 78l7-14 7 7 7-7 7 14" stroke="var(--accent-gold)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="140" cy="134" r="56" stroke="var(--accent-gold)" strokeWidth="1.8" />
          <path d="M110 112c14-14 46-14 60 0" stroke="var(--accent-ruby)" strokeWidth="1.6" />
          <motion.g
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <circle cx="122" cy="130" r="3.4" fill="var(--accent-ruby)" />
            <circle cx="142" cy="122" r="2.8" fill="var(--accent-ruby)" />
            <circle cx="158" cy="134" r="3.4" fill="var(--accent-ruby)" />
            <circle cx="134" cy="148" r="2.8" fill="var(--accent-ruby)" />
            <circle cx="150" cy="154" r="2.5" fill="var(--accent-gold)" />
            <circle cx="118" cy="148" r="2.4" fill="var(--accent-gold)" />
          </motion.g>
        </svg>
      );
    case "gathering":
      return (
        <svg viewBox="0 0 280 280" className="w-56 h-56 sm:w-68 sm:h-68 mx-auto overflow-visible" fill="none" aria-hidden="true">
          <path d="M62 214h156" stroke="var(--accent-gold)" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M84 214v-36c0-30 25-54 56-54s56 24 56 54v36" stroke="var(--accent-gold)" strokeWidth="1.6" strokeOpacity="0.8" />
          <g transform="translate(140, 95)">
            <motion.path
              d="M0 -37c10 16 17 28 17 39a17 17 0 0 1-34 0c0-11 7-23 17-39Z"
              stroke="var(--accent-gold)"
              strokeWidth="1.8"
              animate={{ scale: [1, 1.07, 1], opacity: [0.85, 1, 0.85] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            />
            <path d="M0 -17c4 7 7 12 7 17a7 7 0 0 1-14 0c0-5 3-10 7-17Z" fill="var(--accent-ruby)" fillOpacity="0.85" />
          </g>
          <path d="M98 186h84M106 196h68" stroke="var(--accent-gold)" strokeOpacity="0.45" strokeWidth="1.2" />
        </svg>
      );
  }
}
