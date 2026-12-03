"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  CalendarPlus,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  RotateCcw,
  Share2,
} from "lucide-react";
import { UI_COPY } from "@/config/translations";
import { getOrderedCouple, WEDDING_CONFIG } from "@/config/wedding";
import {
  downloadWeddingIcs,
  getGoogleCalendarWeddingUrl,
} from "@/lib/calendar";
import type { GuestSide, LanguageMode } from "@/types/wedding";
import { BilingualCopy } from "@/components/shared/BilingualCopy";
import {
  FloralCorner,
  OrnamentalDivider,
} from "@/components/shared/TempleOrnaments";
import { WeddingCountdown } from "@/components/save-the-date/WeddingCountdown";

interface SaveTheDateScrollProps {
  language: LanguageMode;
  guestSide: GuestSide;
}

interface BurstPetal {
  id: number;
  x: number;
  y: number;
  rotate: number;
  color: string;
  size: number;
}

const BURST_PETALS: BurstPetal[] = [
  { id: 1, x: -135, y: -55, rotate: -48, color: "#E8B9A1", size: 13 },
  { id: 2, x: -110, y: 24, rotate: 35, color: "#D59A48", size: 11 },
  { id: 3, x: -82, y: -88, rotate: -72, color: "#F1D79B", size: 14 },
  { id: 4, x: -45, y: 68, rotate: 52, color: "#E8B9A1", size: 12 },
  { id: 5, x: -24, y: -96, rotate: -25, color: "#E7C37B", size: 11 },
  { id: 6, x: 18, y: -98, rotate: 28, color: "#E8B9A1", size: 13 },
  { id: 7, x: 54, y: 66, rotate: -55, color: "#D59A48", size: 12 },
  { id: 8, x: 86, y: -84, rotate: 68, color: "#E8B9A1", size: 14 },
  { id: 9, x: 115, y: 22, rotate: -38, color: "#F1D79B", size: 11 },
  { id: 10, x: 138, y: -52, rotate: 50, color: "#E8B9A1", size: 13 },
  { id: 11, x: -95, y: 84, rotate: 90, color: "#D59A48", size: 10 },
  { id: 12, x: 98, y: 82, rotate: -85, color: "#E8B9A1", size: 10 },
];

const PULL_THRESHOLD_PX = 76;
const MAX_PULL_PX = 135;

/**
 * Ornamental lathe-turned antique-gold scroll rod with burgundy lacquer bands.
 */
function GoldenScrollRod({ position }: { position: "top" | "bottom" }) {
  return (
    <div
      aria-hidden="true"
      className="relative z-20 mx-auto flex w-full max-w-[560px] items-center justify-center select-none"
    >
      {/* Left Finial Knob */}
      <div className="flex items-center">
        <div
          className="h-5 w-4 rounded-l-full border border-[#8E6524] shadow-sm"
          style={{
            background:
              "linear-gradient(180deg, #F8E2A6 0%, #D59A48 45%, #9B6F29 85%, #C99640 100%)",
          }}
        />
        <div className="h-6 w-2 rounded-xs bg-burgundy border-y border-[#B38A45]/70" />
        <div
          className="h-7 w-2.5 rounded-sm border border-[#8E6524]"
          style={{
            background:
              "linear-gradient(180deg, #FFF0C4 0%, #D59A48 50%, #8C6220 100%)",
          }}
        />
      </div>

      {/* Main Horizontal Golden Cylinder */}
      <div
        className={`relative h-5 flex-1 border-y border-[#8E6524]/85 ${
          position === "top"
            ? "shadow-[0_6px_16px_rgba(74,21,32,0.22)]"
            : "shadow-[0_-3px_12px_rgba(74,21,32,0.16),0_8px_18px_rgba(74,21,32,0.22)]"
        }`}
        style={{
          background:
            "linear-gradient(180deg, #B5873B 0%, #F7DF9E 28%, #FFF2C9 42%, #D59A48 68%, #8A6222 100%)",
        }}
      >
        {/* Subtle engraved maroon rings on rod */}
        <span className="absolute inset-y-0 left-5 w-1.5 bg-burgundy/80" />
        <span className="absolute inset-y-0 right-5 w-1.5 bg-burgundy/80" />
      </div>

      {/* Right Finial Knob */}
      <div className="flex items-center">
        <div
          className="h-7 w-2.5 rounded-sm border border-[#8E6524]"
          style={{
            background:
              "linear-gradient(180deg, #FFF0C4 0%, #D59A48 50%, #8C6220 100%)",
          }}
        />
        <div className="h-6 w-2 rounded-xs bg-burgundy border-y border-[#B38A45]/70" />
        <div
          className="h-5 w-4 rounded-r-full border border-[#8E6524] shadow-sm"
          style={{
            background:
              "linear-gradient(180deg, #F8E2A6 0%, #D59A48 45%, #9B6F29 85%, #C99640 100%)",
          }}
        />
      </div>
    </div>
  );
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to legacy fallback
  }

  try {
    const previousFocus = document.activeElement as HTMLElement | null;
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.cssText = "position:fixed;inset-block-start:0;opacity:0";
    document.body.append(field);
    field.select();
    const ok = document.execCommand("copy");
    field.remove();
    previousFocus?.focus({ preventScroll: true });
    return ok;
  } catch {
    return false;
  }
}

