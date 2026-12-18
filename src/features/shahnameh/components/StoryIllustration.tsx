"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import type { StoryArtKey } from "../types/shahnameh.types";

function SceneSvg({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 220 220"
      className="w-40 h-40 sm:w-48 sm:h-48 mx-auto overflow-visible"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="110"
        cy="110"
        r="92"
        stroke="var(--accent-gold)"
        strokeWidth="0.9"
        strokeOpacity="0.22"
        strokeDasharray="3 5"
      />
      {children}
    </svg>
  );
}

const SCENE_ILLUSTRATIONS: Record<StoryArtKey, () => ReactNode> = {
  // 1. کاوه آهنگر
  "kaveh-1": () => (
    <SceneSvg>
      <path
        d="M72 132 H148 L156 102 L130 116 L110 92 L90 116 L64 102 Z"
        fill="var(--accent-ruby)"
        fillOpacity="0.14"
        stroke="var(--accent-gold)"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <motion.path
        d="M74 146 C54 128, 56 84, 82 64 C94 55, 86 42, 74 46"
        stroke="var(--accent-ruby)"
        strokeWidth="2.2"
        strokeLinecap="round"
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.path
        d="M146 146 C166 128, 164 84, 138 64 C126 55, 134 42, 146 46"
        stroke="var(--accent-ruby)"
        strokeWidth="2.2"
        strokeLinecap="round"
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      />
      <circle cx="74" cy="46" r="3" fill="var(--accent-ruby)" />
      <circle cx="146" cy="46" r="3" fill="var(--accent-ruby)" />
      <path d="M62 164 H158" stroke="var(--accent-gold)" strokeWidth="1.3" strokeOpacity="0.5" />
    </SceneSvg>
  ),
  "kaveh-2": () => (
    <SceneSvg>
      <path
        d="M36 168 L84 108 L112 134 L146 74 L186 168 Z"
        fill="var(--accent-gold)"
        fillOpacity="0.08"
        stroke="var(--accent-gold)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M144 44 A22 22 0 1 0 168 74 A17 17 0 1 1 144 44 Z"
        fill="var(--accent-gold)"
        fillOpacity="0.2"
        stroke="var(--accent-gold)"
        strokeWidth="1.5"
      />
      <motion.g
        animate={{ opacity: [0.55, 1, 0.55] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <line x1="88" y1="62" x2="88" y2="96" stroke="var(--accent-ruby)" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="110" y1="50" x2="110" y2="96" stroke="var(--accent-ruby)" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="132" y1="62" x2="132" y2="96" stroke="var(--accent-ruby)" strokeWidth="1.8" strokeLinecap="round" />
      </motion.g>
    </SceneSvg>
  ),
  "kaveh-3": () => (
    <SceneSvg>
      <path
        d="M58 134 H162 L148 156 H72 Z"
        fill="var(--accent-gold)"
        fillOpacity="0.16"
        stroke="var(--accent-gold)"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M84 156 L78 178 H142 L136 156" stroke="var(--accent-gold)" strokeWidth="1.6" />
      <motion.g
        animate={{ rotate: [0, -14, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "148px 104px" }}
      >
        <line x1="148" y1="104" x2="96" y2="76" stroke="var(--accent-ruby)" strokeWidth="2.4" strokeLinecap="round" />
        <rect x="78" y="64" width="26" height="16" rx="3" transform="rotate(-24 91 72)" fill="var(--accent-ruby)" fillOpacity="0.24" stroke="var(--accent-ruby)" strokeWidth="1.8" />
      </motion.g>
      <motion.path
        d="M110 124 C118 112, 122 100, 110 88 C98 100, 102 112, 110 124 Z"
        fill="var(--accent-ruby)"
        fillOpacity="0.26"
        stroke="var(--accent-ruby)"
        strokeWidth="1.5"
        animate={{ scale: [0.94, 1.08, 0.94] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "110px 110px" }}
      />
    </SceneSvg>
  ),
  "kaveh-4": () => (
    <SceneSvg>
      <motion.g
        animate={{ x: [-2, -5, -2], rotate: [-2, -4, -2] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "82px 110px" }}
      >
        <path
          d="M54 56 H102 L94 92 L104 124 L94 162 H54 Z"
          fill="var(--accent-gold)"
          fillOpacity="0.12"
          stroke="var(--accent-gold)"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M66 78 H88 M66 98 H84 M66 118 H88" stroke="var(--accent-gold)" strokeWidth="1.3" strokeOpacity="0.65" />
      </motion.g>
      <motion.g
        animate={{ x: [2, 5, 2], rotate: [2, 4, 2] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "138px 110px" }}
      >
        <path
          d="M118 56 H166 V162 H118 L128 124 L118 92 Z"
          fill="var(--accent-gold)"
          fillOpacity="0.12"
          stroke="var(--accent-gold)"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M134 78 H154 M136 98 H154 M134 118 H154" stroke="var(--accent-gold)" strokeWidth="1.3" strokeOpacity="0.65" />
      </motion.g>
      <path d="M98 44 L122 174" stroke="var(--accent-ruby)" strokeWidth="1.6" strokeDasharray="4 4" />
    </SceneSvg>
  ),
  "kaveh-5": () => (
    <SceneSvg>
      <line x1="110" y1="26" x2="110" y2="192" stroke="var(--accent-gold)" strokeWidth="2.4" strokeLinecap="round" />
      <motion.path
        d="M110 38 L178 56 L162 104 L110 118 Z"
        fill="var(--accent-ruby)"
        fillOpacity="0.18"
        stroke="var(--accent-ruby)"
        strokeWidth="1.9"
        animate={{ skewY: [0, 2.5, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      />
      <path d="M128 62 L152 70 L144 92 L126 88 Z" stroke="var(--accent-gold)" strokeWidth="1.4" />
      <path d="M122 114 L122 142 M138 110 L138 148 M154 106 L154 138" stroke="var(--accent-gold)" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="110" cy="26" r="5" fill="var(--accent-gold)" />
    </SceneSvg>
  ),
  "kaveh-6": () => (
    <SceneSvg>
      <path
        d="M34 172 L86 78 L110 106 L138 66 L188 172 Z"
        fill="var(--accent-gold)"
        fillOpacity="0.09"
        stroke="var(--accent-gold)"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M90 172 C90 142, 130 142, 130 172" fill="var(--accent-ruby)" fillOpacity="0.2" stroke="var(--accent-ruby)" strokeWidth="1.7" />
      <motion.g
        animate={{ rotate: [-3, 3, -3] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "110px 62px" }}
      >
        <line x1="110" y1="62" x2="110" y2="122" stroke="var(--accent-gold)" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="110" cy="54" r="14" fill="var(--accent-ruby)" fillOpacity="0.2" stroke="var(--accent-ruby)" strokeWidth="1.8" />
        <path d="M98 44 Q90 32 98 28 M122 44 Q130 32 122 28" stroke="var(--accent-gold)" strokeWidth="1.8" strokeLinecap="round" />
      </motion.g>
    </SceneSvg>
  ),

  // 2. زال و سیمرغ
  "zal-1": () => (
    <SceneSvg>
      <motion.circle
        cx="110"
        cy="96"
        r="34"
        fill="var(--accent-gold)"
        fillOpacity="0.16"
        stroke="var(--accent-gold)"
        strokeWidth="1.8"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "110px 96px" }}
      />
      <path d="M84 82 C96 66, 124 66, 136 82" stroke="var(--bg-main)" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M62 150 Q110 182 158 150" stroke="var(--accent-ruby)" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M74 142 H146" stroke="var(--accent-gold)" strokeWidth="1.6" strokeLinecap="round" />
    </SceneSvg>
  ),
  "zal-2": () => (
    <SceneSvg>
      <path
        d="M28 176 L76 112 L106 138 L142 84 L192 176 Z"
        fill="var(--accent-gold)"
        fillOpacity="0.08"
        stroke="var(--accent-gold)"
        strokeWidth="1.6"
      />
      <circle cx="152" cy="54" r="16" fill="var(--accent-ruby)" fillOpacity="0.16" stroke="var(--accent-ruby)" strokeWidth="1.6" />
      <motion.circle
        cx="142"
        cy="84"
        r="5"
        fill="var(--accent-ruby)"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2.5, repeat: Infinity }}
      />
    </SceneSvg>
  ),
  "zal-3": () => (
    <SceneSvg>
      <motion.g
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <path
          d="M44 102 C72 62, 110 64, 110 98 C110 64, 148 62, 176 102 C148 96, 128 108, 110 124 C92 108, 72 96, 44 102 Z"
          fill="var(--accent-ruby)"
          fillOpacity="0.16"
          stroke="var(--accent-ruby)"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <circle cx="110" cy="80" r="5" fill="var(--accent-gold)" />
      </motion.g>
      <path d="M68 154 C84 170, 136 170, 152 154" stroke="var(--accent-gold)" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M78 148 H142" stroke="var(--accent-gold)" strokeWidth="1.4" strokeDasharray="5 4" />
    </SceneSvg>
  ),
  "zal-4": () => (
    <SceneSvg>
      <path d="M36 168 L92 102 L124 134 L164 78 L190 168" stroke="var(--accent-gold)" strokeWidth="1.5" strokeOpacity="0.65" />
      <motion.path
        d="M84 44 L84 128 M84 48 L128 60 L118 84 L84 92"
        stroke="var(--accent-ruby)"
        strokeWidth="1.9"
        fill="var(--accent-ruby)"
        fillOpacity="0.14"
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
      <circle cx="152" cy="54" r="14" stroke="var(--accent-gold)" strokeWidth="1.4" strokeDasharray="3 4" />
    </SceneSvg>
  ),
  "zal-5": () => (
    <SceneSvg>
      <motion.g
        animate={{ y: [0, -4, 0], rotate: [-2, 2, -2] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "110px 84px" }}
      >
        <path
          d="M64 102 C86 64, 134 46, 170 40 C154 78, 122 108, 64 102 Z"
          fill="var(--accent-gold)"
          fillOpacity="0.18"
          stroke="var(--accent-gold)"
          strokeWidth="1.8"
        />
        <path d="M58 106 L162 44" stroke="var(--accent-gold)" strokeWidth="1.5" />
      </motion.g>
      <motion.path
        d="M110 120 C128 140, 136 156, 136 170 A26 26 0 0 1 84 170 C84 156, 92 140, 110 120 Z"
        fill="var(--accent-ruby)"
        fillOpacity="0.24"
        stroke="var(--accent-ruby)"
        strokeWidth="1.7"
        animate={{ scale: [1, 1.07, 1] }}
        transition={{ duration: 2.3, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "110px 168px" }}
      />
    </SceneSvg>
  ),
  "zal-6": () => (
    <SceneSvg>
      <motion.path
        d="M46 68 Q110 42 174 68"
        stroke="var(--accent-gold)"
        strokeWidth="1.8"
        strokeDasharray="5 5"
        animate={{ y: [0, 3, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
      <circle cx="94" cy="126" r="28" stroke="var(--accent-gold)" strokeWidth="2" fill="var(--accent-gold)" fillOpacity="0.1" />
      <circle cx="126" cy="126" r="28" stroke="var(--accent-ruby)" strokeWidth="2" fill="var(--accent-ruby)" fillOpacity="0.1" />
      <circle cx="110" cy="126" r="5" fill="var(--accent-ruby)" />
    </SceneSvg>
  ),

  // 3. هفت‌خوان رستم
  "rostam-1": () => (
    <SceneSvg>
      <rect x="64" y="48" width="92" height="58" rx="6" fill="var(--accent-gold)" fillOpacity="0.12" stroke="var(--accent-gold)" strokeWidth="1.7" />
      <path d="M80 68 H140 M80 84 H128" stroke="var(--accent-ruby)" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M110 116 V182" stroke="var(--accent-ruby)" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="110" cy="124" r="14" fill="var(--accent-ruby)" fillOpacity="0.2" stroke="var(--accent-ruby)" strokeWidth="1.8" />
    </SceneSvg>
  ),
  "rostam-2": () => (
    <SceneSvg>
      <path d="M54 176 L62 114 M74 176 L70 104 M148 176 L154 106 M166 176 L158 118" stroke="var(--accent-gold)" strokeWidth="1.8" strokeLinecap="round" />
      <motion.g
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 2.8, repeat: Infinity }}
        style={{ transformOrigin: "110px 104px" }}
      >
        <path d="M82 86 L96 132 M104 78 L110 134 M126 78 L120 134 M142 86 L128 132" stroke="var(--accent-ruby)" strokeWidth="2.6" strokeLinecap="round" />
      </motion.g>
    </SceneSvg>
  ),
  "rostam-3": () => (
    <SceneSvg>
      <motion.circle
        cx="110"
        cy="68"
        r="24"
        fill="var(--accent-gold)"
        fillOpacity="0.2"
        stroke="var(--accent-gold)"
        strokeWidth="1.8"
        animate={{ scale: [1, 1.07, 1] }}
        transition={{ duration: 3, repeat: Infinity }}
        style={{ transformOrigin: "110px 68px" }}
      />
      <path d="M52 126 Q82 112 110 126 T168 126" stroke="var(--accent-ruby)" strokeWidth="1.8" />
      <path d="M60 148 Q86 136 110 148 T160 148" stroke="var(--accent-ruby)" strokeWidth="1.8" strokeOpacity="0.7" />
      <path d="M72 168 Q92 158 110 168 T148 168" stroke="var(--accent-gold)" strokeWidth="1.6" />
    </SceneSvg>
  ),
  "rostam-4": () => (
    <SceneSvg>
      <motion.path
        d="M52 146 C66 98, 108 158, 128 104 C142 66, 168 68, 174 88"
        stroke="var(--accent-ruby)"
        strokeWidth="2.8"
        strokeLinecap="round"
        animate={{ pathLength: [0.9, 1, 0.9] }}
        transition={{ duration: 2.8, repeat: Infinity }}
      />
      <line x1="66" y1="166" x2="156" y2="54" stroke="var(--accent-gold)" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M90 122 L106 136" stroke="var(--accent-gold)" strokeWidth="2.2" strokeLinecap="round" />
    </SceneSvg>
  ),
  "rostam-5": () => (
    <SceneSvg>
      <path d="M78 76 H142 L130 108 H90 Z" fill="var(--accent-ruby)" fillOpacity="0.18" stroke="var(--accent-ruby)" strokeWidth="1.8" strokeLinejoin="round" />
      <line x1="110" y1="108" x2="110" y2="144" stroke="var(--accent-gold)" strokeWidth="2" />
      <path d="M88 144 H132" stroke="var(--accent-gold)" strokeWidth="2" strokeLinecap="round" />
      <motion.ellipse
        cx="110"
        cy="112"
        rx="58"
        ry="24"
        stroke="var(--accent-gold)"
        strokeWidth="1.7"
        strokeDasharray="6 4"
        animate={{ rotate: [0, 8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "110px 112px" }}
      />
    </SceneSvg>
  ),
  "rostam-6": () => (
    <SceneSvg>
      <circle cx="110" cy="110" r="64" fill="var(--text-primary)" fillOpacity="0.08" stroke="var(--accent-gold)" strokeWidth="1.4" />
      <motion.path
        d="M110 52 C148 52, 164 84, 150 116 C136 146, 90 156, 72 128 C58 106, 78 78, 108 82 C126 84, 134 104, 120 116"
        stroke="var(--accent-ruby)"
        strokeWidth="2.2"
        strokeLinecap="round"
        animate={{ rotate: 360 }}
        transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "110px 110px" }}
      />
      <circle cx="110" cy="110" r="8" fill="var(--accent-gold)" />
    </SceneSvg>
  ),
  "rostam-7": () => (
    <SceneSvg>
      <path d="M48 164 L110 52 L172 164 Z" fill="var(--accent-gold)" fillOpacity="0.1" stroke="var(--accent-gold)" strokeWidth="1.8" strokeLinejoin="round" />
      <line x1="110" y1="52" x2="110" y2="174" stroke="var(--accent-ruby)" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M90 144 H130" stroke="var(--accent-ruby)" strokeWidth="2.2" strokeLinecap="round" />
    </SceneSvg>
  ),
  "rostam-8": () => (
    <SceneSvg>
      <path d="M44 166 C44 82, 176 82, 176 166 Z" fill="var(--text-primary)" fillOpacity="0.09" stroke="var(--accent-gold)" strokeWidth="1.8" />
      <path d="M72 128 Q110 98 148 128 Q110 158 72 128 Z" stroke="var(--accent-gold)" strokeWidth="1.9" fill="var(--bg-main)" />
      <motion.circle
        cx="110"
        cy="128"
        r="11"
        fill="var(--accent-ruby)"
        fillOpacity="0.3"
        stroke="var(--accent-ruby)"
        strokeWidth="1.8"
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 2.5, repeat: Infinity }}
        style={{ transformOrigin: "110px 128px" }}
      />
      <circle cx="110" cy="70" r="4" fill="var(--accent-ruby)" />
      <circle cx="96" cy="84" r="3.5" fill="var(--accent-ruby)" />
      <circle cx="124" cy="84" r="3.5" fill="var(--accent-ruby)" />
    </SceneSvg>
  ),

  // 4. رستم و سهراب
  "sohrab-1": () => (
    <SceneSvg>
      <motion.circle
        cx="110"
        cy="104"
        r="34"
        stroke="var(--accent-gold)"
        strokeWidth="2.2"
        fill="var(--accent-ruby)"
        fillOpacity="0.14"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 3, repeat: Infinity }}
        style={{ transformOrigin: "110px 104px" }}
      />
      <circle cx="110" cy="104" r="14" fill="var(--accent-ruby)" fillOpacity="0.28" stroke="var(--accent-ruby)" strokeWidth="1.8" />
      <circle cx="110" cy="104" r="5" fill="var(--accent-gold)" />
      <path d="M110 152 V176 M102 152 H118" stroke="var(--accent-gold)" strokeWidth="1.8" strokeLinecap="round" />
    </SceneSvg>
  ),
  "sohrab-2": () => (
    <SceneSvg>
      <path d="M74 50 C118 78, 118 142, 74 170" stroke="var(--accent-gold)" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="74" y1="50" x2="74" y2="170" stroke="var(--accent-gold)" strokeWidth="1.2" strokeOpacity="0.7" />
      <motion.g animate={{ x: [0, 8, 0] }} transition={{ duration: 2.8, repeat: Infinity }}>
        <line x1="58" y1="110" x2="170" y2="110" stroke="var(--accent-ruby)" strokeWidth="2.2" />
        <path d="M158 102 L172 110 L158 118" stroke="var(--accent-ruby)" strokeWidth="2.2" strokeLinecap="round" />
      </motion.g>
    </SceneSvg>
  ),
  "sohrab-3": () => (
    <SceneSvg>
      <path d="M46 168 V92 H70 V110 H94 V92 H126 V110 H150 V92 H174 V168 Z" fill="var(--accent-gold)" fillOpacity="0.09" stroke="var(--accent-gold)" strokeWidth="1.6" />
      <path d="M84 72 C84 44, 136 44, 136 72 Z" fill="var(--accent-ruby)" fillOpacity="0.16" stroke="var(--accent-ruby)" strokeWidth="1.8" />
      <motion.path
        d="M92 74 C76 94, 82 118, 64 134 M128 74 C144 94, 138 118, 156 134"
        stroke="var(--accent-ruby)"
        strokeWidth="1.8"
        strokeLinecap="round"
        animate={{ y: [0, 3, 0] }}
        transition={{ duration: 3.2, repeat: Infinity }}
      />
    </SceneSvg>
  ),
  "sohrab-4": () => (
    <SceneSvg>
      <path d="M50 166 L110 64 L170 166 Z" fill="var(--accent-gold)" fillOpacity="0.12" stroke="var(--accent-gold)" strokeWidth="1.8" strokeLinejoin="round" />
      <line x1="110" y1="36" x2="110" y2="166" stroke="var(--accent-ruby)" strokeWidth="2" />
      <motion.path
        d="M110 38 L156 50 L144 74 L110 82 Z"
        fill="var(--accent-ruby)"
        fillOpacity="0.22"
        stroke="var(--accent-ruby)"
        strokeWidth="1.6"
        animate={{ skewY: [0, 3, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
    </SceneSvg>
  ),
  "sohrab-5": () => (
    <SceneSvg>
      <path d="M54 166 L166 54" stroke="var(--accent-gold)" strokeWidth="2.3" strokeLinecap="round" />
      <path d="M166 166 L54 54" stroke="var(--accent-ruby)" strokeWidth="2.3" strokeLinecap="round" />
      <circle cx="110" cy="110" r="24" fill="var(--bg-main)" stroke="var(--accent-gold)" strokeWidth="2" />
      <circle cx="110" cy="110" r="10" fill="var(--accent-ruby)" fillOpacity="0.3" stroke="var(--accent-ruby)" strokeWidth="1.6" />
    </SceneSvg>
  ),
  "sohrab-6": () => (
    <SceneSvg>
      <path d="M72 58 L148 58 L156 154 L110 172 L64 154 Z" fill="var(--accent-gold)" fillOpacity="0.1" stroke="var(--accent-gold)" strokeWidth="1.7" />
      <circle cx="110" cy="110" r="20" fill="var(--accent-ruby)" fillOpacity="0.2" stroke="var(--accent-ruby)" strokeWidth="1.9" />
      <path d="M98 98 L122 122" stroke="var(--accent-gold)" strokeWidth="2" strokeLinecap="round" />
      <motion.path
        d="M148 48 L114 82"
        stroke="var(--accent-ruby)"
        strokeWidth="2.6"
        strokeLinecap="round"
        animate={{ opacity: [0.65, 1, 0.65] }}
        transition={{ duration: 2.4, repeat: Infinity }}
      />
    </SceneSvg>
  ),
  "sohrab-7": () => (
    <SceneSvg>
      <motion.g
        animate={{ rotate: [-6, -10, -6] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "110px 128px" }}
      >
        <path d="M84 96 H136 L124 134 H96 Z" fill="var(--accent-gold)" fillOpacity="0.16" stroke="var(--accent-gold)" strokeWidth="1.8" />
        <line x1="110" y1="134" x2="110" y2="164" stroke="var(--accent-gold)" strokeWidth="2" />
        <path d="M92 164 H128" stroke="var(--accent-gold)" strokeWidth="2" strokeLinecap="round" />
      </motion.g>
      <circle cx="144" cy="156" r="4" fill="var(--accent-ruby)" />
      <circle cx="156" cy="166" r="3" fill="var(--accent-ruby)" />
    </SceneSvg>
  ),

  // 5. سیاوش
  "siavash-1": () => (
    <SceneSvg>
      <path d="M62 152 V64 H158 V152" stroke="var(--accent-gold)" strokeWidth="1.7" />
      <path d="M62 64 Q86 92 110 64 Q134 92 158 64" stroke="var(--accent-ruby)" strokeWidth="1.8" />
      <line x1="110" y1="74" x2="110" y2="166" stroke="var(--accent-ruby)" strokeWidth="1.6" strokeDasharray="4 4" />
      <circle cx="110" cy="116" r="14" stroke="var(--accent-gold)" strokeWidth="1.8" />
    </SceneSvg>
  ),
  "siavash-2": () => (
    <SceneSvg>
      <line x1="110" y1="48" x2="110" y2="168" stroke="var(--accent-gold)" strokeWidth="2" />
      <line x1="60" y1="74" x2="160" y2="74" stroke="var(--accent-gold)" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M60 74 L48 118 H72 Z M160 74 L148 118 H172 Z" stroke="var(--accent-ruby)" strokeWidth="1.5" fill="var(--accent-ruby)" fillOpacity="0.12" />
      <path d="M84 168 H136" stroke="var(--accent-gold)" strokeWidth="2" strokeLinecap="round" />
    </SceneSvg>
  ),
  "siavash-3": () => (
    <SceneSvg>
      <path d="M36 168 L74 86 L96 168 Z" fill="var(--accent-ruby)" fillOpacity="0.16" stroke="var(--accent-ruby)" strokeWidth="1.8" />
      <path d="M124 168 L146 86 L184 168 Z" fill="var(--accent-ruby)" fillOpacity="0.16" stroke="var(--accent-ruby)" strokeWidth="1.8" />
      <motion.path
        d="M110 166 V64"
        stroke="var(--accent-gold)"
        strokeWidth="2.2"
        strokeDasharray="5 5"
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 2.6, repeat: Infinity }}
      />
    </SceneSvg>
  ),
  "siavash-4": () => (
    <SceneSvg>
      <path d="M74 118 C74 70, 146 70, 146 118 Z" fill="var(--accent-gold)" fillOpacity="0.2" stroke="var(--accent-gold)" strokeWidth="2" />
      <line x1="110" y1="54" x2="110" y2="74" stroke="var(--accent-gold)" strokeWidth="2.2" />
      <path d="M62 126 Q110 144 158 126 L148 172 H72 Z" fill="var(--bg-main)" stroke="var(--accent-ruby)" strokeWidth="1.6" />
    </SceneSvg>
  ),
  "siavash-5": () => (
    <SceneSvg>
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
        d="M110 78 C128 102, 138 122, 138 140 A28 28 0 0 1 82 140 C82 122, 92 102, 110 78 Z"
        fill="var(--bg-main)"
        stroke="var(--accent-ruby)"
        strokeWidth="1.8"
      />
      <circle cx="110" cy="134" r="6" fill="var(--accent-ruby)" />
    </SceneSvg>
  ),

  // 6. جمشید
  "jamshid-1": () => (
    <SceneSvg>
      <path d="M74 96 H146 L154 66 L128 80 L110 54 L92 80 L66 66 Z" fill="var(--accent-gold)" fillOpacity="0.18" stroke="var(--accent-gold)" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M62 128 H158 M62 148 H158" stroke="var(--accent-ruby)" strokeWidth="1.5" strokeOpacity="0.7" />
      <path d="M84 114 V162 M110 114 V162 M136 114 V162" stroke="var(--accent-gold)" strokeWidth="1.5" />
    </SceneSvg>
  ),
  "jamshid-2": () => (
    <SceneSvg>
      <path d="M56 168 V104 C56 64, 164 64, 164 104 V168 Z" fill="var(--accent-gold)" fillOpacity="0.09" stroke="var(--accent-gold)" strokeWidth="1.8" />
      <path d="M80 168 V114 C80 90, 140 90, 140 114 V168" stroke="var(--accent-gold)" strokeWidth="1.5" />
      <polygon points="110,114 126,132 110,150 94,132" fill="var(--accent-ruby)" fillOpacity="0.22" stroke="var(--accent-ruby)" strokeWidth="1.8" />
    </SceneSvg>
  ),
  "jamshid-3": () => (
    <SceneSvg>
      <g transform="translate(110, 102)">
        <motion.circle
          cx="0"
          cy="0"
          r="58"
          stroke="var(--accent-gold)"
          strokeWidth="1.4"
          strokeDasharray="6 6"
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
        />
        <circle cx="0" cy="0" r="32" fill="var(--accent-gold)" fillOpacity="0.18" stroke="var(--accent-gold)" strokeWidth="1.8" />
        <path d="M-28 42 H28 L36 22 L16 28 L0 12 L-16 28 L-36 22 Z" fill="var(--accent-ruby)" fillOpacity="0.22" stroke="var(--accent-ruby)" strokeWidth="1.7" strokeLinejoin="round" />
      </g>
    </SceneSvg>
  ),
  "jamshid-4": () => (
    <SceneSvg>
      <circle cx="110" cy="108" r="46" stroke="var(--accent-gold)" strokeWidth="1.7" strokeDasharray="14 8" />
      <path d="M72 146 L148 70" stroke="var(--accent-ruby)" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="110" cy="108" r="22" fill="var(--text-primary)" fillOpacity="0.08" stroke="var(--accent-ruby)" strokeWidth="1.5" />
    </SceneSvg>
  ),
  "jamshid-5": () => (
    <SceneSvg>
      <path d="M40 132 Q75 114 110 132 T180 132" stroke="var(--accent-gold)" strokeWidth="1.9" />
      <path d="M48 152 Q80 136 110 152 T172 152" stroke="var(--accent-gold)" strokeWidth="1.6" strokeOpacity="0.7" />
      <motion.path
        d="M84 96 H136 L142 74 L120 84 L110 66 L100 84 L78 74 Z"
        stroke="var(--accent-ruby)"
        strokeWidth="1.8"
        fill="var(--accent-ruby)"
        fillOpacity="0.15"
        animate={{ rotate: [12, 18, 12], y: [0, 4, 0] }}
        transition={{ duration: 3.4, repeat: Infinity }}
        style={{ transformOrigin: "110px 84px" }}
      />
    </SceneSvg>
  ),

  // 7. برگزیدن رخش
  "rakhsh-1": () => (
    <SceneSvg>
      <circle cx="84" cy="112" r="28" stroke="var(--accent-gold)" strokeWidth="1.7" strokeDasharray="5 4" />
      <circle cx="136" cy="112" r="28" stroke="var(--accent-gold)" strokeWidth="1.7" strokeDasharray="5 4" />
      <path d="M64 158 Q110 140 156 158" stroke="var(--accent-ruby)" strokeWidth="1.8" strokeLinecap="round" />
    </SceneSvg>
  ),
  "rakhsh-2": () => (
    <SceneSvg>
      <path d="M122 46 A58 58 0 1 0 166 144 A44 44 0 1 1 122 46 Z" fill="var(--accent-gold)" fillOpacity="0.16" stroke="var(--accent-gold)" strokeWidth="1.8" />
      <circle cx="138" cy="84" r="5" fill="var(--accent-ruby)" />
      <circle cx="96" cy="114" r="7" fill="var(--accent-ruby)" fillOpacity="0.28" stroke="var(--accent-ruby)" strokeWidth="1.5" />
      <circle cx="118" cy="138" r="5" fill="var(--accent-ruby)" fillOpacity="0.28" stroke="var(--accent-ruby)" strokeWidth="1.5" />
    </SceneSvg>
  ),
  "rakhsh-3": () => (
    <SceneSvg>
      <path d="M76 154 C76 92, 144 92, 144 154" stroke="var(--accent-gold)" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M90 154 C90 112, 130 112, 130 154" stroke="var(--accent-ruby)" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="110" cy="70" r="14" stroke="var(--accent-gold)" strokeWidth="1.6" />
    </SceneSvg>
  ),
  "rakhsh-4": () => (
    <SceneSvg>
      <motion.ellipse
        cx="110"
        cy="96"
        rx="54"
        ry="24"
        stroke="var(--accent-gold)"
        strokeWidth="2.1"
        animate={{ scale: [1, 0.94, 1] }}
        transition={{ duration: 2.8, repeat: Infinity }}
        style={{ transformOrigin: "110px 96px" }}
      />
      <path d="M110 120 V174" stroke="var(--accent-gold)" strokeWidth="2" strokeLinecap="round" />
      <path d="M84 148 Q110 132 136 148" stroke="var(--accent-ruby)" strokeWidth="2.2" strokeLinecap="round" />
    </SceneSvg>
  ),
  "rakhsh-5": () => (
    <SceneSvg>
      <circle cx="110" cy="108" r="46" fill="var(--accent-gold)" fillOpacity="0.12" stroke="var(--accent-gold)" strokeWidth="1.8" />
      <path d="M72 132 Q110 92 148 132" fill="var(--accent-ruby)" fillOpacity="0.2" stroke="var(--accent-ruby)" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="110" cy="78" r="7" fill="var(--accent-gold)" />
    </SceneSvg>
  ),

  // 8. آرش کمانگیر
  "arash-1": () => (
    <SceneSvg>
      <path d="M78 52 C122 80, 122 140, 78 168" stroke="var(--accent-gold)" strokeWidth="2.3" strokeLinecap="round" />
      <line x1="78" y1="52" x2="78" y2="168" stroke="var(--accent-gold)" strokeWidth="1.3" strokeOpacity="0.7" />
      <path d="M118 96 H156 L162 76 L144 86 L137 70 L130 86 L112 76 Z" fill="var(--accent-ruby)" fillOpacity="0.18" stroke="var(--accent-ruby)" strokeWidth="1.6" strokeLinejoin="round" />
    </SceneSvg>
  ),
  "arash-2": () => (
    <SceneSvg>
      <path d="M38 168 L90 96 L116 124 L148 80 L184 168 Z" fill="var(--accent-gold)" fillOpacity="0.08" stroke="var(--accent-gold)" strokeWidth="1.6" />
      <line x1="60" y1="86" x2="174" y2="54" stroke="var(--accent-ruby)" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M162 49 L176 53 L166 64" stroke="var(--accent-ruby)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </SceneSvg>
  ),
  "arash-3": () => (
    <SceneSvg>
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
    </SceneSvg>
  ),
};

export function StoryIllustration({ artKey }: { artKey: StoryArtKey }) {
  const renderScene = SCENE_ILLUSTRATIONS[artKey];
  return <>{renderScene()}</>;
}
