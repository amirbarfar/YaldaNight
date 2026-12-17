"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

interface CelestialEmblemProps {
  scrollYProgress: MotionValue<number>;
}

const RAY_ANGLES = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

export function CelestialEmblem({ scrollYProgress }: CelestialEmblemProps) {
  const outerRotate = useTransform(scrollYProgress, [0, 1], [0, 45]);
  const sunRotate = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const sunScale = useTransform(scrollYProgress, [0, 0.7], [0.88, 1.12]);
  const emblemOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);
  const emblemY = useTransform(scrollYProgress, [0, 1], [0, 60]);

  return (
    <motion.div
      style={{ opacity: emblemOpacity, y: emblemY }}
      className="relative flex items-center justify-center w-44 h-44 sm:w-56 sm:h-56 mx-auto mb-8 select-none"
      aria-hidden="true"
    >
      <div
        className="absolute inset-4 rounded-full blur-2xl opacity-30"
        style={{
          background:
            "radial-gradient(circle, var(--accent-gold) 0%, var(--accent-ruby) 55%, transparent 75%)",
        }}
      />

      <motion.svg
        viewBox="0 0 240 240"
        className="w-full h-full overflow-visible"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.g style={{ rotate: outerRotate, transformOrigin: "120px 120px" }}>
          <circle
            cx="120"
            cy="120"
            r="104"
            fill="none"
            stroke="var(--accent-gold)"
            strokeWidth="0.75"
            strokeOpacity="0.3"
            strokeDasharray="3 6"
          />
          <circle
            cx="120"
            cy="120"
            r="88"
            fill="none"
            stroke="var(--accent-gold)"
            strokeWidth="0.6"
            strokeOpacity="0.2"
          />
          {RAY_ANGLES.map((angle) => {
            const rad = (angle * Math.PI) / 180;
            const x1 = 120 + Math.cos(rad) * 98;
            const y1 = 120 + Math.sin(rad) * 98;
            const x2 = 120 + Math.cos(rad) * 104;
            const y2 = 120 + Math.sin(rad) * 104;
            return (
              <line
                key={angle}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="var(--accent-gold)"
                strokeWidth="1"
                strokeOpacity="0.45"
              />
            );
          })}
        </motion.g>

        <motion.g
          style={{
            rotate: sunRotate,
            scale: sunScale,
            transformOrigin: "120px 120px",
          }}
        >
          {RAY_ANGLES.map((angle) => {
            const rad = (angle * Math.PI) / 180;
            const x1 = 120 + Math.cos(rad) * 44;
            const y1 = 120 + Math.sin(rad) * 44;
            const x2 = 120 + Math.cos(rad) * 62;
            const y2 = 120 + Math.sin(rad) * 62;
            return (
              <line
                key={`sun-${angle}`}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="var(--accent-gold)"
                strokeWidth="0.9"
                strokeOpacity="0.55"
                strokeLinecap="round"
              />
            );
          })}
          <circle
            cx="120"
            cy="120"
            r="34"
            fill="none"
            stroke="var(--accent-gold)"
            strokeWidth="1.2"
            strokeOpacity="0.65"
          />
        </motion.g>

        <path
          d="M128 84 A36 36 0 1 0 154 144 A29 29 0 1 1 128 84 Z"
          fill="none"
          stroke="var(--accent-gold)"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        <path
          d="M62 66 L64 72 L70 74 L64 76 L62 82 L60 76 L54 74 L60 72 Z"
          fill="var(--accent-gold)"
          fillOpacity="0.75"
        />
        <path
          d="M178 160 L179.5 164.5 L184 166 L179.5 167.5 L178 172 L176.5 167.5 L172 166 L176.5 164.5 Z"
          fill="var(--accent-gold)"
          fillOpacity="0.65"
        />
        <circle cx="174" cy="70" r="1.6" fill="var(--accent-gold)" fillOpacity="0.7" />
        <circle cx="72" cy="172" r="1.4" fill="var(--accent-ruby)" fillOpacity="0.9" />
      </motion.svg>
    </motion.div>
  );
}
