"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  formatPersianDuration,
  useSingleEpisodePlayer,
} from "../hooks/useSingleEpisodePlayer";
import { AudioShowcaseItem } from "../types/timeline.types";

type PodcastItem = Extract<AudioShowcaseItem, { kind: "audio" }>;

interface PodcastEpisodePlayerProps {
  item: PodcastItem;
  onPlayingChange?: (playing: boolean) => void;
}

export function PodcastEpisodePlayer({
  item,
  onPlayingChange,
}: PodcastEpisodePlayerProps) {
  const {
    audioRef,
    isPlaying,
    currentTime,
    duration,
    progressPct,
    togglePlay,
    seek,
  } = useSingleEpisodePlayer(item.audioUrl, onPlayingChange);

  return (
    <div
      dir="rtl"
      className="h-[185px] w-full bg-main p-4 sm:p-5 flex items-center gap-4 sm:gap-5 select-none"
    >
      <audio ref={audioRef} src={item.audioUrl} preload="metadata" />

      <div className="relative w-24 h-24 sm:w-32 sm:h-32 shrink-0 rounded-xl overflow-hidden border border-gold/35 shadow-sm">
        <Image
          src={item.coverImage}
          alt={item.episodeTitle}
          fill
          sizes="128px"
          className="object-cover"
        />
      </div>

      <div className="min-w-0 flex-1 flex flex-col justify-between h-full py-1">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 text-right">
            <span className="block text-[11px] font-medium text-gold truncate">
              {item.channelName}
            </span>
            <h4 className="font-display text-lg sm:text-2xl text-primary truncate mt-0.5">
              {item.episodeTitle}
            </h4>
          </div>

          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "توقف پادکست" : "پخش پادکست"}
            className="shrink-0 w-11 h-11 rounded-full bg-ruby text-main flex items-center justify-center shadow-[0_6px_18px_rgba(155,27,48,0.28)] hover:bg-primary transition-colors cursor-pointer"
          >
            {isPlaying ? (
              <svg viewBox="0 0 16 16" className="w-4 h-4" fill="currentColor" aria-hidden="true">
                <rect x="3.5" y="3" width="3" height="10" rx="0.8" />
                <rect x="9.5" y="3" width="3" height="10" rx="0.8" />
              </svg>
            ) : (
              <svg viewBox="0 0 16 16" className="w-4 h-4 -mr-0.5" fill="currentColor" aria-hidden="true">
                <path d="M4.5 3.1c0-.5.55-.8.98-.54l7.6 4.9a.64.64 0 0 1 0 1.08l-7.6 4.9a.64.64 0 0 1-.98-.54V3.1Z" />
              </svg>
            )}
          </button>
        </div>

        <div className="space-y-2">
          <div className="relative flex items-center">
            <div className="w-full h-1.5 rounded-full bg-surface overflow-hidden border border-gold/20">
              <motion.div
                style={{ width: `${progressPct}%` }}
                className="h-full bg-gradient-to-l from-ruby to-gold"
              />
            </div>
            <input
              type="range"
              min={0}
              max={duration || 100}
              value={currentTime}
              onChange={(e) => seek(Number(e.target.value))}
              aria-label="موقعیت پخش پادکست"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between text-[11px] text-secondary tabular-nums">
            <div className="flex items-center gap-1.5">
              <span>{formatPersianDuration(currentTime)}</span>
              <span>/</span>
              <span>{duration > 0 ? formatPersianDuration(duration) : "۰۰:۰۰"}</span>
            </div>

            <a
              href={item.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ruby hover:text-gold transition-colors"
            >
              {item.externalLabel}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
