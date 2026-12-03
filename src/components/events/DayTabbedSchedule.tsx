"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  CalendarDays,
  CalendarPlus,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Navigation,
} from "lucide-react";
import { EVENT_DATE_META, getSideBadgeMeta } from "@/config/events";
import { UI_COPY } from "@/config/translations";
import { downloadSingleEventIcs } from "@/lib/calendar";
import type { GuestSide, LanguageMode, WeddingEvent } from "@/types/wedding";

interface DayTabbedScheduleProps {
  events: WeddingEvent[];
  language: LanguageMode;
  guestSide: GuestSide;
}

interface DayGroup {
  date: string;
  items: WeddingEvent[];
}

function groupByDate(events: WeddingEvent[]): DayGroup[] {
  const map = new Map<string, WeddingEvent[]>();
  for (const event of events) {
    const existing = map.get(event.date);
    if (existing) {
      existing.push(event);
    } else {
      map.set(event.date, [event]);
    }
  }
  return Array.from(map.entries()).map(([date, items]) => ({ date, items }));
}

function shortDateLabel(isoDate: string, language: LanguageMode): { primary: string; sub: string } {
  const meta = EVENT_DATE_META[isoDate];
  const dayNum = isoDate.slice(8, 10);
  if (language === "hi") {
    return {
      primary: `${dayNum} जन`,
      sub: meta?.hiDay ?? "",
    };
  }
  return {
    primary: `${dayNum} Jan`,
    sub: meta ? meta.enDay.slice(0, 3) : "",
  };
}

/**
 * Option 2: Unified Day-Tabbed Illustrated Schedule.
 * Zero content duplication, instant scanability for every age group,
 * direct Google Maps & Add to Calendar actions on every illustrated card.
 */
