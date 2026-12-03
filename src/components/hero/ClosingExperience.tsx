"use client";

import Image from "next/image";
import { ArrowUp, BookOpen } from "lucide-react";
import parshwanathImage from "../../../public/images/temple/parshwanath-bhagwan.jpg";
import { UI_COPY } from "@/config/translations";
import { getOrderedCouple, WEDDING_CONFIG } from "@/config/wedding";
import type { GuestSide, LanguageMode } from "@/types/wedding";
import { BilingualCopy } from "@/components/shared/BilingualCopy";
import {
  AhimsaSymbol,
  FloralCorner,
  OrnamentalDivider,
} from "@/components/shared/TempleOrnaments";

interface ClosingExperienceProps {
  language: LanguageMode;
  guestSide: GuestSide;
  onReplayBook: () => void;
}

const CLOSING_BLESSING = {
  en: "With the blessings of Jinendra Bhagwan and the love of our families, we begin this sacred journey together.",
  hi: "जिनेंद्र भगवान के आशीर्वाद एवं परिवारजनों के स्नेह से हम अपने जीवन की इस पावन यात्रा का शुभारंभ कर रहे हैं।",
};

/**
 * Reverent Digambar Jain Parshwanath Sanctum (strictly static sacred imagery)
 * followed by the temple-inspired Closing Blessing Experience (Section 18).
 */
