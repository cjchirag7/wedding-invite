"use client";

import { useEffect, useState, type CSSProperties } from "react";

interface FloatingPetalsProps {
  paused?: boolean;
  burst?: boolean;
}

interface PetalSpec {
  id: number;
  left: string;
  size: number;
  delay: string;
  duration: string;
  sway: string;
  color: string;
}

const AMBIENT_PETALS: PetalSpec[] = [
  { id: 1, left: "7%", size: 14, delay: "0s", duration: "13s", sway: "26px", color: "#E8B9A1" },
  { id: 2, left: "18%", size: 11, delay: "3.2s", duration: "15s", sway: "-22px", color: "#DFB88C" },
  { id: 3, left: "31%", size: 13, delay: "6.4s", duration: "14s", sway: "20px", color: "#E8B9A1" },
  { id: 4, left: "48%", size: 12, delay: "1.8s", duration: "16s", sway: "-28px", color: "#E7C37B" },
  { id: 5, left: "64%", size: 15, delay: "4.6s", duration: "13.5s", sway: "24px", color: "#E8B9A1" },
  { id: 6, left: "79%", size: 11, delay: "2.4s", duration: "15.5s", sway: "-20px", color: "#D59A48" },
  { id: 7, left: "91%", size: 13, delay: "7.1s", duration: "14.5s", sway: "-26px", color: "#E8B9A1" },
  { id: 8, left: "24%", size: 10, delay: "9.2s", duration: "16.5s", sway: "18px", color: "#E5C1A9" },
  { id: 9, left: "72%", size: 12, delay: "8.4s", duration: "14s", sway: "22px", color: "#E8B9A1" },
];

/**
 * Lightweight, compositor-only floating floral petals.
 * - Opts in via prefers-reduced-motion: no-preference
 * - Supports explicit user pause (WCAG 2.2.2)
 * - Automatically pauses when tab is backgrounded for mobile battery savings
 */
export function FloatingPetals({ paused = false, burst = false }: FloatingPetalsProps) {
  const [tabHidden, setTabHidden] = useState(false);

  useEffect(() => {
    const onVisibility = () => {
      setTabHidden(document.hidden);
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const effectivelyPaused = paused || tabHidden;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
    >
      {AMBIENT_PETALS.map((petal) => {
        const style: CSSProperties & { "--petal-sway": string } = {
          left: petal.left,
          width: `${petal.size}px`,
          height: `${petal.size * 1.35}px`,
          animationDelay: burst ? `${(petal.id % 5) * 0.25}s` : petal.delay,
          animationDuration: petal.duration,
          "--petal-sway": petal.sway,
        };

        return (
          <svg
            key={`${petal.id}-${burst ? "burst" : "ambient"}`}
            viewBox="0 0 20 28"
            fill="none"
            style={style}
            className={`petal-animate absolute top-0 ${
              effectivelyPaused ? "petal-paused" : ""
            }`}
          >
            <path
              d="M10 1 C16 6 19 14 15 22 C13 25 10 27 10 27 C10 27 7 25 5 22 C1 14 4 6 10 1 Z"
              fill={petal.color}
              fillOpacity="0.65"
            />
            <path
              d="M10 4 C10.5 11 10.5 17 10 24"
              stroke="#FFF8EB"
              strokeWidth="0.7"
              strokeOpacity="0.55"
            />
          </svg>
        );
      })}
    </div>
  );
}