export function SaveTheDateScroll({
  language,
  guestSide,
}: SaveTheDateScrollProps) {
  const prefersReducedMotion = useReducedMotion();
  const ordered = getOrderedCouple(guestSide);
  const [isUnrolled, setIsUnrolled] = useState(false);
  const [pullOffset, setPullOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  // Action feedback state (accessible external role="status" live region per Modern Web Guidance)
  const [copiedState, setCopiedState] = useState<"idle" | "copied" | "failed">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const lastStatusRef = useRef("");
  const statusTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Pointer drag tracking
  const dragStartYRef = useRef<number | null>(null);
  const movedDuringDragRef = useRef(false);

  useEffect(() => {
    return () => {
      if (statusTimerRef.current) {
        clearTimeout(statusTimerRef.current);
      }
    };
  }, []);

  const announceStatus = useCallback((message: string) => {
    if (statusTimerRef.current) {
      clearTimeout(statusTimerRef.current);
    }
    let nextMessage = message;
    if (nextMessage === lastStatusRef.current) {
      nextMessage += "\u00A0"; // VoiceOver deduplication space
    }
    lastStatusRef.current = nextMessage;
    setStatusMessage("");
    requestAnimationFrame(() => {
      setStatusMessage(nextMessage);
    });
    statusTimerRef.current = setTimeout(() => {
      setStatusMessage("");
      setCopiedState("idle");
    }, 2600);
  }, []);

  const triggerUnroll = useCallback(() => {
    setIsUnrolled(true);
    setPullOffset(0);
    setIsDragging(false);
    setBurstKey((prev) => prev + 1);
  }, []);

  const handleRollUp = () => {
    setIsUnrolled(false);
    setPullOffset(0);
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (isUnrolled) return;
    dragStartYRef.current = event.clientY;
    movedDuringDragRef.current = false;
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (!isDragging || dragStartYRef.current === null || isUnrolled) return;
    const deltaY = event.clientY - dragStartYRef.current;
    if (deltaY > 6) {
      movedDuringDragRef.current = true;
    }
    const clamped = Math.max(0, Math.min(MAX_PULL_PX, deltaY));
    setPullOffset(clamped);

    if (clamped >= PULL_THRESHOLD_PX) {
      dragStartYRef.current = null;
      triggerUnroll();
    }
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    dragStartYRef.current = null;
    if (!isUnrolled && pullOffset < PULL_THRESHOLD_PX) {
      setPullOffset(0);
    }
  };

  const handleTasselClick = () => {
    if (movedDuringDragRef.current) {
      movedDuringDragRef.current = false;
      return;
    }
    if (!isUnrolled) {
      triggerUnroll();
    }
  };

  const handleCopyLink = async () => {
    const shareUrl =
      typeof window !== "undefined"
        ? window.location.href
        : WEDDING_CONFIG.seo.suggestedDomain;
    const ok = await copyTextToClipboard(shareUrl);
    if (ok) {
      setCopiedState("copied");
      announceStatus(
        language === "hi"
          ? UI_COPY.saveTheDate.actions.copiedStatus.hi
          : UI_COPY.saveTheDate.actions.copiedStatus.en
      );
    } else {
      setCopiedState("failed");
      announceStatus(
        language === "hi"
          ? UI_COPY.saveTheDate.actions.copyFailedStatus.hi
          : UI_COPY.saveTheDate.actions.copyFailedStatus.en
      );
    }
  };

  const handleShare = async () => {
    const shareUrl =
      typeof window !== "undefined"
        ? window.location.href
        : WEDDING_CONFIG.seo.suggestedDomain;
    const sharePayload = {
      title: ordered.seoTitle,
      text: `${ordered.displayTitle} — ${WEDDING_CONFIG.style.en} (${WEDDING_CONFIG.dates.mainWedding.en}, ${WEDDING_CONFIG.locations.mainWedding.shortEn})`,
      url: shareUrl,
    };

    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share(sharePayload);
        announceStatus(
          language === "hi"
            ? UI_COPY.saveTheDate.actions.sharedStatus.hi
            : UI_COPY.saveTheDate.actions.sharedStatus.en
        );
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
      }
    }

    await handleCopyLink();
  };

  const handleDownloadCalendar = () => {
    downloadWeddingIcs(guestSide);
    announceStatus(
      language === "hi"
        ? UI_COPY.saveTheDate.actions.calendarDownloaded.hi
        : UI_COPY.saveTheDate.actions.calendarDownloaded.en
    );
  };

  const pullProgress = Math.min(1, pullOffset / PULL_THRESHOLD_PX);

  return (
    <section
      id="save-the-date"
      aria-label="Save the Date Interactive Golden Scroll"
      className="relative mx-auto w-full max-w-4xl px-3 py-10 sm:px-6 sm:py-14"
    >
      {/* Section Header */}
      <div className="mb-7 text-center">
        <p className="font-display text-xs font-semibold tracking-[0.24em] uppercase text-gold">
          {language === "hi"
            ? UI_COPY.saveTheDate.eyebrow.hi
            : UI_COPY.saveTheDate.eyebrow.en}
        </p>
        <BilingualCopy
          text={UI_COPY.saveTheDate.heading}
          mode={language}
          primary="en"
          className="mt-1.5"
          enClassName="font-editorial heading-balance text-2xl font-semibold text-burgundy sm:text-3xl"
          hiClassName="font-hi text-lg font-medium text-maroon mt-0.5"
        />
        <OrnamentalDivider className="mx-auto mt-3 h-5 w-48" />
      </div>

      {/* Interactive Scroll Stage */}
      <div className="relative mx-auto flex w-full max-w-[560px] flex-col items-center">
        {/* Localized Petal Burst when Revealed */}
        <AnimatePresence>
          {burstKey > 0 && isUnrolled && !prefersReducedMotion && (
            <div
              key={burstKey}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 z-30"
            >
              {BURST_PETALS.map((petal) => (
                <motion.svg
                  key={petal.id}
                  viewBox="0 0 20 28"
                  fill="none"
                  initial={{ x: 0, y: 0, scale: 0.4, opacity: 0.95, rotate: 0 }}
                  animate={{
                    x: petal.x,
                    y: petal.y,
                    scale: 1,
                    opacity: 0,
                    rotate: petal.rotate,
                  }}
                  transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                  style={{ width: petal.size, height: petal.size * 1.35 }}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                >
                  <path
                    d="M10 1 C16 6 19 14 15 22 C13 25 10 27 10 27 C10 27 7 25 5 22 C1 14 4 6 10 1 Z"
                    fill={petal.color}
                  />
                </motion.svg>
              ))}
            </div>
          )}
        </AnimatePresence>

        {/* TOP GOLDEN SCROLL ROD */}
        <GoldenScrollRod position="top" />

        {/* SCROLL PARCHMENT BODY (Animates open smoothly) */}
        <motion.div
          animate={{
            height: isUnrolled ? "auto" : 148 + pullOffset * 1.35,
          }}
          transition={
            isDragging
              ? { duration: 0 }
              : {
                  duration: prefersReducedMotion ? 0.25 : 0.85,
                  ease: [0.22, 1, 0.36, 1],
                }
          }
          className="surface-parchment relative z-10 w-[calc(100%-3rem)] overflow-hidden border-x-2 border-gold/60 shadow-[0_18px_46px_rgba(74,21,32,0.14)]"
        >
          {/* Subtle top & bottom rolled shadow inside the paper */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-5"
            style={{
              background:
                "linear-gradient(180deg, rgba(74,21,32,0.16) 0%, transparent 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-5"
            style={{
              background:
                "linear-gradient(0deg, rgba(74,21,32,0.16) 0%, transparent 100%)",
            }}
          />

          {/* Temple-inspired double golden borders inside scroll */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 rounded-lg border border-gold/45"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 rounded-md border border-gold/25"
          />

          <FloralCorner className="pointer-events-none absolute top-2 left-2 h-11 w-11 opacity-80" />
          <FloralCorner className="pointer-events-none absolute top-2 right-2 h-11 w-11 scale-x-[-1] opacity-80" />
          <FloralCorner className="pointer-events-none absolute bottom-2 left-2 h-11 w-11 scale-y-[-1] opacity-80" />
          <FloralCorner className="pointer-events-none absolute right-2 bottom-2 h-11 w-11 scale-[-1] opacity-80" />

          {!isUnrolled ? (
            /* ROLLED / PULLING PREVIEW STATE */
            <div className="relative flex min-h-[148px] flex-col items-center justify-center px-6 py-6 text-center">
              <p lang="hi" className="font-hi text-xs font-medium text-maroon/90">
                {WEDDING_CONFIG.sacredGreeting}
              </p>

              <BilingualCopy
                text={UI_COPY.saveTheDate.pullPrompt}
                mode={language}
                primary="en"
                className="mt-2"
                enClassName="font-editorial text-lg font-semibold text-burgundy sm:text-xl"
                hiClassName="font-hi text-sm font-medium text-maroon mt-0.5 sm:text-base"
              />

              {/* Subtle Pull Progress Bar while Dragging */}
              <div
                aria-hidden="true"
                className="mt-3 h-1 w-32 overflow-hidden rounded-full bg-gold/20"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-gold to-maroon transition-transform duration-75"
                  style={{
                    transformOrigin: "left center",
                    transform: `scaleX(${Math.max(0.14, pullProgress)})`,
                  }}
                />
              </div>
            </div>
          ) : (
            /* UNROLLED REVEALED WEDDING DATES */
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.25 : 0.65, delay: 0.12 }}
              className="relative flex flex-col items-center px-6 py-9 text-center sm:px-10 sm:py-11"
            >
              {/* Small Blended Decorative Couple Cameo Medallion */}
              <div className="relative mb-3 h-28 w-28 overflow-hidden sm:h-32 sm:w-32">
                <Image
                  src={WEDDING_CONFIG.coupleAssets.emblem}
                  alt="Decorative miniature cameo illustration of Chirag and Anshu"
                  fill
                  sizes="128px"
                  className="object-contain mix-blend-multiply"
                />
              </div>

              <p className="flex flex-col items-center justify-center font-semibold text-burgundy sm:flex-row sm:gap-2.5">
                <span
                  className={
                    language === "hi"
                      ? "font-hi text-[clamp(1.35rem,1rem+1.6vw,1.8rem)]"
                      : "font-display text-[clamp(1.3rem,1rem+1.6vw,1.8rem)] tracking-[0.16em]"
                  }
                >
                  {language === "hi"
                    ? ordered.first.hi
                    : ordered.first.en.toUpperCase()}
                </span>
                <span aria-label="and" className="my-0.5 text-base leading-none text-maroon sm:my-0">
                  ♥
                </span>
                <span
                  className={
                    language === "hi"
                      ? "font-hi text-[clamp(1.35rem,1rem+1.6vw,1.8rem)]"
                      : "font-display text-[clamp(1.3rem,1rem+1.6vw,1.8rem)] tracking-[0.16em]"
                  }
                >
                  {language === "hi"
                    ? ordered.second.hi
                    : ordered.second.en.toUpperCase()}
                </span>
              </p>

              <OrnamentalDivider className="my-3.5 h-5 w-44" />

              {/* Main Wedding Date & Place */}
              {language === "hi" ? (
                <>
                  <p lang="hi" className="font-hi text-lg font-semibold text-maroon sm:text-xl">
                    {WEDDING_CONFIG.dates.mainWedding.hi}
                  </p>
                  <p lang="hi" className="font-hi mt-1 text-sm text-ink-muted">
                    {WEDDING_CONFIG.locations.mainWedding.shortHi}
                  </p>
                </>
              ) : (
                <>
                  <p className="font-display text-lg font-semibold tracking-[0.14em] text-maroon sm:text-xl">
                    {WEDDING_CONFIG.dates.mainWedding.upperEn}
                  </p>
                  <p className="font-display mt-1.5 text-xs font-medium tracking-[0.2em] text-ink-muted sm:text-sm">
                    {WEDDING_CONFIG.locations.mainWedding.upperShortEn}
                  </p>
                </>
              )}

              {/* Subtle Gold Separator */}
              <div className="my-4 flex items-center gap-3" aria-hidden="true">
                <span className="h-px w-12 bg-gold/50" />
                <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
                <span className="h-px w-12 bg-gold/50" />
              </div>

              {/* Reception Date & Place (Personalized per Family Side) */}
              {guestSide === "groom" ? (
                language === "hi" ? (
                  <p lang="hi" className="font-hi text-sm font-semibold text-burgundy sm:text-base">
                    {UI_COPY.saveTheDate.groomReceptionHindi}
                  </p>
                ) : (
                  <>
                    <p className="font-display text-sm font-semibold tracking-[0.14em] text-burgundy sm:text-base">
                      {WEDDING_CONFIG.dates.groomReception.upperEn}
                    </p>
                    <p className="font-display mt-1 text-xs font-medium tracking-[0.18em] text-gold sm:text-sm">
                      {WEDDING_CONFIG.locations.reception.upperShortEn}
                    </p>
                  </>
                )
              ) : language === "hi" ? (
                <p lang="hi" className="font-hi text-sm font-semibold text-burgundy sm:text-base">
                  {UI_COPY.saveTheDate.brideReceptionHindi}
                </p>
              ) : (
                <>
                  <p className="font-display text-sm font-semibold tracking-[0.14em] text-burgundy sm:text-base">
                    {WEDDING_CONFIG.dates.brideReception.upperEn}
                  </p>
                  <p className="font-display mt-1 text-xs font-medium tracking-[0.18em] text-gold sm:text-sm">
                    {WEDDING_CONFIG.locations.mainWedding.upperShortEn}
                  </p>
                </>
              )}

              {/* Replay Roll-Up Button */}
              <button
                type="button"
                onClick={handleRollUp}
                className="mt-6 inline-flex min-h-8 items-center gap-1.5 rounded-full border border-gold/40 bg-ivory/80 px-3.5 py-1 text-xs font-medium text-ink-muted transition-colors hover:border-gold hover:text-maroon"
              >
                <RotateCcw className="h-3 w-3 text-gold" aria-hidden="true" />
                <span className={language === "hi" ? "font-hi-ui" : "font-serif"}>
                  {language === "hi"
                    ? UI_COPY.saveTheDate.rollUp.hi
                    : UI_COPY.saveTheDate.rollUp.en}
                </span>
              </button>
            </motion.div>
          )}
        </motion.div>

        {/* BOTTOM GOLDEN SCROLL ROD */}
        <GoldenScrollRod position="bottom" />

        {/* INTERACTIVE HANGING GOLDEN TASSEL HANDLE */}
        {!isUnrolled && (
          <div className="relative z-20 flex flex-col items-center">
            <button
              type="button"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onClick={handleTasselClick}
              style={{ touchAction: "none" }}
              aria-label={`${UI_COPY.saveTheDate.pullPrompt.en} — ${UI_COPY.saveTheDate.pullPrompt.hi}`}
              className="group flex cursor-grab flex-col items-center focus-visible:outline-none active:cursor-grabbing"
            >
              {/* Braided Silk Cord */}
              <span
                aria-hidden="true"
                className="block w-1 bg-gradient-to-b from-[#8E6524] via-saffron to-maroon transition-all"
                style={{ height: `${26 + pullOffset * 0.25}px` }}
              />

              {/* Ornate Tassel Medallion + Silk Fringes */}
              <motion.div
                animate={
                  isDragging || prefersReducedMotion
                    ? { y: 0 }
                    : { y: [0, 5, 0] }
                }
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="flex flex-col items-center"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#F1D79B] bg-gradient-to-b from-maroon to-burgundy text-[#F7DFAA] shadow-[0_8px_20px_rgba(74,21,32,0.32)] transition-transform group-hover:scale-105 group-focus-visible:ring-2 group-focus-visible:ring-gold group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-ivory">
                  <ChevronDown className="h-5 w-5" aria-hidden="true" />
                </span>

                {/* Silk Tassel Fringes SVG */}
                <svg
                  viewBox="0 0 44 44"
                  fill="none"
                  aria-hidden="true"
                  className="-mt-1 h-10 w-10 drop-shadow-sm"
                >
                  <path d="M16 2 H28 L25 9 H19 Z" fill="#D59A48" />
                  <path
                    d="M19 9 L11 40 C15 42 19 42 22 42 C25 42 29 42 33 40 L25 9 Z"
                    fill="url(#tasselSilk)"
                  />
                  <line x1="22" y1="9" x2="22" y2="41" stroke="#F1D79B" strokeWidth="0.9" strokeOpacity="0.6" />
                  <line x1="19" y1="11" x2="15" y2="40" stroke="#F1D79B" strokeWidth="0.6" strokeOpacity="0.45" />
                  <line x1="25" y1="11" x2="29" y2="40" stroke="#F1D79B" strokeWidth="0.6" strokeOpacity="0.45" />
                  <defs>
                    <linearGradient id="tasselSilk" x1="22" y1="9" x2="22" y2="42" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#8E2334" />
                      <stop offset="55%" stopColor="#711F2C" />
                      <stop offset="100%" stopColor="#B38A45" />
                    </linearGradient>
                  </defs>
                </svg>
              </motion.div>

              <span className="mt-1.5 rounded-full border border-gold/40 bg-ivory/90 px-4 py-1 text-center text-xs font-medium text-maroon shadow-xs transition-colors group-hover:border-gold group-hover:bg-parchment">
                {language === "hi"
                  ? UI_COPY.saveTheDate.pullHint.hi
                  : UI_COPY.saveTheDate.pullHint.en}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* LIVE COUNTDOWN BELOW SCROLL (Date caption only reveals once scroll is unrolled) */}
      <div className="mt-10 flex flex-col items-center">
        <WeddingCountdown language={language} showDateNote={isUnrolled} />

        {/* ACTION BAR: Add to Calendar, Google Calendar, Share Invitation, Copy Website Link */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={handleDownloadCalendar}
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-gold/65 bg-maroon px-4 py-2 text-sm font-medium text-ivory shadow-sm transition-colors hover:bg-burgundy"
          >
            <CalendarPlus className="h-4 w-4 shrink-0 text-[#F1D79B]" aria-hidden="true" />
            <span className={language === "hi" ? "font-hi-ui" : "font-serif tracking-wide"}>
              {language === "hi"
                ? UI_COPY.saveTheDate.actions.addToCalendar.hi
                : UI_COPY.saveTheDate.actions.addToCalendar.en}
            </span>
          </button>

          <a
            href={getGoogleCalendarWeddingUrl(guestSide)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-gold/50 bg-ivory/95 px-4 py-2 text-sm font-medium text-burgundy shadow-xs transition-colors hover:border-gold hover:bg-parchment"
          >
            <ExternalLink className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
            <span className={language === "hi" ? "font-hi-ui" : "font-serif tracking-wide"}>
              {language === "hi"
                ? UI_COPY.saveTheDate.actions.googleCalendar.hi
                : UI_COPY.saveTheDate.actions.googleCalendar.en}
            </span>
          </a>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-gold/50 bg-ivory/95 px-4 py-2 text-sm font-medium text-burgundy shadow-xs transition-colors hover:border-gold hover:bg-parchment"
          >
            <Share2 className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
            <span className={language === "hi" ? "font-hi-ui" : "font-serif tracking-wide"}>
              {language === "hi"
                ? UI_COPY.saveTheDate.actions.shareInvitation.hi
                : UI_COPY.saveTheDate.actions.shareInvitation.en}
            </span>
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            data-copied={copiedState === "copied" ? "" : undefined}
            data-failed={copiedState === "failed" ? "" : undefined}
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-gold/50 bg-ivory/95 px-4 py-2 text-sm font-medium text-burgundy shadow-xs transition-colors hover:border-gold hover:bg-parchment"
          >
            {copiedState === "copied" ? (
              <Check className="h-4 w-4 shrink-0 text-foliage" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
            )}
            <span className={language === "hi" ? "font-hi-ui" : "font-serif tracking-wide"}>
              {language === "hi"
                ? UI_COPY.saveTheDate.actions.copyLink.hi
                : UI_COPY.saveTheDate.actions.copyLink.en}
            </span>
          </button>
        </div>

        {/* Accessible External Status Bubble (opacity-toggled live region, never display:none) */}
        <div className="mt-3 min-h-7">
          <span
            role="status"
            aria-live="polite"
            className={`inline-block rounded-full border border-gold/35 bg-parchment/95 px-3.5 py-1 text-xs font-medium text-maroon transition-opacity duration-200 ${
              statusMessage ? "opacity-100" : "opacity-0"
            }`}
          >
            {statusMessage}
          </span>
        </div>
      </div>
    </section>
  );
}
