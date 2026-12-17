import { CountdownTime } from "../types/hero.types";

export function calculateYaldaCountdown(): CountdownTime {
  const now = new Date();
  const currentYear = now.getFullYear();
  const target = new Date(`${currentYear}-12-21T18:00:00+03:30`);
  const diff = target.getTime() - now.getTime();

  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isYaldaPassed: true,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    isYaldaPassed: false,
  };
}