export function DayTabbedSchedule({
  events,
  language,
  guestSide,
}: DayTabbedScheduleProps) {
  const prefersReducedMotion = useReducedMotion();
  const dayGroups = useMemo(() => groupByDate(events), [events]);
  const [activeDayIndex, setActiveDayIndex] = useState(0);

  if (dayGroups.length === 0) {
    return null;
  }

  const safeIndex = Math.max(0, Math.min(activeDayIndex, dayGroups.length - 1));
  const activeGroup = dayGroups[safeIndex];
  const activeMeta = EVENT_DATE_META[activeGroup.date];
  const hasPrevDay = safeIndex > 0;
  const hasNextDay = safeIndex < dayGroups.length - 1;

  return (
    <div className="mt-6 w-full">
      {/* Day Selector Tabs */}
      <div
        role="tablist"
        aria-label="Select wedding celebration date"
        className="flex flex-wrap items-center justify-center gap-2"
      >
        {dayGroups.map((group, index) => {
          const isSelected = index === safeIndex;
          const { primary, sub } = shortDateLabel(group.date, language);

          return (
            <button
              key={group.date}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveDayIndex(index)}
              className={`group flex min-w-[4.75rem] flex-col items-center rounded-2xl border px-3.5 py-2 transition-all sm:min-w-[5.5rem] sm:px-4 sm:py-2.5 ${
                isSelected
                  ? "border-maroon bg-maroon text-ivory shadow-[0_8px_22px_rgba(113,31,44,0.22)]"
                  : "border-gold/45 bg-ivory/92 text-burgundy hover:border-maroon/65 hover:bg-parchment/80"
              }`}
            >
              <span
                className={`text-sm font-semibold sm:text-[0.95rem] ${
                  language === "hi" ? "font-hi" : "font-display tracking-wide"
                }`}
              >
                {primary}
              </span>
              <span
                className={`text-[0.7rem] ${
                  language === "hi" ? "font-hi-ui" : "font-serif tracking-wider uppercase"
                } ${isSelected ? "text-[#F1D79B]" : "text-ink-muted"}`}
              >
                {sub}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Day Full Date Banner */}
      <div className="mt-5 flex items-center justify-center gap-2 text-center">
        <CalendarDays className="h-4 w-4 text-gold" aria-hidden="true" />
        <h3
          className={
            language === "hi"
              ? "font-hi text-base font-semibold text-maroon sm:text-lg"
              : "font-display text-sm font-semibold tracking-[0.16em] uppercase text-burgundy sm:text-base"
          }
        >
          {activeMeta
            ? language === "hi"
              ? `${activeMeta.hiDay}, ${activeMeta.hiDate}`
              : `${activeMeta.enDay}, ${activeMeta.enDate}`
            : activeGroup.date}
        </h3>
      </div>

      {/* Illustrated Event Cards Stack for the Active Day */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeGroup.date}
          role="tabpanel"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.15 : 0.28 }}
          className="mt-4 space-y-4"
        >
          {activeGroup.items.map((event) => {
            const sideBadge = getSideBadgeMeta(event.side);
            const categoryMeta = UI_COPY.events.categories[event.category];
            const timeDisplay = event.startTime
              ? event.endTime
                ? `${event.startTime} – ${event.endTime}`
                : event.startTime
              : language === "hi"
                ? UI_COPY.events.timeTba.hi
                : UI_COPY.events.timeTba.en;

            return (
              <article
                key={event.id}
                className="surface-parchment overflow-hidden rounded-[22px] border border-gold/45 shadow-[0_10px_30px_rgba(74,21,32,0.08)] sm:flex"
              >
                {/* Illustrated Visual Thumbnail */}
                {event.image && (
                  <div className="relative h-44 w-full shrink-0 overflow-hidden bg-ivory sm:h-auto sm:w-52 md:w-60">
                    <Image
                      src={event.image}
                      alt={event.title}
                      fill
                      sizes="(max-width: 640px) 92vw, 240px"
                      className="object-cover object-top"
                    />
                  </div>
                )}

                {/* Event Content */}
                <div className="flex flex-1 flex-col justify-between p-5 text-left sm:p-6">
                  <div>
                    {/* Time + Category + Family Side Meta Row */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/55 bg-ivory px-3 py-0.5 text-xs font-semibold text-burgundy">
                        <Clock className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                        <span>{timeDisplay}</span>
                      </span>
                      <span className="rounded-full border border-gold/40 bg-ivory/80 px-2.5 py-0.5 text-[0.7rem] font-semibold tracking-wider uppercase text-gold">
                        {language === "hi" ? categoryMeta.hi : categoryMeta.en}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[0.7rem] font-medium ${sideBadge.tone}`}
                      >
                        {language === "hi" ? sideBadge.hi : sideBadge.en}
                      </span>
                    </div>

                    {/* Event Title */}
                    <h4
                      className={`mt-2.5 text-lg font-semibold text-burgundy sm:text-xl ${
                        language === "hi" ? "font-hi" : "font-editorial"
                      }`}
                    >
                      {language === "hi" && event.titleHindi
                        ? event.titleHindi
                        : event.title}
                    </h4>

                    {/* Venue */}
                    {event.venue && (
                      <p className="mt-1.5 flex items-start gap-1.5 font-serif text-xs text-ink-muted sm:text-sm">
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                        <span>{event.venue}</span>
                      </p>
                    )}

                    {/* Description */}
                    {(event.description || event.descriptionHindi) && (
                      <p
                        className={`prose-pretty mt-2.5 leading-relaxed text-ink ${
                          language === "hi"
                            ? "font-hi text-xs sm:text-sm"
                            : "font-serif text-sm sm:text-[0.95rem]"
                        }`}
                      >
                        {language === "hi" && event.descriptionHindi
                          ? event.descriptionHindi
                          : event.description}
                      </p>
                    )}
                  </div>

                  {/* Direct Action Buttons */}
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {event.calendarEnabled !== false && (
                      <button
                        type="button"
                        onClick={() => downloadSingleEventIcs(event, guestSide)}
                        className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-gold/60 bg-maroon px-3.5 py-1.5 text-xs font-medium text-ivory transition-colors hover:bg-burgundy"
                      >
                        <CalendarPlus className="h-3.5 w-3.5 text-[#F1D79B]" aria-hidden="true" />
                        <span className={language === "hi" ? "font-hi-ui" : "font-serif tracking-wide"}>
                          {language === "hi"
                            ? UI_COPY.events.addToCalendar.hi
                            : UI_COPY.events.addToCalendar.en}
                        </span>
                      </button>
                    )}

                    {event.mapsUrl && (
                      <a
                        href={event.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-gold/55 bg-ivory px-3.5 py-1.5 text-xs font-medium text-burgundy transition-colors hover:border-maroon hover:bg-parchment"
                      >
                        <Navigation className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                        <span className={language === "hi" ? "font-hi-ui" : "font-serif tracking-wide"}>
                          {language === "hi"
                            ? UI_COPY.events.openMaps.hi
                            : UI_COPY.events.openMaps.en}
                        </span>
                      </a>
                    )}

                    {event.performer?.instagramUrl && (
                      <a
                        href={event.performer.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-gold/50 bg-ivory px-3.5 py-1.5 text-xs font-medium text-maroon transition-colors hover:border-maroon hover:bg-parchment"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-3.5 w-3.5 text-gold"
                          aria-hidden="true"
                        >
                          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                        </svg>
                        <span>
                          {event.performer.instagramHandle || event.performer.name}
                        </span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* Subtle Previous Day / Next Day Footer Controls (Non-Looping) */}
      {dayGroups.length > 1 && (
        <div className="mt-5 flex items-center justify-between gap-3">
          {hasPrevDay ? (
            <button
              type="button"
              onClick={() => setActiveDayIndex(safeIndex - 1)}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-gold/50 bg-ivory/90 px-4 py-1.5 text-xs font-medium text-burgundy transition-colors hover:border-maroon hover:text-maroon"
            >
              <ChevronLeft className="h-4 w-4 text-gold" aria-hidden="true" />
              <span className={language === "hi" ? "font-hi-ui" : "font-serif tracking-wide"}>
                {shortDateLabel(dayGroups[safeIndex - 1].date, language).primary}
              </span>
            </button>
          ) : (
            <span />
          )}

          {hasNextDay ? (
            <button
              type="button"
              onClick={() => setActiveDayIndex(safeIndex + 1)}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-gold/50 bg-ivory/90 px-4 py-1.5 text-xs font-medium text-burgundy transition-colors hover:border-maroon hover:text-maroon"
            >
              <span className={language === "hi" ? "font-hi-ui" : "font-serif tracking-wide"}>
                {shortDateLabel(dayGroups[safeIndex + 1].date, language).primary}
              </span>
              <ChevronRight className="h-4 w-4 text-gold" aria-hidden="true" />
            </button>
          ) : (
            <span />
          )}
        </div>
      )}
    </div>
  );
}
