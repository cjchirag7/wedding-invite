"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Sparkles,
} from "lucide-react";
import {
  EVENT_DATE_META,
  getSideBadgeMeta,
} from "@/config/events";
import { UI_COPY } from "@/config/translations";
import type { LanguageMode, WeddingEvent } from "@/types/wedding";

interface EventCarousel3DProps {
  events: WeddingEvent[];
  language: LanguageMode;
  onViewDetails: (eventId: string) => void;
}

export function EventCarousel3D({
  events,
  language,
  onViewDetails,
}: EventCarousel3DProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  // Clamp index cleanly whenever guest-side filter changes the visible events list
  const safeIndex = events.length > 0 ? Math.min(activeIndex, events.length - 1) : 0;

  if (events.length === 0) {
    return null;
  }

  const goTo = (next: number) => {
    const wrapped = (next + events.length) % events.length;
    setActiveIndex(wrapped);
  };

  return (
    <div className="relative w-full">
      {/* 3D Perspective Stage showing center card + peeking neighbors */}
      <div
        className="relative mx-auto flex min-h-[460px] w-full max-w-4xl items-center justify-center overflow-x-clip px-2 py-4 sm:min-h-[490px]"
        style={{ perspective: "1400px" }}
      >
        {events.map((event, index) => {
          let offset = index - safeIndex;
          // Wrap neighbor positions smoothly for circular carousel feel
          if (events.length > 2) {
            if (offset > events.length / 2) offset -= events.length;
            if (offset < -events.length / 2) offset += events.length;
          }

          const isVisible = Math.abs(offset) <= 1;
          if (!isVisible) return null;

          const isCenter = offset === 0;
          const dateMeta = EVENT_DATE_META[event.date];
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
            <motion.article
              key={event.id}
              drag={isCenter && !prefersReducedMotion ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.22}
              onDragEnd={(_, info) => {
                if (info.offset.x < -50) goTo(safeIndex + 1);
                else if (info.offset.x > 50) goTo(safeIndex - 1);
              }}
              onClick={() => {
                if (!isCenter) goTo(index);
              }}
              animate={
                prefersReducedMotion
                  ? {
                      x: `${offset * 84}%`,
                      scale: isCenter ? 1 : 0.88,
                      opacity: isCenter ? 1 : 0.45,
                      zIndex: isCenter ? 20 : 10,
                    }
                  : {
                      x: `${offset * 78}%`,
                      scale: isCenter ? 1 : 0.86,
                      rotateY: offset * -16,
                      opacity: isCenter ? 1 : 0.52,
                      zIndex: isCenter ? 20 : 10,
                    }
              }
              transition={{
                duration: prefersReducedMotion ? 0.2 : 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`surface-parchment absolute w-[min(86vw,348px)] overflow-hidden rounded-[22px] border shadow-[0_20px_50px_rgba(74,21,32,0.16)] sm:w-[376px] ${
                isCenter
                  ? "cursor-grab border-gold/65 active:cursor-grabbing"
                  : "cursor-pointer border-gold/35"
              }`}
              aria-hidden={!isCenter}
            >
              {/* Event Illustration Header */}
              <div className="relative h-44 w-full overflow-hidden bg-ivory sm:h-48">
                {event.image && (
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    sizes="(max-width: 640px) 86vw, 376px"
                    className="object-cover object-top"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#F3E8D4] via-[#F3E8D4]/50 to-transparent"
                />
                {/* Category & Side Pills */}
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                  <span className="rounded-full border border-gold/55 bg-ivory/92 px-2.5 py-0.5 text-[0.7rem] font-semibold tracking-wider uppercase text-burgundy backdrop-blur-xs">
                    {language === "hi" ? categoryMeta.hi : categoryMeta.en}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[0.7rem] font-medium backdrop-blur-xs bg-ivory/90 ${sideBadge.tone}`}
                  >
                    {language === "hi" ? sideBadge.hi : sideBadge.en}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-col px-5 pt-2 pb-5 text-left">
                {/* Date & Day */}
                <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-gold">
                  <CalendarDays className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {dateMeta
                      ? language === "hi"
                        ? `${dateMeta.hiDate} · ${dateMeta.hiDay}`
                        : `${dateMeta.enDate} · ${dateMeta.enDay}`
                      : event.date}
                  </span>
                </div>

                {/* Title in Selected Language */}
                <h3 className={`mt-2 text-lg leading-snug font-semibold text-burgundy ${language === "hi" ? "font-hi" : "font-editorial"}`}>
                  {language === "hi" && event.titleHindi
                    ? event.titleHindi
                    : event.title}
                </h3>

                {/* Time & Venue */}
                <div className="mt-3 space-y-1.5 text-xs text-ink-muted sm:text-[0.8125rem]">
                  <p className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                    <span className={event.startTime ? "font-medium text-ink" : "italic"}>
                      {timeDisplay}
                    </span>
                  </p>
                  {event.venue && (
                    <p className="flex items-start gap-1.5">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                      <span className="line-clamp-2">{event.venue}</span>
                    </p>
                  )}
                </div>

                {/* Short Description */}
                {(event.description || event.descriptionHindi) && (
                  <p className="mt-3 line-clamp-2 font-serif text-sm leading-relaxed text-ink-muted">
                    {language === "hi" && event.descriptionHindi
                      ? event.descriptionHindi
                      : event.description}
                  </p>
                )}

                {event.performer?.instagramUrl && (
                  <a
                    href={event.performer.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={isCenter ? 0 : -1}
                    onClick={(e) => e.stopPropagation()}
                    className="mt-2 inline-flex items-center gap-1.5 self-start text-xs font-medium text-maroon underline decoration-gold/60 underline-offset-4 hover:text-burgundy"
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

                {/* View Details Action */}
                <button
                  type="button"
                  tabIndex={isCenter ? 0 : -1}
                  onClick={(e) => {
                    e.stopPropagation();
                    onViewDetails(event.id);
                  }}
                  className="mt-4 inline-flex min-h-9 w-full items-center justify-center gap-1.5 rounded-full border border-gold/60 bg-maroon px-4 py-1.5 text-xs font-medium text-ivory shadow-xs transition-colors hover:bg-burgundy"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#F1D79B]" aria-hidden="true" />
                  <span className={language === "hi" ? "font-hi-ui" : "font-serif tracking-wide text-sm"}>
                    {language === "hi"
                      ? UI_COPY.events.viewDetails.hi
                      : UI_COPY.events.viewDetails.en}
                  </span>
                </button>
              </div>
            </motion.article>
          );
        })}

        {/* Desktop & Mobile Prev/Next Navigation Arrows */}
        {events.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => goTo(safeIndex - 1)}
              aria-label="Previous wedding event"
              className="absolute top-1/2 left-1 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gold/60 bg-ivory/95 text-burgundy shadow-md transition-colors hover:bg-maroon hover:text-ivory sm:left-4"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => goTo(safeIndex + 1)}
              aria-label="Next wedding event"
              className="absolute top-1/2 right-1 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gold/60 bg-ivory/95 text-burgundy shadow-md transition-colors hover:bg-maroon hover:text-ivory sm:right-4"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {/* Pagination Dots & Swipe Hint */}
      <div className="mt-1 flex flex-col items-center gap-2">
        <div
          role="tablist"
          aria-label="Select wedding event card"
          className="flex flex-wrap items-center justify-center gap-1.5"
        >
          {events.map((event, index) => {
            const active = index === safeIndex;
            return (
              <button
                key={event.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={event.title}
                onClick={() => goTo(index)}
                className={`h-2.5 rounded-full transition-all ${
                  active ? "w-7 bg-maroon" : "w-2.5 bg-gold/45 hover:bg-gold"
                }`}
              />
            );
          })}
        </div>
        <p className="text-center font-serif text-xs text-ink-muted">
          {language === "hi"
            ? UI_COPY.events.carouselHint.hi
            : UI_COPY.events.carouselHint.en}
        </p>
      </div>
    </div>
  );
}
