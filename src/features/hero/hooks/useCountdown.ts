"use client";

import { useEffect, useState } from "react";
import { calculateYaldaCountdown } from "../services/countdown.service";
import { CountdownTime } from "../types/hero.types";

export function useCountdown(): CountdownTime | null {
  const [timeLeft, setTimeLeft] = useState<CountdownTime | null>(null);

  useEffect(() => {
    const update = () => {
      setTimeLeft(calculateYaldaCountdown());
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return timeLeft;
}
