"use client";

import { useEffect, useState } from "react";
import type { Temporal as TemporalNamespace } from "temporal-polyfill";
import { WEDDING_CONFIG } from "@/config/wedding";

export interface CountdownParts {
  ready: boolean;
  isComplete: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const INITIAL_COUNTDOWN: CountdownParts = {
  ready: false,
  isComplete: false,
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
};

type TemporalGlobal = typeof globalThis & {
  Temporal?: typeof TemporalNamespace;
};

async function loadTemporal(): Promise<typeof TemporalNamespace> {
  const g = globalThis as TemporalGlobal;
  if (typeof g.Temporal !== "undefined") {
    return g.Temporal;
  }
  const polyfill = await import("temporal-polyfill");
  return polyfill.Temporal;
}

/**
 * Timezone-accurate countdown to 26 January 2027, 9:00 AM IST (Main Chakravarti Vivah & Pheras)
 * using the Temporal API with conditional temporal-polyfill fallback.
 */
export function useCountdown(
  targetIsoDate: string = WEDDING_CONFIG.dates.mainWedding.isoEndDate,
  timeZone: string = WEDDING_CONFIG.timezone
): CountdownParts {
  const [countdown, setCountdown] = useState<CountdownParts>(INITIAL_COUNTDOWN);

  useEffect(() => {
    let active = true;
    let intervalId: ReturnType<typeof setInterval> | null = null;

    async function startTimer() {
      const Temporal = await loadTemporal();
      if (!active) return;

      const target = Temporal.PlainDate.from(targetIsoDate).toZonedDateTime({
        timeZone,
        plainTime: "09:00:00",
      });

      const tick = () => {
        const now = Temporal.Now.zonedDateTimeISO(timeZone);
        const diff = now.until(target, {
          largestUnit: "day",
          smallestUnit: "second",
        });

        if (diff.sign <= 0) {
          setCountdown({
            ready: true,
            isComplete: true,
            days: 0,
            hours: 0,
            minutes: 0,
            seconds: 0,
          });
          return;
        }

        setCountdown({
          ready: true,
          isComplete: false,
          days: diff.days,
          hours: diff.hours,
          minutes: diff.minutes,
          seconds: diff.seconds,
        });
      };

      tick();
      intervalId = setInterval(tick, 1000);
    }

    void startTimer();

    return () => {
      active = false;
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [targetIsoDate, timeZone]);

  return countdown;
}
