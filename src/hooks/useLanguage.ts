"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { LanguageMode } from "@/types/wedding";

let cachedLanguage: LanguageMode | null = null;
const listeners = new Set<() => void>();

function parseLanguage(value: string | null): LanguageMode | null {
  if (value === "hi" || value === "hindi") return "hi";
  if (value === "en" || value === "english") return "en";
  return null;
}

function getClientSnapshot(): LanguageMode {
  if (cachedLanguage === null) {
    const params = new URLSearchParams(window.location.search);
    cachedLanguage = parseLanguage(params.get("lang")?.toLowerCase() ?? null) ?? "en";
  }
  return cachedLanguage;
}

function getServerSnapshot(): LanguageMode {
  return "en";
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/**
 * Manages English | हिंदी language mode with URL parameter support (?lang=hi | ?lang=en)
 * using useSyncExternalStore for clean SSR hydration.
 */
export function useLanguage(): {
  language: LanguageMode;
  setLanguage: (mode: LanguageMode) => void;
} {
  const language = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  const setLanguage = useCallback((mode: LanguageMode) => {
    cachedLanguage = mode;

    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has("lang")) {
        url.searchParams.set("lang", mode);
        window.history.replaceState(window.history.state, "", url.toString());
      }
    } catch {
      // Ignore history API restrictions
    }

    for (const listener of listeners) {
      listener();
    }
  }, []);

  return { language, setLanguage };
}
