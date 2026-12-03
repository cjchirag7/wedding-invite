"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { GroomInviteTier, GuestSide } from "@/types/wedding";

const STORAGE_KEY = "chirag-anshu-guest-side";
const TIER_STORAGE_KEY = "chirag-anshu-groom-tier";

interface GuestSideSnapshot {
  guestSide: GuestSide;
  groomTier: GroomInviteTier;
  hasChosen: boolean;
  isHydrated: boolean;
  cameFromUrl: boolean;
}

const SERVER_SNAPSHOT: GuestSideSnapshot = {
  guestSide: "groom",
  groomTier: "all",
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

function parseGroomTier(value: string | null): GroomInviteTier | null {
  if (value === "all" || value === "1") return "all";
  if (value === "main" || value === "2") return "main";
  return null;
}

/**
 * Supports silent URL personalization:
 * - ?side=groom (or ?v=g1)              -> Groom's side, all events (23, 24, 25, 26 & 31 Jan)
 * - ?side=groom&t=2 (or ?v=g2)          -> Groom's side, main events + reception (25, 26 & 31 Jan)
 * - ?side=bride (or ?v=b)               -> Bride's side (25 & 26 Jan Hatta)
 */
function parseUrlSelection(
  search: string
): { side: GuestSide; tier: GroomInviteTier } | null {
  const params = new URLSearchParams(search);
  const shortCode = params.get("v")?.toLowerCase() ?? null;

  if (shortCode === "g2") {
    return { side: "groom", tier: "main" };
  }
  if (shortCode === "g1" || shortCode === "g") {
    return { side: "groom", tier: "all" };
  }
  if (shortCode === "b") {
    return { side: "bride", tier: "all" };
  }

  const urlSide = parseGuestSide(params.get("side")?.toLowerCase() ?? null);
  if (!urlSide) return null;

  if (urlSide === "bride") {
    return { side: "bride", tier: "all" };
  }

  const rawTier =
    params.get("t")?.toLowerCase() ??
    params.get("invite")?.toLowerCase() ??
    null;
  const parsedTier = parseGroomTier(rawTier) ?? "all";
  return { side: "groom", tier: parsedTier };
}

function readInitialClientSnapshot(): GuestSideSnapshot {
  const urlSelection = parseUrlSelection(window.location.search);

  if (urlSelection) {
    try {
      window.localStorage.setItem(STORAGE_KEY, urlSelection.side);
      window.localStorage.setItem(TIER_STORAGE_KEY, urlSelection.tier);
    } catch {
      // Ignore storage restrictions
    }
    return {
      guestSide: urlSelection.side,
      groomTier: urlSelection.tier,
      hasChosen: true,
      isHydrated: true,
      cameFromUrl: true,
    };
  }

  try {
    const saved = parseGuestSide(window.localStorage.getItem(STORAGE_KEY));
    const savedTier =
      parseGroomTier(window.localStorage.getItem(TIER_STORAGE_KEY)) ?? "all";
    if (saved) {
      return {
        guestSide: saved,
        groomTier: saved === "groom" ? savedTier : "all",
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
    groomTier: "all",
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
 * Manages personalized viewing experience (?side=groom | ?side=groom&t=2 | ?v=g2 | ?side=bride)
 * using useSyncExternalStore for clean SSR hydration.
 */
export function useGuestSide(): UseGuestSideResult {
  const snapshot = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  const selectGuestSide = useCallback((side: GuestSide) => {
    const currentTier = cachedClientSnapshot?.groomTier ?? "all";
    const nextTier: GroomInviteTier = side === "groom" ? currentTier : "all";

    cachedClientSnapshot = {
      guestSide: side,
      groomTier: nextTier,
      hasChosen: true,
      isHydrated: true,
      cameFromUrl: cachedClientSnapshot?.cameFromUrl ?? false,
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, side);
      if (side === "groom") {
        window.localStorage.setItem(TIER_STORAGE_KEY, nextTier);
      }
    } catch {
      // Ignore storage restrictions
    }

    try {
      const url = new URL(window.location.href);
      url.searchParams.delete("v");
      url.searchParams.delete("invite");
      url.searchParams.set("side", side);
      if (side === "groom" && nextTier === "main") {
        url.searchParams.set("t", "2");
      } else {
        url.searchParams.delete("t");
      }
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
