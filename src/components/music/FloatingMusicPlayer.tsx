"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Pause, Play, Volume2, VolumeX, X } from "lucide-react";
import { MUSIC_CONFIG } from "@/config/music";
import type { UseMusicResult } from "@/hooks/useMusic";
import type { LanguageMode } from "@/types/wedding";

interface FloatingMusicPlayerProps {
  language: LanguageMode;
  music: UseMusicResult;
  showDisablePopup: boolean;
}

const POPUP_AUTO_DISMISS_MS = 5500;

/**
 * Minimal floating Indian wedding flute & sitar music player:
 * - Audio starts automatically when the user taps the invitation book
 * - Shows an unobtrusive popup offering to disable audio once opened,
 *   then auto-dismisses after ~5.5s so mobile screens stay clear
 * - Play/pause and mute/unmute always accessible in the floating pill
 */
export function FloatingMusicPlayer({
  language,
  music,
  showDisablePopup,
}: FloatingMusicPlayerProps) {
  const prefersReducedMotion = useReducedMotion();
  const { isPlaying, isMuted, hasError, togglePlay, disableMusic, toggleMute } =
    music;
  const [popupDismissed, setPopupDismissed] = useState(false);

  const shouldShowPopup =
    !hasError && showDisablePopup && !popupDismissed && isPlaying;

  useEffect(() => {
    if (!shouldShowPopup) return;
    const timer = setTimeout(() => {
      setPopupDismissed(true);
    }, POPUP_AUTO_DISMISS_MS);
    return () => clearTimeout(timer);
  }, [shouldShowPopup]);

  if (hasError) {
    return null;
  }

  return (
    <div
      className="fixed right-3 bottom-[4.75rem] z-40 flex flex-col items-end gap-2 sm:right-5 sm:bottom-20"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      {/* Unobtrusive Auto-Dismissing Popup Offering to Disable Audio */}
      <AnimatePresence>
        {shouldShowPopup && (
          <motion.div
            role="region"
            aria-label="Wedding music status and disable option"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: prefersReducedMotion ? 0.15 : 0.3 }}
            className="surface-parchment max-w-[276px] rounded-2xl border border-gold/55 p-3.5 shadow-[0_14px_34px_rgba(74,21,32,0.2)]"
          >
            <div className="flex items-start justify-between gap-2">
              <p className={language === "hi" ? "font-hi text-xs leading-snug text-burgundy" : "font-serif text-xs leading-snug text-burgundy"}>
                {language === "hi"
                  ? MUSIC_CONFIG.playingBanner.hi
                  : MUSIC_CONFIG.playingBanner.en}
              </p>
              <button
                type="button"
                onClick={() => setPopupDismissed(true)}
                aria-label="Dismiss music notice"
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-ink-muted hover:text-maroon"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-2.5 flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setPopupDismissed(true);
                  disableMusic();
                }}
                className="inline-flex min-h-8 flex-1 items-center justify-center gap-1.5 rounded-full bg-maroon px-3 py-1 text-xs font-medium text-ivory transition-colors hover:bg-burgundy"
              >
                <VolumeX className="h-3.5 w-3.5 text-[#F1D79B]" aria-hidden="true" />
                <span>
                  {language === "hi"
                    ? MUSIC_CONFIG.disableLabel.hi
                    : MUSIC_CONFIG.disableLabel.en}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setPopupDismissed(true)}
                className="inline-flex min-h-8 items-center justify-center rounded-full border border-gold/45 bg-ivory px-3 py-1 text-xs font-medium text-ink-muted hover:text-burgundy"
              >
                {language === "hi"
                  ? MUSIC_CONFIG.keepPlayingLabel.hi
                  : MUSIC_CONFIG.keepPlayingLabel.en}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Minimal Floating Control Pill */}
      <div className="flex items-center gap-1 rounded-full border border-gold/60 bg-ivory/94 p-1 shadow-[0_10px_28px_rgba(74,21,32,0.18)] backdrop-blur-md">
        <button
          type="button"
          onClick={() => {
            setPopupDismissed(true);
            void togglePlay();
          }}
          aria-label={
            isPlaying
              ? "Pause wedding flute and sitar music"
              : "Play wedding flute and sitar music"
          }
          className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
            isPlaying
              ? "bg-maroon text-[#F7DFAA]"
              : "bg-parchment text-burgundy hover:bg-maroon hover:text-[#F7DFAA]"
          }`}
        >
          {isPlaying ? (
            <Pause className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Play className="h-4 w-4 translate-x-0.5" aria-hidden="true" />
          )}
        </button>

        {isPlaying && (
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute music" : "Mute music"}
            className="flex h-9 w-9 items-center justify-center rounded-full text-burgundy transition-colors hover:bg-parchment"
          >
            {isMuted ? (
              <VolumeX className="h-4 w-4 text-ink-muted" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4 text-gold" aria-hidden="true" />
            )}
          </button>
        )}
      </div>
    </div>
  );
}
