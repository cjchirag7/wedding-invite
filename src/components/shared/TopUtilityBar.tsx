"use client";

import { BookOpen, Pause, Play, Users } from "lucide-react";
import { UI_COPY } from "@/config/translations";
import type { GuestSide, LanguageMode } from "@/types/wedding";

interface TopUtilityBarProps {
  language: LanguageMode;
  onLanguageChange: (mode: LanguageMode) => void;
  guestSide: GuestSide;
  hasChosenSide: boolean;
  hideSideSwitcher?: boolean;
  onOpenSideSelector: () => void;
  petalsPaused: boolean;
  onTogglePetals: () => void;
  isBookOpen: boolean;
  onCloseBook: () => void;
}

const MODES: LanguageMode[] = ["en", "hi"];

export function TopUtilityBar({
  language,
  onLanguageChange,
  guestSide,
  hasChosenSide,
  hideSideSwitcher = false,
  onOpenSideSelector,
  petalsPaused,
  onTogglePetals,
  isBookOpen,
  onCloseBook,
}: TopUtilityBarProps) {
  const sideMeta = UI_COPY.guestSelection.sides[guestSide].short;

  return (
    <header className="sticky top-0 z-40 w-full px-3 pt-3 sm:px-6">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-2 rounded-full border border-gold/30 bg-ivory/90 px-3 py-1.5 shadow-[0_6px_24px_rgba(74,21,32,0.08)] backdrop-blur-md">
        {/* Language Switcher: Strictly English | हिंदी */}
        <div
          role="group"
          aria-label="Language selection"
          className="flex items-center gap-0.5 rounded-full bg-parchment/85 p-0.5"
        >
          {MODES.map((mode) => {
            const active = language === mode;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => onLanguageChange(mode)}
                aria-pressed={active}
                className={`min-h-8 rounded-full px-3 py-1 text-xs font-medium transition-colors sm:px-3.5 sm:text-[0.8125rem] ${
                  active
                    ? "bg-maroon text-ivory shadow-xs"
                    : "text-ink-muted hover:text-maroon"
                }`}
              >
                <span className={mode === "hi" ? "font-hi-ui" : "font-serif tracking-wide"}>
                  {UI_COPY.languageLabels[mode]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Controls: Family Side Switcher (hidden on direct tailored links) + Replay Book + Pause Petals */}
        <div className="flex flex-wrap items-center gap-1.5">
          {isBookOpen && !hideSideSwitcher && (
            <button
              type="button"
              onClick={onOpenSideSelector}
              className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-gold/45 bg-ivory px-3 py-1 text-xs font-medium text-burgundy transition-colors hover:border-maroon hover:text-maroon"
            >
              <Users className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
              <span className={language === "hi" ? "font-hi-ui" : "font-serif tracking-wide"}>
                {hasChosenSide
                  ? language === "hi"
                    ? sideMeta.hi
                    : sideMeta.en
                  : language === "hi"
                    ? UI_COPY.guestSelection.switchLabel.hi
                    : UI_COPY.guestSelection.switchLabel.en}
              </span>
            </button>
          )}

          {isBookOpen && (
            <button
              type="button"
              onClick={onCloseBook}
              className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-gold/40 bg-parchment/70 px-3 py-1 text-xs font-medium text-maroon transition-colors hover:border-gold hover:bg-parchment"
            >
              <BookOpen className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
              <span className={`hidden sm:inline ${language === "hi" ? "font-hi-ui" : "font-serif tracking-wide"}`}>
                {language === "hi" ? UI_COPY.book.replayBook.hi : UI_COPY.book.replayBook.en}
              </span>
            </button>
          )}

          {/* WCAG 2.2.2 Pause/Resume control without conflicting aria-pressed */}
          <button
            type="button"
            onClick={onTogglePetals}
            aria-label={
              petalsPaused
                ? UI_COPY.sanctum.motionControl.resume.en
                : UI_COPY.sanctum.motionControl.pause.en
            }
            className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-gold/35 bg-ivory px-2.5 py-1 text-xs font-medium text-ink-muted transition-colors hover:border-gold hover:text-maroon"
          >
            {petalsPaused ? (
              <Play className="h-3 w-3 shrink-0 text-gold" aria-hidden="true" />
            ) : (
              <Pause className="h-3 w-3 shrink-0 text-gold" aria-hidden="true" />
            )}
            <span className="hidden md:inline font-serif tracking-wide">
              {petalsPaused
                ? language === "hi"
                  ? UI_COPY.sanctum.motionControl.resume.hi
                  : UI_COPY.sanctum.motionControl.resume.en
                : language === "hi"
                  ? UI_COPY.sanctum.motionControl.pause.hi
                  : UI_COPY.sanctum.motionControl.pause.en}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
