"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { GuestSide } from "@/types/wedding";

const STORAGE_KEY = "chirag-anshu-guest-side";

interface GuestSideSnapshot {
  guestSide: GuestSide;
  hasChosen: boolean;
  isHydrated: boolean;
  cameFromUrl: boolean;
}

const SERVER_SNAPSHOT: GuestSideSnapshot = {
  guestSide: "groom",
  hasChosen: false,
  isHydrated: false,
  cameFromUrl: false,
};

let cachedClientSnapshot: GuestSideSnapshot | null = null;
const listeners = new Set<() => void>();

function parseGuestSide(value: string | null): GuestSide | null {
  if (value === "groom" || value === "bride") {
    return value;
  }
  return null;
}

function readInitialClientSnapshot(): GuestSideSnapshot {
  const params = new URLSearchParams(window.location.search);
  const urlSide = parseGuestSide(params.get("side")?.toLowerCase() ?? null);

  if (urlSide) {
    try {
      window.localStorage.setItem(STORAGE_KEY, urlSide);
    } catch {
      // Ignore storage restrictions
    }
    return {
      guestSide: urlSide,
      hasChosen: true,
      isHydrated: true,
      cameFromUrl: true,
    };
  }

  try {
    const saved = parseGuestSide(window.localStorage.getItem(STORAGE_KEY));
    if (saved) {
      return {
        guestSide: saved,
        hasChosen: true,
        isHydrated: true,
        cameFromUrl: false,
      };
    }
  } catch {
    // Ignore storage restrictions
  }

  return {
    guestSide: "groom",
    hasChosen: false,
    isHydrated: true,
    cameFromUrl: false,
  };
}

function getClientSnapshot(): GuestSideSnapshot {
  if (!cachedClientSnapshot) {
    cachedClientSnapshot = readInitialClientSnapshot();
  }
  return cachedClientSnapshot;
}

function getServerSnapshot(): GuestSideSnapshot {
  return SERVER_SNAPSHOT;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export interface UseGuestSideResult extends GuestSideSnapshot {
  selectGuestSide: (side: GuestSide) => void;
}

/**
 * Manages personalized viewing experience (?side=groom | ?side=bride)
 * using useSyncExternalStore for clean SSR hydration.
 */
export function useGuestSide(): UseGuestSideResult {
  const snapshot = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  const selectGuestSide = useCallback((side: GuestSide) => {
    cachedClientSnapshot = {
      guestSide: side,
      hasChosen: true,
      isHydrated: true,
      cameFromUrl: cachedClientSnapshot?.cameFromUrl ?? false,
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, side);
    } catch {
      // Ignore storage restrictions
    }

    try {
      const url = new URL(window.location.href);
      url.searchParams.set("side", side);
      window.history.replaceState(window.history.state, "", url.toString());
    } catch {
      // Ignore history API restrictions
    }

    for (const listener of listeners) {
      listener();
    }
  }, []);

  return {
    ...snapshot,
    selectGuestSide,
  };
}
