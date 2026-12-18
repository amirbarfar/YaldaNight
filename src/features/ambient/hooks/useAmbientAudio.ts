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

    const events: (keyof WindowEventMap)[] = ["click", "touchend", "keydown"];

    const cleanupListeners = () => {
      events.forEach((eventName) => {
        window.removeEventListener(eventName, handleInteraction, true);
      });
    };

    const handleInteraction = (event: Event) => {
      if (ambientAudioService.isMutedByUser()) {
        cleanupListeners();
        return;
      }

      const target = event.target;
      if (target instanceof Element && target.closest("[data-ambient-toggle]")) {
        return;
      }

      void ambientAudioService.start(true).then((started) => {
        if (started || ambientAudioService.isMutedByUser()) {
          cleanupListeners();
        }
      });
    };

    void ambientAudioService.tryAutoStart().then((started) => {
      if (started || ambientAudioService.isMutedByUser()) return;
      events.forEach((eventName) => {
        window.addEventListener(eventName, handleInteraction, {
          capture: true,
          passive: true,
        });
      });
    });

    return () => {
      unsubscribe();
      cleanupListeners();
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
