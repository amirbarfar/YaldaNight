"use client";

import { motion, MotionValue, useTransform } from "framer-motion";
import { useSecrets } from "@/features/facts/SecretsContext";

interface CelestialEmblemProps {
  scrollYProgress: MotionValue<number>;
}

const RAY_ANGLES = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

const OUTER_TICKS = RAY_ANGLES.map((angle) => {
  const rad = (angle * Math.PI) / 180;
  return {
    angle,
    x1: Number((120 + Math.cos(rad) * 98).toFixed(3)),
    y1: Number((120 + Math.sin(rad) * 98).toFixed(3)),
    x2: Number((120 + Math.cos(rad) * 105).toFixed(3)),
    y2: Number((120 + Math.sin(rad) * 105).toFixed(3)),
  };
});

const SUN_RAYS = RAY_ANGLES.map((angle) => {
  const rad = (angle * Math.PI) / 180;
  return {
    angle,
    x1: Number((120 + Math.cos(rad) * 44).toFixed(3)),
    y1: Number((120 + Math.sin(rad) * 44).toFixed(3)),
    x2: Number((120 + Math.cos(rad) * 64).toFixed(3)),
    y2: Number((120 + Math.sin(rad) * 64).toFixed(3)),
  };
});

export function CelestialEmblem({ scrollYProgress }: CelestialEmblemProps) {
  const { discoverSecret, discoveredIds } = useSecrets();
  const isDiscovered = discoveredIds.includes("sasanian-equality");
  const outerRotate = useTransform(scrollYProgress, [0, 1], [0, 75]);
  const sunRotate = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const sunScale = useTransform(scrollYProgress, [0, 0.7], [0.9, 1.18]);
  const emblemOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.12]);
  const emblemY = useTransform(scrollYProgress, [0, 1], [0, 75]);

  return (
    <motion.div
      style={{ opacity: emblemOpacity, y: emblemY }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      onClick={() => discoverSecret("sasanian-equality")}
      role="button"
      tabIndex={0}
      aria-label="نشان ماه و خورشید"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          discoverSecret("sasanian-equality");
        }
      }}
      className="group relative flex items-center justify-center w-44 h-44 sm:w-56 sm:h-56 mx-auto mb-8 select-none cursor-pointer"
    >
      {!isDiscovered && (
        <span
          className="absolute top-3 right-6 flex h-3 w-3 pointer-events-none"
          aria-hidden="true"
        >
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ruby opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-ruby" />
        </span>
      )}
      <div
        className="absolute inset-6 rounded-full blur-2xl opacity-20"
        style={{
          background:
            "radial-gradient(circle, var(--accent-gold) 0%, var(--accent-ruby) 60%, transparent 80%)",
        }}
      />

      <motion.svg
        viewBox="0 0 240 240"
        className="w-full h-full overflow-visible"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.g
          style={{ rotate: outerRotate }}
          animate={{ rotate: 360 }}
          transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
        >
          <circle
            cx="120"
            cy="120"
            r="105"
            fill="none"
            stroke="var(--accent-gold)"
            strokeWidth="1.2"
            strokeOpacity="0.65"
            strokeDasharray="3 6"
          />
          <circle
            cx="120"
            cy="120"
            r="88"
            fill="none"
            stroke="var(--accent-gold)"
            strokeWidth="0.9"
            strokeOpacity="0.45"
          />
          {OUTER_TICKS.map((tick) => (
            <line
              key={tick.angle}
              x1={tick.x1}
              y1={tick.y1}
              x2={tick.x2}
              y2={tick.y2}
              stroke="var(--accent-gold)"
              strokeWidth="1.4"
              strokeOpacity="0.75"
            />
          ))}
        </motion.g>

        <motion.g
          style={{
            rotate: sunRotate,
            scale: sunScale,
            transformOrigin: "120px 120px",
          }}
        >
          {SUN_RAYS.map((ray) => (
            <line
              key={`sun-${ray.angle}`}
              x1={ray.x1}
              y1={ray.y1}
              x2={ray.x2}
              y2={ray.y2}
              stroke="var(--accent-ruby)"
              strokeWidth="1.35"
              strokeOpacity="0.75"
              strokeLinecap="round"
            />
          ))}
          <circle
            cx="120"
            cy="120"
            r="34"
            fill="none"
            stroke="var(--accent-gold)"
            strokeWidth="1.6"
            strokeOpacity="0.9"
          />
        </motion.g>

        <path
          d="M128 84 A36 36 0 1 0 154 144 A29 29 0 1 1 128 84 Z"
          fill="none"
          stroke="var(--accent-ruby)"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />

        <path
          d="M62 66 L64 72 L70 74 L64 76 L62 82 L60 76 L54 74 L60 72 Z"
          fill="var(--accent-gold)"
        />
        <path
          d="M178 160 L179.5 164.5 L184 166 L179.5 167.5 L178 172 L176.5 167.5 L172 166 L176.5 164.5 Z"
          fill="var(--accent-gold)"
        />
        <circle cx="174" cy="70" r="2" fill="var(--accent-gold)" />
        <circle cx="72" cy="172" r="1.8" fill="var(--accent-ruby)" />
      </motion.svg>
    </motion.div>
  );
}
