"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MUSIC_CONFIG } from "@/config/music";

export interface UseMusicResult {
  isPlaying: boolean;
  isMuted: boolean;
  hasError: boolean;
  togglePlay: () => Promise<void>;
  enableMusic: () => Promise<void>;
  disableMusic: () => void;
  toggleMute: () => void;
}

/**
 * Non-blocking local wedding instrumental audio hook:
 * - Starts smoothly on the user's explicit book-open tap/click gesture
 * - Gentle volume fade-in & continuous loop playback
 * - Graceful failure if audio is unavailable or blocked
 */
export function useMusic(): UseMusicResult {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRafRef = useRef<number | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasError, setHasError] = useState(false);

  const cancelFade = useCallback(() => {
    if (fadeRafRef.current !== null) {
      cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
  }, []);

  const ensureAudio = useCallback(() => {
    if (audioRef.current) return audioRef.current;
    const audio = new Audio(MUSIC_CONFIG.src);
    audio.loop = true;
    audio.preload = "none";
    audio.volume = 0;
    audio.addEventListener("error", () => {
      setHasError(true);
      setIsPlaying(false);
    });
    audio.addEventListener("pause", () => {
      setIsPlaying(false);
    });
    audio.addEventListener("play", () => {
      setIsPlaying(true);
    });
    audioRef.current = audio;
    return audio;
  }, []);

  const fadeInVolume = useCallback(
    (audio: HTMLAudioElement) => {
      cancelFade();
      const target = MUSIC_CONFIG.targetVolume;
      const duration = MUSIC_CONFIG.fadeInDurationMs;
      const startTime = performance.now();

      const step = (now: number) => {
        const progress = Math.min(1, (now - startTime) / duration);
        audio.volume = Number((target * progress).toFixed(3));
        if (progress < 1 && !audio.paused) {
          fadeRafRef.current = requestAnimationFrame(step);
        } else {
          fadeRafRef.current = null;
        }
      };

      fadeRafRef.current = requestAnimationFrame(step);
    },
    [cancelFade]
  );

  const enableMusic = useCallback(async () => {
    try {
      const audio = ensureAudio();
      audio.muted = false;
      setIsMuted(false);
      if (!audio.paused) return;
      audio.volume = 0;
      await audio.play();
      setHasError(false);
      setIsPlaying(true);
      fadeInVolume(audio);
    } catch {
      setIsPlaying(false);
    }
  }, [ensureAudio, fadeInVolume]);

  const disableMusic = useCallback(() => {
    cancelFade();
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setIsPlaying(false);
  }, [cancelFade]);

  const togglePlay = useCallback(async () => {
    const audio = ensureAudio();
    if (audio.paused) {
      await enableMusic();
    } else {
      disableMusic();
    }
  }, [disableMusic, enableMusic, ensureAudio]);

  const toggleMute = useCallback(() => {
    const audio = ensureAudio();
    const nextMuted = !audio.muted;
    audio.muted = nextMuted;
    setIsMuted(nextMuted);
  }, [ensureAudio]);

  useEffect(() => {
    return () => {
      cancelFade();
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
        audioRef.current = null;
      }
    };
  }, [cancelFade]);

  return {
    isPlaying,
    isMuted,
    hasError,
    togglePlay,
    enableMusic,
    disableMusic,
    toggleMute,
  };
}
