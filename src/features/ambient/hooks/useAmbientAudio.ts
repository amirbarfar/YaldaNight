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

    const unsubscribe = ambientAudioService.subscribe(sync);

    const handleFirstInteraction = () => {
      ambientAudioService.tryAutoStart();
      window.removeEventListener("pointerdown", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
    };

    window.addEventListener("pointerdown", handleFirstInteraction, {
      once: true,
    });
    window.addEventListener("keydown", handleFirstInteraction, { once: true });

    return () => {
      unsubscribe();
      window.removeEventListener("pointerdown", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
    };
  }, []);

  const toggle = () => {
    ambientAudioService.toggle();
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
