"use client";

import { useMemo } from "react";
import { Users } from "lucide-react";
import { filterEventsByGuestSide, WEDDING_EVENTS } from "@/config/events";
import { UI_COPY } from "@/config/translations";
import { WEDDING_CONFIG } from "@/config/wedding";
import type {
  GroomInviteTier,
  GuestSide,
  LanguageMode,
} from "@/types/wedding";
import { BilingualCopy } from "@/components/shared/BilingualCopy";
import { OrnamentalDivider } from "@/components/shared/TempleOrnaments";
import { DayTabbedSchedule } from "@/components/events/DayTabbedSchedule";
import { VenuesAndTravelSection } from "@/components/venues/VenuesAndTravelSection";

interface WeddingEventsSectionProps {
  language: LanguageMode;
  guestSide: GuestSide;
  groomTier: GroomInviteTier;
  hideSideSwitcher?: boolean;
  onOpenSideSelector: () => void;
}

export function WeddingEventsSection({
  language,
  guestSide,
  groomTier,
  hideSideSwitcher = false,
  onOpenSideSelector,
}: WeddingEventsSectionProps) {
  const visibleEvents = useMemo(
    () => filterEventsByGuestSide(WEDDING_EVENTS, guestSide, groomTier),
    [guestSide, groomTier]
  );

  const activeSideCopy = UI_COPY.guestSelection.sides[guestSide];
  const activeSideDescription =
    guestSide === "groom" && groomTier === "main"
      ? UI_COPY.guestSelection.groomMainDescription
      : activeSideCopy.description;

  return (
    <>
      <section
        id="events"
        aria-labelledby="events-heading"
        className="relative mx-auto w-full max-w-4xl px-3 py-10 sm:px-6 sm:py-14"
      >
        {/* Section Header */}
        <div className="text-center">
          <p className="font-display text-xs font-semibold tracking-[0.24em] uppercase text-gold">
            {language === "hi"
              ? UI_COPY.events.eyebrow.hi
              : UI_COPY.events.eyebrow.en}
          </p>

          <h2 id="events-heading" className="mt-1.5">
            <BilingualCopy
              text={UI_COPY.events.heading}
              mode={language}
              enClassName="font-editorial heading-balance text-2xl font-semibold text-burgundy sm:text-3xl"
              hiClassName="font-hi text-xl font-semibold text-burgundy sm:text-2xl"
            />
          </h2>

          <OrnamentalDivider className="mx-auto my-3.5 h-5 w-52" />
        </div>

        {/* Active Family Personalization Strip */}
        <div className="mx-auto mt-3 flex flex-col items-center justify-between gap-3 rounded-2xl border border-gold/45 bg-ivory/90 px-4 py-3.5 shadow-[0_6px_22px_rgba(74,21,32,0.06)] sm:flex-row sm:px-5">
          <div className="flex items-center gap-3 text-left">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-parchment text-maroon">
              <Users className="h-4 w-4 text-gold" aria-hidden="true" />
            </span>
            <div>
              <p
                className={
                  language === "hi"
                    ? "font-hi text-sm font-semibold text-burgundy"
                    : "font-display text-xs font-semibold tracking-[0.14em] uppercase text-burgundy"
                }
              >
                {language === "hi"
                  ? activeSideCopy.title.hi
                  : activeSideCopy.title.en}
              </p>
              <p
                className={
                  language === "hi"
                    ? "font-hi text-xs text-ink-muted"
                    : "font-serif text-xs text-ink-muted sm:text-sm"
                }
              >
                {language === "hi"
                  ? activeSideDescription.hi
                  : activeSideDescription.en}
              </p>
            </div>
          </div>

          {!hideSideSwitcher && (
            <button
              type="button"
              onClick={onOpenSideSelector}
              className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border border-gold/55 bg-parchment/85 px-4 py-1.5 text-xs font-medium text-maroon transition-colors hover:border-maroon hover:bg-maroon hover:text-ivory"
            >
              <span className={language === "hi" ? "font-hi-ui" : "font-serif tracking-wide"}>
                {language === "hi"
                  ? UI_COPY.events.changeSide.hi
                  : UI_COPY.events.changeSide.en}
              </span>
            </button>
          )}
        </div>

        {/* Option 2: Unified Day-Tabbed Illustrated Schedule */}
        <DayTabbedSchedule
          key={`${guestSide}-${groomTier}`}
          events={visibleEvents}
          language={language}
          guestSide={guestSide}
        />

        {/* Official Chakravarti Vivah Dining Tradition Note from Card */}
        <div className="mx-auto mt-7 max-w-2xl rounded-2xl border border-gold/40 bg-parchment/70 px-5 py-3.5 text-center">
          <p
            className={
              language === "hi"
                ? "font-hi text-xs font-medium text-maroon sm:text-sm"
                : "font-serif text-xs italic text-burgundy sm:text-sm"
            }
          >
            {language === "hi"
              ? WEDDING_CONFIG.diningTraditionNote.hi
              : WEDDING_CONFIG.diningTraditionNote.en}
          </p>
        </div>
      </section>

      {/* Sacred Venues & Pilgrimage directly below the Day-Tabbed Schedule */}
      <VenuesAndTravelSection language={language} guestSide={guestSide} />
    </>
  );
}
