"use client";

import { useEffect, useState } from "react";
import {
  CalendarDays,
  CalendarPlus,
  ChevronDown,
  Clock,
  MapPin,
  Navigation,
} from "lucide-react";
import { EVENT_DATE_META, getSideBadgeMeta } from "@/config/events";
import { UI_COPY } from "@/config/translations";
import { downloadSingleEventIcs } from "@/lib/calendar";
import type { LanguageMode, WeddingEvent } from "@/types/wedding";

interface EventTimelineProps {
  events: WeddingEvent[];
  language: LanguageMode;
  highlightedEventId: string | null;
}

interface DateGroup {
  date: string;
  items: WeddingEvent[];
}

function groupEventsByDate(events: WeddingEvent[]): DateGroup[] {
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

export function EventTimeline({
  events,
  language,
  highlightedEventId,
}: EventTimelineProps) {
  const [openIds, setOpenIds] = useState<Set<string>>(
    () => new Set(events.length > 0 ? [events[0].id] : [])
  );

  // Scroll smoothly to the event selected from the 3D carousel
  useEffect(() => {
    if (!highlightedEventId) return;
    const element = document.getElementById(`timeline-event-${highlightedEventId}`);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [highlightedEventId]);

  const dateGroups = groupEventsByDate(events);

  const toggleId = (id: string, isOpen: boolean) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (isOpen) next.add(id);
      else next.delete(id);
      return next;
    });
  };

  return (
    <div className="mt-10 w-full">
      <div className="mb-6 text-center">
        <h3 className={language === "hi" ? "font-hi text-xl font-semibold text-burgundy sm:text-2xl" : "font-editorial text-xl font-semibold text-burgundy sm:text-2xl"}>
          {language === "hi"
            ? UI_COPY.events.timelineHeading.hi
            : UI_COPY.events.timelineHeading.en}
        </h3>
      </div>

      {/* Chronological Timeline grouped by Date */}
      <div className="relative space-y-8">
        {/* Vertical Golden Spine Line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-4 bottom-4 left-4 w-0.5 bg-gradient-to-b from-gold/25 via-gold/65 to-gold/25 sm:left-6"
        />

        {dateGroups.map((group) => {
          const meta = EVENT_DATE_META[group.date];

          return (
            <div key={group.date} className="relative pl-10 sm:pl-14">
              {/* Date Milestone Node */}
              <span
                aria-hidden="true"
                className="absolute top-1 left-2 flex h-5 w-5 items-center justify-center rounded-full border-2 border-gold bg-maroon shadow-xs sm:left-4"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#F1D79B]" />
              </span>

              {/* Date Heading Pill */}
              <div className="mb-3 inline-flex flex-wrap items-center gap-2 rounded-full border border-gold/45 bg-parchment/90 px-4 py-1 text-xs font-semibold text-burgundy sm:text-sm">
                <CalendarDays className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                {language === "hi" && meta ? (
                  <span lang="hi" className="font-hi text-xs font-semibold text-maroon sm:text-sm">
                    {meta.hiDate} · {meta.hiDay}
                  </span>
                ) : (
                  <span className="font-display tracking-wider">
                    {meta ? `${meta.enDate} · ${meta.enDay}` : group.date}
                  </span>
                )}
              </div>

              {/* Event Cards for this Date */}
              <div className="space-y-3">
                {group.items.map((event) => {
                  const isHighlighted = highlightedEventId === event.id;
                  const isOpen = openIds.has(event.id) || isHighlighted;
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
                    <details
                      key={event.id}
                      id={`timeline-event-${event.id}`}
                      open={isOpen}
                      onToggle={(e) => toggleId(event.id, e.currentTarget.open)}
                      className={`temple-details group rounded-2xl border bg-ivory/94 shadow-[0_6px_22px_rgba(74,21,32,0.06)] transition-all ${
                        isHighlighted
                          ? "border-maroon ring-2 ring-gold/55"
                          : "border-gold/40 hover:border-gold/75"
                      }`}
                    >
                      <summary className="flex cursor-pointer items-start justify-between gap-3 p-4 sm:p-5">
                        <div className="min-w-0 flex-1 text-left">
                          {/* Top Meta Row */}
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center gap-1 rounded-full bg-parchment px-2.5 py-0.5 text-xs font-medium text-burgundy">
                              <Clock className="h-3 w-3 text-gold" aria-hidden="true" />
                              <span className={event.startTime ? "" : "italic text-ink-muted"}>
                                {timeDisplay}
                              </span>
                            </span>
                            <span className="rounded-full border border-gold/40 bg-ivory px-2.5 py-0.5 text-[0.7rem] font-semibold tracking-wider uppercase text-gold">
                              {language === "hi" ? categoryMeta.hi : categoryMeta.en}
                            </span>
                            <span
                              className={`rounded-full border px-2.5 py-0.5 text-[0.7rem] font-medium ${sideBadge.tone}`}
                            >
                              {language === "hi" ? sideBadge.hi : sideBadge.en}
                            </span>
                          </div>

                          {/* Title */}
                          <span className={`mt-2 block text-base font-semibold text-burgundy sm:text-lg ${language === "hi" ? "font-hi" : "font-editorial"}`}>
                            {language === "hi" && event.titleHindi
                              ? event.titleHindi
                              : event.title}
                          </span>

                          {/* Venue */}
                          {event.venue && (
                            <span className="mt-1.5 flex items-start gap-1.5 font-serif text-xs text-ink-muted sm:text-sm">
                              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                              <span>{event.venue}</span>
                            </span>
                          )}
                        </div>

                        <ChevronDown
                          className="mt-1 h-4 w-4 shrink-0 text-gold transition-transform duration-200 group-open:rotate-180"
                          aria-hidden="true"
                        />
                      </summary>

                      {/* Expanded Event Details + Actions */}
                      <div className="border-t border-gold/25 px-4 pt-3.5 pb-4.5 text-left sm:px-5 sm:pb-5">
                        {language === "hi" && event.descriptionHindi ? (
                          <p lang="hi" className="font-hi prose-pretty text-sm text-ink sm:text-base">
                            {event.descriptionHindi}
                          </p>
                        ) : (
                          event.description && (
                            <p className="font-serif prose-pretty text-sm leading-relaxed text-ink sm:text-base">
                              {event.description}
                            </p>
                          )
                        )}

                        {/* Action Buttons */}
                        <div className="mt-4 flex flex-wrap items-center gap-2.5">
                          {event.calendarEnabled !== false && (
                            <button
                              type="button"
                              onClick={() => downloadSingleEventIcs(event)}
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
                              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-gold/50 bg-parchment/80 px-3.5 py-1.5 text-xs font-medium text-burgundy transition-colors hover:border-gold hover:bg-parchment"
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
                    </details>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
