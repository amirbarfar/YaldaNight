"use client";

import { useState } from "react";
import { WINTER_MILESTONES } from "../services/timeline.service";

export function useWinterCycle() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const active = WINTER_MILESTONES[selectedIdx];

  return {
    milestones: WINTER_MILESTONES,
    selectedIdx,
    setSelectedIdx,
    active,
  };
}
