"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { UI_COPY } from "@/config/translations";
import { getOrderedCouple, WEDDING_CONFIG } from "@/config/wedding";
import type { GuestSide, LanguageMode } from "@/types/wedding";
import {
  FloralCorner,
  HangingTempleBell,
  JainEmblemMedallion,
  OrnamentalDivider,
} from "@/components/shared/TempleOrnaments";

interface InvitationBookProps {
  language: LanguageMode;
  guestSide: GuestSide;
  isOpening: boolean;
  onOpen: () => void;
}

export function InvitationBook({
  language,
  guestSide,
  isOpening,
  onOpen,
}: InvitationBookProps) {
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handlePointerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (prefersReducedMotion || isOpening || event.pointerType !== "mouse") {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-y * 6).toFixed(2)),
      rotateY: Number((x * 7).toFixed(2)),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const ordered = getOrderedCouple(guestSide);
  const firstName =
    language === "hi"
      ? ordered.first.hi
      : ordered.first.en.toUpperCase();
  const secondName =
    language === "hi"
      ? ordered.second.hi
      : ordered.second.en.toUpperCase();

  return (
    <section
      aria-label="Wedding Invitation Book Cover"
      className="relative flex min-h-[calc(100dvh-4.5rem)] w-full flex-col items-center justify-center px-4 py-6 sm:px-6 sm:py-10"
    >
      {/* Subtle Hanging Temple Bells flanking the opening stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-3 hidden sm:block md:left-12 lg:left-24"
      >
        <HangingTempleBell className="h-28 w-9 opacity-80" chainHeight={44} />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-3 hidden sm:block md:right-12 lg:right-24"
      >
        <HangingTempleBell className="h-28 w-9 opacity-80" chainHeight={54} />
      </div>

      {/* 3D Perspective Book Stage */}
      <div className="book-stage relative flex w-full max-w-[430px] flex-col items-center">
        {/* Ambient golden halo behind book */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-8 bottom-6 -z-10 rounded-full opacity-55"
          style={{
            background:
              "radial-gradient(circle, rgba(213, 154, 72, 0.28) 0%, rgba(232, 185, 161, 0.12) 48%, transparent 74%)",
          }}
        />

        {/* Interactive Book Container */}
        <motion.button
          type="button"
          onClick={onOpen}
          disabled={isOpening}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          aria-label={UI_COPY.book.ariaOpenBook}
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.96 }}
          animate={
            isOpening
              ? prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 1, scale: 1.08, x: 18 }
              : prefersReducedMotion
                ? { opacity: 1 }
                : {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    rotateX: tilt.rotateX,
                    rotateY: tilt.rotateY,
                  }
          }
          transition={
            isOpening
              ? { duration: prefersReducedMotion ? 0.35 : 1.15, ease: [0.22, 1, 0.36, 1] }
              : { duration: 0.75, ease: [0.22, 1, 0.36, 1] }
          }
          className="book-preserve-3d group relative block w-full max-w-[392px] cursor-pointer text-left focus-visible:outline-none disabled:cursor-default"
        >
          {/* Focus Ring placed outside 3D clipped children for clean visibility */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2 rounded-[22px] ring-2 ring-transparent transition-shadow group-focus-visible:ring-gold"
          />

          {/* Ground Contact Shadow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-5 inset-x-5 h-8 rounded-full opacity-45"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(74, 21, 32, 0.48) 0%, rgba(74, 21, 32, 0.14) 55%, transparent 78%)",
            }}
          />

          {/* Layered Gold-Gilded Page Stack (Right Edge Depth) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-2 -right-2 bottom-2 w-3 rounded-r-md border-y border-r border-gold/55"
            style={{
              background:
                "repeating-linear-gradient(90deg, #F3E8D4 0px, #FFF8EB 1.5px, #D59A48 2.5px, #F3E8D4 3.5px)",
              boxShadow: "4px 6px 14px rgba(74, 21, 32, 0.22)",
            }}
          />

          {/* INSIDE FIRST PAGE (Revealed underneath as the velvet cover opens) */}
          <div className="surface-parchment relative min-h-[540px] w-full overflow-hidden rounded-l-[8px] rounded-r-[18px] border border-gold/50 px-6 py-8 shadow-[0_22px_50px_rgba(74,21,32,0.22)] sm:min-h-[580px] sm:px-8 sm:py-10">
            {/* Inner Page Spine Shadow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-7"
              style={{
                background:
                  "linear-gradient(90deg, rgba(74,21,32,0.22) 0%, rgba(74,21,32,0.06) 55%, transparent 100%)",
              }}
            />
            {/* Inner Golden Frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 rounded-l-[4px] rounded-r-[12px] border border-gold/45"
            />
            <div className="relative flex h-full min-h-[470px] flex-col items-center justify-center text-center sm:min-h-[500px]">
              <p lang="hi" className="font-hi text-sm font-medium text-maroon sm:text-base">
                {WEDDING_CONFIG.sacredGreeting}
              </p>
              <div className="my-3">
                <JainEmblemMedallion variant="maroon" className="h-[4.5rem] w-[4.5rem]" />
              </div>
              <p className={language === "hi" ? "font-hi text-lg font-semibold text-maroon" : "font-display text-xs tracking-[0.24em] uppercase text-gold"}>
                {language === "hi"
                  ? WEDDING_CONFIG.invitationHeading.hi
                  : WEDDING_CONFIG.invitationHeading.en}
              </p>
              <OrnamentalDivider className="my-3 h-5 w-44" />
              <div className="flex flex-col items-center leading-none">
                <span className={language === "hi" ? "font-hi text-2xl font-semibold text-burgundy" : "font-display text-2xl font-semibold tracking-[0.16em] text-burgundy"}>
                  {firstName}
                </span>
                <span aria-hidden="true" className="my-1 text-base text-maroon">
                  ♥
                </span>
                <span className={language === "hi" ? "font-hi text-2xl font-semibold text-burgundy" : "font-display text-2xl font-semibold tracking-[0.16em] text-burgundy"}>
                  {secondName}
                </span>
              </div>
              <p className={`mt-2 text-base font-medium text-gold ${language === "hi" ? "font-hi" : "font-editorial italic"}`}>
                {language === "hi" ? WEDDING_CONFIG.style.hi : WEDDING_CONFIG.style.en}
              </p>
            </div>
          </div>

          {/* 3D ANIMATED FRONT COVER (Hinged along the left spine) */}
          <motion.div
            style={{ transformOrigin: "left center" }}
            animate={
              isOpening && !prefersReducedMotion
                ? { rotateY: -168 }
                : { rotateY: 0 }
            }
            transition={{
              duration: 1.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="book-preserve-3d absolute inset-0"
          >
            {/* FRONT FACE OF VELVET COVER */}
            <div className="book-face surface-velvet-cover relative flex h-full w-full flex-col justify-between overflow-hidden rounded-l-[8px] rounded-r-[18px] border border-saffron/45 px-6 py-7 text-center shadow-[0_24px_60px_rgba(74,21,32,0.42),inset_0_1px_1px_rgba(255,240,194,0.28)] sm:px-8 sm:py-8">
              {/* Embossed Lotus Texture */}
              <div
                aria-hidden="true"
                className="pattern-velvet-emboss pointer-events-none absolute inset-0 opacity-90"
              />

              {/* Subtle Stitched Book Spine Groove on Left */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-5 border-r border-saffron/25"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(28,5,10,0.6) 0%, rgba(113,31,44,0.25) 55%, rgba(255,236,184,0.12) 88%, rgba(28,5,10,0.35) 100%)",
                }}
              />

              {/* Double Antique-Gold Ornamental Cover Borders */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2.5 left-5 rounded-[12px] border border-saffron/55"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 left-[1.625rem] rounded-[8px] border border-saffron/30"
              />

              {/* Subtle Temple Arch Embossed Silhouette on Cover */}
              <svg
                viewBox="0 0 320 440"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 left-5 h-[calc(100%-1.5rem)] w-[calc(100%-2rem)] opacity-35"
                preserveAspectRatio="none"
              >
                <path
                  d="M16 428 V146 C16 86 68 58 124 44 C142 40 153 28 160 18 C167 28 178 40 196 44 C252 58 304 86 304 146 V428"
                  stroke="#E7C37B"
                  strokeWidth="1.2"
                />
              </svg>

              {/* Four Delicate Floral Corners */}
              <FloralCorner
                variant="dark"
                className="pointer-events-none absolute top-2.5 left-5 h-12 w-12 sm:h-14 sm:w-14"
              />
              <FloralCorner
                variant="dark"
                className="pointer-events-none absolute top-2.5 right-2.5 h-12 w-12 scale-x-[-1] sm:h-14 sm:w-14"
              />
              <FloralCorner
                variant="dark"
                className="pointer-events-none absolute bottom-2.5 left-5 h-12 w-12 scale-y-[-1] sm:h-14 sm:w-14"
              />
              <FloralCorner
                variant="dark"
                className="pointer-events-none absolute right-2.5 bottom-2.5 h-12 w-12 scale-[-1] sm:h-14 sm:w-14"
              />

              {/* Top Sacred Invocation */}
              <div className="relative z-10 pl-3 pt-1">
                <p
                  lang="hi"
                  className="font-hi text-[0.8125rem] font-medium tracking-wide text-[#F3D89A]/90 sm:text-sm"
                >
                  {WEDDING_CONFIG.sacredGreeting}
                </p>
              </div>

              {/* Centerpiece Authentic Jain Teen Lok Emblem & Stacked Couple Names */}
              <div className="relative z-10 flex flex-col items-center pl-3">
                <div className="shimmer-gentle mb-3 sm:mb-4">
                  <JainEmblemMedallion
                    variant="gold"
                    className="h-[5.25rem] w-[5.25rem] drop-shadow-[0_4px_12px_rgba(0,0,0,0.35)] sm:h-[5.75rem] sm:w-[5.75rem]"
                  />
                </div>

                {/* Properly Stacked 3-Line Title ordered by family side */}
                <h1 className="flex flex-col items-center justify-center text-center drop-shadow-[0_2px_6px_rgba(0,0,0,0.3)]">
                  <span
                    className={`text-gold-foil leading-tight font-semibold ${
                      language === "hi"
                        ? "font-hi text-[clamp(1.65rem,1.2rem+2vw,2.1rem)]"
                        : "font-display text-[clamp(1.6rem,1.15rem+2vw,2.05rem)] tracking-[0.18em]"
                    }`}
                  >
                    {firstName}
                  </span>
                  <span
                    aria-label="and"
                    className="my-1 inline-flex items-center justify-center text-lg leading-none text-[#E7C37B] sm:text-xl"
                  >
                    ♥
                  </span>
                  <span
                    className={`text-gold-foil leading-tight font-semibold ${
                      language === "hi"
                        ? "font-hi text-[clamp(1.65rem,1.2rem+2vw,2.1rem)]"
                        : "font-display text-[clamp(1.6rem,1.15rem+2vw,2.05rem)] tracking-[0.18em]"
                    }`}
                  >
                    {secondName}
                  </span>
                </h1>

                <p
                  className={`mt-2.5 font-medium text-[#F5DDB0] ${
                    language === "hi"
                      ? "font-hi text-lg sm:text-xl"
                      : "font-editorial text-lg italic sm:text-xl"
                  }`}
                >
                  {language === "hi"
                    ? WEDDING_CONFIG.style.hi
                    : WEDDING_CONFIG.style.en}
                </p>

                <OrnamentalDivider
                  variant="dark"
                  className="my-3 h-5 w-44 sm:my-3.5 sm:w-48"
                />

                <p
                  className={`prose-pretty max-w-[26ch] text-[0.95rem] leading-relaxed text-[#F8E7C9]/90 sm:text-base ${
                    language === "hi" ? "font-hi" : "font-serif italic"
                  }`}
                >
                  {language === "hi"
                    ? WEDDING_CONFIG.tagline.hi
                    : WEDDING_CONFIG.tagline.en}
                </p>
              </div>

              {/* Interactive Golden Seal Call-to-Action */}
              <div className="relative z-10 flex flex-col items-center pl-3 pb-1">
                <div className="inline-flex items-center justify-center gap-2 rounded-full border border-saffron/60 bg-burgundy/80 px-6 py-2.5 shadow-[0_6px_20px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,238,195,0.28)] transition-transform duration-300 group-hover:scale-[1.03] group-hover:border-[#F1D79B]">
                  <Sparkles className="h-3.5 w-3.5 text-saffron" aria-hidden="true" />
                  <span
                    className={
                      language === "hi"
                        ? "font-hi-ui text-sm font-medium text-[#F7DFAA]"
                        : "font-display text-xs font-semibold tracking-[0.18em] uppercase text-[#F7DFAA]"
                    }
                  >
                    {language === "hi"
                      ? UI_COPY.book.tapToOpen.hi
                      : UI_COPY.book.tapToOpen.en}
                  </span>
                </div>
              </div>
            </div>

            {/* BACK FACE OF FRONT COVER (Visible inside as it rotates open) */}
            <div
              aria-hidden="true"
              className="book-face-back surface-velvet-inside absolute inset-0 flex items-center justify-center overflow-hidden rounded-r-[8px] rounded-l-[18px] border border-saffron/35 p-6 shadow-inner"
            >
              <div className="pattern-velvet-emboss absolute inset-0 opacity-75" />
              <div className="flex h-full w-full flex-col items-center justify-center rounded-[10px] border border-saffron/30 p-6 text-center">
                <JainEmblemMedallion variant="gold" className="h-18 w-18 opacity-80" />
                <p lang="hi" className="font-hi mt-3 text-sm text-[#E7C37B]/85">
                  {WEDDING_CONFIG.closingGreeting}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.button>
      </div>
    </section>
  );
}
