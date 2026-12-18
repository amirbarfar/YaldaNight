"use client";

import { motion } from "framer-motion";
import { StoryArtKey } from "../types/shahnameh.types";

export function StoryIllustration({ artKey }: { artKey: StoryArtKey }) {
  switch (artKey) {
    case "kaveh":
      return (
        <svg viewBox="0 0 220 220" className="w-44 h-44 sm:w-52 sm:h-52 mx-auto overflow-visible" fill="none" aria-hidden="true">
          <line x1="110" y1="24" x2="110" y2="196" stroke="var(--accent-gold)" strokeWidth="2.2" strokeLinecap="round" />
          <motion.path
            d="M110 34 L178 52 L162 96 L110 110 Z"
            fill="var(--accent-ruby)"
            fillOpacity="0.16"
            stroke="var(--accent-ruby)"
            strokeWidth="1.8"
            animate={{ skewY: [0, 2, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          />
          <path d="M126 58 L150 66 L142 88 L124 84 Z" stroke="var(--accent-gold)" strokeWidth="1.3" />
          <circle cx="110" cy="24" r="5" fill="var(--accent-gold)" />
          <path d="M74 196 H146" stroke="var(--accent-gold)" strokeWidth="1.5" strokeOpacity="0.6" />
        </svg>
      );
    case "zal":
      return (
        <svg viewBox="0 0 220 220" className="w-44 h-44 sm:w-52 sm:h-52 mx-auto overflow-visible" fill="none" aria-hidden="true">
          <path d="M24 176 L78 104 L118 144 L158 88 L198 176 Z" stroke="var(--accent-gold)" strokeWidth="1.4" strokeOpacity="0.55" fill="var(--accent-gold)" fillOpacity="0.06" />
          <motion.g
            animate={{ y: [0, -5, 0], rotate: [-1.5, 1.5, -1.5] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "110px 90px" }}
          >
            <path d="M60 110 C82 70, 134 52, 174 44 C156 84, 122 116, 60 110 Z" fill="var(--accent-ruby)" fillOpacity="0.14" stroke="var(--accent-ruby)" strokeWidth="1.8" />
            <path d="M54 114 L166 48" stroke="var(--accent-gold)" strokeWidth="1.5" />
            <circle cx="166" cy="48" r="4" fill="var(--accent-gold)" />
          </motion.g>
        </svg>
      );
    case "rostam":
      return (
        <svg viewBox="0 0 220 220" className="w-44 h-44 sm:w-52 sm:h-52 mx-auto overflow-visible" fill="none" aria-hidden="true">
          <circle cx="110" cy="110" r="70" stroke="var(--accent-gold)" strokeWidth="1.8" fill="var(--accent-gold)" fillOpacity="0.07" />
          <circle cx="110" cy="110" r="50" stroke="var(--accent-ruby)" strokeWidth="1.5" strokeDasharray="5 5" />
          <path d="M110 34 V186 M34 110 H186" stroke="var(--accent-gold)" strokeWidth="1" strokeOpacity="0.45" />
          <circle cx="110" cy="110" r="14" fill="var(--accent-ruby)" fillOpacity="0.22" stroke="var(--accent-ruby)" strokeWidth="1.8" />
        </svg>
      );
    case "arash":
      return (
        <svg viewBox="0 0 220 220" className="w-44 h-44 sm:w-52 sm:h-52 mx-auto overflow-visible" fill="none" aria-hidden="true">
          <motion.path
            d="M72 44 C118 76, 118 144, 72 176"
            stroke="var(--accent-gold)"
            strokeWidth="2.4"
            strokeLinecap="round"
            animate={{
              d: [
                "M72 44 C118 76, 118 144, 72 176",
                "M68 48 C114 78, 114 142, 68 172",
                "M72 44 C118 76, 118 144, 72 176",
              ],
            }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.path
            d="M72 44 Q72 110 72 176"
            stroke="var(--accent-gold)"
            strokeWidth="1.3"
            strokeOpacity="0.8"
            animate={{
              d: [
                "M72 44 Q72 110 72 176",
                "M68 48 Q38 110 68 172",
                "M72 44 Q72 110 72 176",
              ],
            }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.g
            animate={{ x: [0, -16, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <line x1="56" y1="110" x2="182" y2="110" stroke="var(--accent-ruby)" strokeWidth="2.2" />
            <path d="M170 102 L184 110 L170 118" stroke="var(--accent-ruby)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M56 105 L64 110 L56 115" stroke="var(--accent-gold)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </motion.g>
        </svg>
      );
    case "siavash":
      return (
        <svg viewBox="0 0 220 220" className="w-44 h-44 sm:w-52 sm:h-52 mx-auto overflow-visible" fill="none" aria-hidden="true">
          <motion.path
            d="M110 34 C144 74, 162 108, 162 138 A52 52 0 0 1 58 138 C58 108, 76 74, 110 34 Z"
            fill="var(--accent-gold)"
            fillOpacity="0.16"
            stroke="var(--accent-gold)"
            strokeWidth="1.8"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "110px 140px" }}
          />
          <path
            d="M110 82 C128 104, 138 122, 138 140 A28 28 0 0 1 82 140 C82 122, 92 104, 110 82 Z"
            fill="var(--accent-ruby)"
            fillOpacity="0.24"
            stroke="var(--accent-ruby)"
            strokeWidth="1.6"
          />
        </svg>
      );
    case "jamshid":
      return (
        <svg viewBox="0 0 220 220" className="w-44 h-44 sm:w-52 sm:h-52 mx-auto overflow-visible" fill="none" aria-hidden="true">
          <g transform="translate(110, 110)">
            <motion.circle
              cx="0"
              cy="0"
              r="64"
              stroke="var(--accent-gold)"
              strokeWidth="1.4"
              strokeDasharray="6 6"
              animate={{ rotate: 360 }}
              transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
            />
            <circle cx="0" cy="0" r="36" fill="var(--accent-gold)" fillOpacity="0.15" stroke="var(--accent-gold)" strokeWidth="1.8" />
            <path d="M-26 38 H26 L34 16 L14 24 L0 6 L-14 24 L-34 16 Z" fill="var(--accent-ruby)" fillOpacity="0.2" stroke="var(--accent-ruby)" strokeWidth="1.6" strokeLinejoin="round" />
          </g>
        </svg>
      );
    case "rakhsh":
      return (
        <svg viewBox="0 0 220 220" className="w-44 h-44 sm:w-52 sm:h-52 mx-auto overflow-visible" fill="none" aria-hidden="true">
          <path d="M122 46 A58 58 0 1 0 166 144 A44 44 0 1 1 122 46 Z" fill="var(--accent-gold)" fillOpacity="0.14" stroke="var(--accent-gold)" strokeWidth="1.8" />
          <circle cx="148" cy="78" r="3" fill="var(--accent-ruby)" />
          <path d="M62 174 C88 156, 132 156, 162 174" stroke="var(--accent-ruby)" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="110" cy="110" r="14" stroke="var(--accent-ruby)" strokeWidth="1.4" />
        </svg>
      );
    case "sohrab":
      return (
        <svg viewBox="0 0 220 220" className="w-44 h-44 sm:w-52 sm:h-52 mx-auto overflow-visible" fill="none" aria-hidden="true">
          <circle cx="110" cy="110" r="64" stroke="var(--accent-gold)" strokeWidth="1.4" strokeDasharray="4 5" />
          <path d="M52 168 L168 52" stroke="var(--accent-gold)" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M168 168 L52 52" stroke="var(--accent-ruby)" strokeWidth="2.2" strokeLinecap="round" />
          <motion.circle
            cx="110"
            cy="110"
            r="22"
            fill="var(--accent-ruby)"
            fillOpacity="0.2"
            stroke="var(--accent-gold)"
            strokeWidth="2"
            animate={{ scale: [1, 1.07, 1] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "110px 110px" }}
          />
          <circle cx="110" cy="110" r="8" fill="var(--accent-ruby)" stroke="var(--accent-gold)" strokeWidth="1.4" />
        </svg>
      );
  }
}
