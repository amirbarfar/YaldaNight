"use client";

import { motion } from "framer-motion";

export function FalOrbEmblem() {
  return (
    <div className="relative w-36 h-36 sm:w-52 sm:h-52 flex items-center justify-center mb-5 sm:mb-6">
      <motion.svg
        viewBox="0 0 180 180"
        className="w-full h-full overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        <g transform="translate(90, 90)">
          <motion.circle
            cx="0"
            cy="0"
            r="80"
            stroke="var(--accent-gold)"
            strokeWidth="1.2"
            strokeDasharray="4 6"
            animate={{ rotate: 360 }}
            transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
          />
          <motion.rect
            x="-46"
            y="-46"
            width="92"
            height="92"
            stroke="var(--accent-gold)"
            strokeWidth="1.3"
            strokeOpacity="0.7"
            animate={{ rotate: -360 }}
            transition={{ duration: 75, repeat: Infinity, ease: "linear" }}
          />
          <motion.rect
            x="-46"
            y="-46"
            width="92"
            height="92"
            stroke="var(--accent-ruby)"
            strokeWidth="1.3"
            strokeOpacity="0.7"
            initial={{ rotate: 45 }}
            animate={{ rotate: 405 }}
            transition={{ duration: 75, repeat: Infinity, ease: "linear" }}
          />
          <circle
            cx="0"
            cy="0"
            r="24"
            fill="var(--accent-ruby)"
            fillOpacity="0.1"
            stroke="var(--accent-ruby)"
            strokeWidth="1.5"
          />
          <path
            d="M0 -12 L3 -3 L12 0 L3 3 L0 12 L-3 3 L-12 0 L-3 -3 Z"
            fill="var(--accent-gold)"
          />
        </g>
      </motion.svg>
    </div>
  );
}
