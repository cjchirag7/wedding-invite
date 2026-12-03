"use client";

import { UI_COPY } from "@/config/translations";
import type { LanguageMode } from "@/types/wedding";
import { useCountdown } from "@/hooks/useCountdown";

interface WeddingCountdownProps {
  language: LanguageMode;
  compact?: boolean;
  showDateNote?: boolean;
}

export function WeddingCountdown({
  language,
  compact = false,
  showDateNote = true,
}: WeddingCountdownProps) {
  const { ready, isComplete, days, hours, minutes, seconds } = useCountdown();

  if (isComplete) {
    return (
      <div className="rounded-2xl border border-gold/45 bg-ivory/85 px-5 py-4 text-center">
        <p className={language === "hi" ? "font-hi text-base font-semibold text-burgundy" : "font-editorial text-lg font-semibold text-burgundy"}>
          {language === "hi"
            ? UI_COPY.countdown.celebrating.hi
            : UI_COPY.countdown.celebrating.en}
        </p>
      </div>
    );
  }

  const tiles = [
    {
      key: "days",
      value: ready ? String(days).padStart(2, "0") : "--",
      label: UI_COPY.countdown.units.days,
    },
    {
      key: "hours",
      value: ready ? String(hours).padStart(2, "0") : "--",
      label: UI_COPY.countdown.units.hours,
    },
    {
      key: "minutes",
      value: ready ? String(minutes).padStart(2, "0") : "--",
      label: UI_COPY.countdown.units.minutes,
    },
    {
      key: "seconds",
      value: ready ? String(seconds).padStart(2, "0") : "--",
      label: UI_COPY.countdown.units.seconds,
    },
  ];

  return (
    <div
      aria-label="Countdown to 26 January 2027"
      className={`w-full text-center ${compact ? "max-w-lg" : "max-w-xl"}`}
    >
      {!compact && (
        <div className="mb-3.5">
          <p className={language === "hi" ? "font-hi text-sm font-semibold text-maroon" : "font-display text-xs font-semibold tracking-[0.2em] uppercase text-gold"}>
            {language === "hi"
              ? UI_COPY.countdown.heading.hi
              : UI_COPY.countdown.heading.en}
          </p>
        </div>
      )}

      <div className="grid grid-cols-4 gap-2 sm:gap-3.5">
        {tiles.map((tile) => (
          <div
            key={tile.key}
            className={`relative overflow-hidden rounded-2xl border border-gold/45 bg-ivory/92 shadow-[0_6px_20px_rgba(74,21,32,0.06)] ${
              compact ? "px-2 py-2.5 sm:px-3 sm:py-3" : "px-2.5 py-3.5 sm:px-4 sm:py-4"
            }`}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-3 top-0 h-0.5 bg-gradient-to-r from-transparent via-gold/65 to-transparent"
            />
            <span
              className={`block font-display font-semibold tabular-nums text-burgundy ${
                compact
                  ? "text-xl sm:text-2xl"
                  : "text-[clamp(1.35rem,1rem+1.8vw,2.15rem)]"
              }`}
            >
              {tile.value}
            </span>
            <span className="mt-1 block font-serif text-[0.7rem] tracking-[0.12em] uppercase text-gold sm:text-xs">
              {language === "hi" ? (
                <span lang="hi" className="font-hi-ui tracking-normal normal-case">
                  {tile.label.hi}
                </span>
              ) : (
                tile.label.en
              )}
            </span>
          </div>
        ))}
      </div>

      {showDateNote && (
        <p className={`mt-2.5 text-xs text-ink-muted sm:text-sm ${language === "hi" ? "font-hi" : "font-serif tracking-wide"}`}>
          {language === "hi" ? UI_COPY.countdown.note.hi : UI_COPY.countdown.note.en}
        </p>
      )}
    </div>
  );
}
