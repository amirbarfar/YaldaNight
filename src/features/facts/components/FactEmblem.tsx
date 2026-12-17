import { FactEmblemKey } from "../types/facts.types";

interface FactEmblemProps {
  emblemKey: FactEmblemKey;
  className?: string;
}

export function FactEmblem({
  emblemKey,
  className = "w-8 h-8",
}: FactEmblemProps) {
  switch (emblemKey) {
    case "sun":
      return (
        <svg
          viewBox="0 0 40 40"
          className={`${className} text-gold`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="20" cy="20" r="7" />
          <path d="M20 4v4M20 32v4M4 20h4M32 20h4M8.7 8.7l2.8 2.8M28.5 28.5l2.8 2.8M31.3 8.7l-2.8 2.8M11.5 28.5l-2.8 2.8" />
        </svg>
      );
    case "star":
      return (
        <svg
          viewBox="0 0 40 40"
          className={`${className} text-gold`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M20 4l3.5 12.5L36 20l-12.5 3.5L20 36l-3.5-12.5L4 20l12.5-3.5Z" />
        </svg>
      );
    case "pomegranate":
      return (
        <svg
          viewBox="0 0 40 40"
          className={`${className} text-ruby`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M16 10l2-3 2 1.5L22 7l2 3" />
          <circle cx="20" cy="22" r="11" />
          <circle cx="17" cy="21" r="1.1" fill="currentColor" />
          <circle cx="22" cy="19" r="1.1" fill="currentColor" />
          <circle cx="21" cy="25" r="1.1" fill="currentColor" />
        </svg>
      );
    case "candle":
      return (
        <svg
          viewBox="0 0 40 40"
          className={`${className} text-ruby`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M20 6c2.5 3.5 4 6 4 8.5a4 4 0 0 1-8 0c0-2.5 1.5-5 4-8.5Z" />
          <rect x="15" y="21" width="10" height="13" rx="1.5" />
        </svg>
      );
  }
}
