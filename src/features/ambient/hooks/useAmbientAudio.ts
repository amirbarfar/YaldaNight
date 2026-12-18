"use client";

import { useEffect, useState } from "react";
import { ambientAudioService } from "../services/ambientAudio.service";

export function useAmbientAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [trackName, setTrackName] = useState(
    ambientAudioService.getCurrentTrack().name
  );

  useEffect(() => {
    const sync = () => {
      setIsPlaying(ambientAudioService.getIsPlaying());
      setTrackName(ambientAudioService.getCurrentTrack().name);
    };

    sync();
    const unsubscribe = ambientAudioService.subscribe(sync);
    ambientAudioService.preload();

    return () => {
      unsubscribe();
    };
  }, []);

  const toggle = () => {
    void ambientAudioService.toggle();
  };

  const nextTrack = () => {
    ambientAudioService.nextTrack();
  };

  return {
    isPlaying,
    trackName,
    toggle,
    nextTrack,
  };
}