export function ClosingExperience({
  language,
  guestSide,
  onReplayBook,
}: ClosingExperienceProps) {
  const ordered = getOrderedCouple(guestSide);
  return (
    <footer
      id="sacred-sanctum"
      aria-label="Sacred Jain Devotion and Closing Blessing"
      className="relative mx-auto w-full max-w-4xl space-y-10 px-3 pt-8 pb-28 sm:px-6 sm:pb-32"
    >
      {/* Part 1: Reverent Static Bhagwan Shri Parshwanath Devotion Sanctum */}
      <div className="relative overflow-hidden rounded-[24px] border border-gold/45 bg-ivory/94 px-5 py-9 text-center shadow-[0_18px_50px_rgba(74,21,32,0.09)] sm:px-10 sm:py-12">
        <FloralCorner className="pointer-events-none absolute top-2.5 left-2.5 h-12 w-12 opacity-75" />
        <FloralCorner className="pointer-events-none absolute top-2.5 right-2.5 h-12 w-12 scale-x-[-1] opacity-75" />
        <FloralCorner className="pointer-events-none absolute bottom-2.5 left-2.5 h-12 w-12 scale-y-[-1] opacity-75" />
        <FloralCorner className="pointer-events-none absolute right-2.5 bottom-2.5 h-12 w-12 scale-[-1] opacity-75" />

        <div className="relative z-10 flex flex-col items-center">
          <p lang="hi" className="font-hi text-base font-semibold text-maroon sm:text-lg">
            {WEDDING_CONFIG.sacredGreeting}
          </p>

          <BilingualCopy
            text={UI_COPY.sanctum.heading}
            mode={language}
            primary="en"
            className="mt-2"
            enClassName="font-editorial heading-balance text-2xl font-semibold text-burgundy sm:text-3xl"
            hiClassName="font-hi text-lg font-medium text-maroon mt-1"
          />

          <OrnamentalDivider className="my-4 h-6 w-52" />

          {/* Strictly static, dignified frame for Bhagwan Shri Parshwanath */}
          <figure className="mx-auto mt-2 w-full max-w-[290px] sm:max-w-[320px]">
            <div className="overflow-hidden rounded-2xl border-2 border-gold/55 bg-parchment p-2 shadow-[0_12px_32px_rgba(74,21,32,0.14)]">
              <div className="relative aspect-square w-full overflow-hidden rounded-xl">
                <Image
                  src={parshwanathImage}
                  alt="Reverent traditional fine-art depiction of Digambar Jain Bhagwan Shri Parshwanath in peaceful padmasana meditation beneath the seven-headed serpent hood"
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 290px, 320px"
                  className="object-cover"
                />
              </div>
            </div>
            <figcaption className="mt-3">
              <BilingualCopy
                text={UI_COPY.sanctum.parshwanathLabel}
                mode={language}
                primary="hi"
                hiClassName="font-hi text-base font-semibold text-maroon"
                enClassName="font-display text-xs tracking-[0.18em] uppercase text-gold mt-0.5"
              />
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Part 2: Temple-Inspired Closing Experience (Section 18) */}
      <div className="surface-parchment relative overflow-hidden rounded-[26px] border-2 border-gold/50 shadow-[0_22px_60px_rgba(74,21,32,0.12)]">
        {/* Top Kundalpur Temple Silhouette Panorama */}
        <div className="relative aspect-[16/8] w-full overflow-hidden bg-ivory">
          <Image
            src="/images/temple/kundalpur-backdrop.jpg"
            alt="Kundalpur-inspired Jain temple shikhars in warm ivory and antique gold watercolor"
            fill
            loading="lazy"
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24"
            style={{
              background:
                "linear-gradient(180deg, transparent 0%, rgba(243,232,212,0.96) 100%)",
            }}
          />
        </div>

        <FloralCorner className="pointer-events-none absolute bottom-3 left-3 h-12 w-12 scale-y-[-1] opacity-80" />
        <FloralCorner className="pointer-events-none absolute right-3 bottom-3 h-12 w-12 scale-[-1] opacity-80" />

        <div className="relative z-10 flex flex-col items-center px-6 pt-2 pb-10 text-center sm:px-12 sm:pb-12">
          {/* Blended Couple Cameo Medallion */}
          <div className="relative -mt-10 h-32 w-32 overflow-hidden sm:-mt-12 sm:h-36 sm:w-36">
            <Image
              src={WEDDING_CONFIG.coupleAssets.emblem}
              alt="Custom miniature illustration of Chirag and Anshu"
              fill
              loading="lazy"
              sizes="144px"
              className="object-contain mix-blend-multiply"
            />
          </div>

          <blockquote className="mt-3 max-w-[54ch]">
            <BilingualCopy
              text={CLOSING_BLESSING}
              mode={language}
              primary="en"
              enClassName="font-editorial prose-pretty text-lg italic leading-relaxed text-burgundy sm:text-xl"
              hiClassName="font-hi prose-pretty text-base leading-relaxed text-maroon mt-2.5 sm:text-lg"
            />
          </blockquote>

          <OrnamentalDivider className="my-5 h-5 w-52" />

          <p className="flex flex-col items-center justify-center font-semibold text-burgundy sm:flex-row sm:gap-3">
            <span
              className={
                language === "hi"
                  ? "font-hi text-2xl sm:text-3xl"
                  : "font-display text-2xl tracking-[0.16em] sm:text-3xl"
              }
            >
              {language === "hi"
                ? ordered.first.hi
                : ordered.first.en.toUpperCase()}
            </span>
            <span aria-label="and" className="my-0.5 text-lg leading-none text-maroon sm:my-0">
              ♥
            </span>
            <span
              className={
                language === "hi"
                  ? "font-hi text-2xl sm:text-3xl"
                  : "font-display text-2xl tracking-[0.16em] sm:text-3xl"
              }
            >
              {language === "hi"
                ? ordered.second.hi
                : ordered.second.en.toUpperCase()}
            </span>
          </p>

          <p className="mt-1.5 font-serif text-sm tracking-[0.14em] uppercase text-ink-muted">
            {WEDDING_CONFIG.dates.mainWedding.en} · {WEDDING_CONFIG.locations.mainWedding.shortEn}
          </p>

          <div className="mt-4 flex items-center gap-2.5">
            <AhimsaSymbol className="h-9 w-9" />
            <p lang="hi" className="font-hi text-xl font-semibold text-maroon">
              {WEDDING_CONFIG.closingGreeting}
            </p>
          </div>

          {/* Return to Beginning + Close Book Cover Actions */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#invitation-hero"
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-gold/65 bg-maroon px-5 py-2 text-sm font-medium text-ivory shadow-sm transition-colors hover:bg-burgundy"
            >
              <ArrowUp className="h-4 w-4 text-[#F1D79B]" aria-hidden="true" />
              <span className={language === "hi" ? "font-hi-ui" : "font-serif tracking-wide"}>
                {language === "hi" ? "आरंभ पर लौटें" : "Return to Beginning"}
              </span>
            </a>

            <button
              type="button"
              onClick={onReplayBook}
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-gold/55 bg-ivory px-5 py-2 text-sm font-medium text-burgundy transition-colors hover:border-maroon hover:text-maroon"
            >
              <BookOpen className="h-4 w-4 text-gold" aria-hidden="true" />
              <span className={language === "hi" ? "font-hi-ui" : "font-serif tracking-wide"}>
                {language === "hi"
                  ? UI_COPY.book.replayBook.hi
                  : UI_COPY.book.replayBook.en}
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
