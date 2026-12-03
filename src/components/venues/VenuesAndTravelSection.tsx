"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  Check,
  Copy,
  MapPin,
  Navigation,
  Sparkles,
} from "lucide-react";
import { VENUES_LIST } from "@/config/venues";
import { buildGoogleMapsSearchUrl } from "@/lib/maps";
import type { GuestSide, LanguageMode } from "@/types/wedding";
import { BilingualCopy } from "@/components/shared/BilingualCopy";
import { OrnamentalDivider } from "@/components/shared/TempleOrnaments";

interface VenuesAndTravelSectionProps {
  language: LanguageMode;
  guestSide: GuestSide;
}

/**
 * Verified Wedding & Pilgrimage Venues with Official Google Maps Navigation Links.
 * Public bus/train travel route is intentionally hidden per family preference.
 */
export function VenuesAndTravelSection({
  language,
  guestSide,
}: VenuesAndTravelSectionProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState("");
  const lastStatusRef = useRef("");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const visibleVenues = VENUES_LIST.filter((venue) => {
    const venueSide = venue.side ?? "COMMON";
    if (guestSide === "groom") return venueSide === "COMMON" || venueSide === "GROOM";
    return venueSide === "COMMON" || venueSide === "BRIDE";
  });

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyAddress = async (id: string, address: string, name: string) => {
    try {
      await navigator.clipboard.writeText(address);
      setCopiedId(id);
      let msg = `${name}: ${language === "hi" ? "पता कॉपी हो गया" : "Address copied"}`;
      if (msg === lastStatusRef.current) msg += "\u00A0";
      lastStatusRef.current = msg;
      setStatusMessage("");
      requestAnimationFrame(() => setStatusMessage(msg));
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setCopiedId(null);
        setStatusMessage("");
      }, 2400);
    } catch {
      setStatusMessage("Copy failed");
    }
  };

  return (
    <section
      id="venues"
      aria-labelledby="venues-heading"
      className="relative mx-auto w-full max-w-4xl px-3 py-10 sm:px-6 sm:py-14"
    >
      {/* Header */}
      <div className="text-center">
        <p className="font-display text-xs font-semibold tracking-[0.24em] uppercase text-gold">
          {guestSide === "groom"
            ? language === "hi"
              ? "पावन स्थल एवं मंदिर मार्गदर्शन"
              : "Sacred Venues & Pilgrimage"
            : language === "hi"
              ? "पावन विवाह स्थल"
              : "Sacred Wedding Venues"}
        </p>
        <h2 id="venues-heading" className="mt-1.5">
          <BilingualCopy
            text={
              guestSide === "groom"
                ? {
                    en: "Hatta, Shri Kundalpur & Neemuch",
                    hi: "हटा, श्री कुण्डलपुर एवं नीमच",
                  }
                : {
                    en: "Hatta, District Damoh (M.P.)",
                    hi: "हटा, जिला दमोह (म.प्र.)",
                  }
            }
            mode={language}
            enClassName="font-editorial heading-balance text-2xl font-semibold text-burgundy sm:text-3xl"
            hiClassName="font-hi text-xl font-semibold text-burgundy sm:text-2xl"
          />
        </h2>
        <OrnamentalDivider className="mx-auto my-3.5 h-5 w-52" />
      </div>

      {/* Verified Illustrated Venue Cards */}
      <div
        className={`mt-6 grid grid-cols-1 gap-5 ${
          visibleVenues.length === 3 ? "md:grid-cols-3" : "sm:grid-cols-2"
        }`}
      >
        {visibleVenues.map((venue) => {
          const mapsUrl = venue.mapsUrl || buildGoogleMapsSearchUrl(venue.mapsQuery);
          const isCopied = copiedId === venue.id;

          return (
            <article
              key={venue.id}
              className="surface-parchment flex flex-col overflow-hidden rounded-[22px] border border-gold/45 shadow-[0_12px_32px_rgba(74,21,32,0.09)]"
            >
              {/* Destination Artwork */}
              <div className="relative h-44 w-full overflow-hidden bg-ivory">
                {venue.image && (
                  <Image
                    src={venue.image}
                    alt={venue.name.en}
                    fill
                    sizes="(max-width: 640px) 92vw, 420px"
                    className="object-cover object-top"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#F3E8D4] to-transparent"
                />
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col px-5 pt-2 pb-5 text-left">
                <p className="font-display text-[0.7rem] font-semibold tracking-[0.16em] uppercase text-gold">
                  {language === "hi" ? venue.region.hi : venue.region.en}
                </p>

                <h3 className="mt-1.5">
                  <BilingualCopy
                    text={venue.name}
                    mode={language}
                    enClassName="font-editorial text-lg font-semibold leading-snug text-burgundy"
                    hiClassName="font-hi text-base font-semibold leading-snug text-burgundy"
                  />
                </h3>

                <p className={`mt-1 text-xs text-ink-muted ${language === "hi" ? "font-hi" : "font-serif italic"}`}>
                  {language === "hi" ? venue.subtitle.hi : venue.subtitle.en}
                </p>

                {/* Verified Address */}
                <div className="mt-3.5 rounded-xl border border-gold/30 bg-ivory/85 p-3 text-xs text-ink-muted">
                  <p className="flex items-start gap-1.5 leading-relaxed">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                    <span className={language === "hi" ? "font-hi" : "font-serif text-[0.8125rem]"}>
                      {language === "hi" ? venue.address.hi : venue.address.en}
                    </span>
                  </p>
                </div>

                {/* Notes */}
                <p className="mt-3 flex items-start gap-1.5 font-serif text-xs leading-relaxed text-ink-muted">
                  <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-foliage" aria-hidden="true" />
                  <span className={language === "hi" ? "font-hi" : ""}>
                    {language === "hi"
                      ? venue.travelNotes.hi
                      : venue.travelNotes.en}
                  </span>
                </p>

                {/* Actions pinned cleanly at bottom */}
                <div className="mt-auto flex flex-wrap gap-2 pt-4">
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-full border border-gold/60 bg-maroon px-3 py-1.5 text-xs font-medium text-ivory transition-colors hover:bg-burgundy"
                  >
                    <Navigation className="h-3.5 w-3.5 text-[#F1D79B]" aria-hidden="true" />
                    <span>{language === "hi" ? "गूगल मैप्स" : "Google Maps"}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() =>
                      handleCopyAddress(
                        venue.id,
                        language === "hi" ? venue.address.hi : venue.address.en,
                        language === "hi" ? venue.name.hi : venue.name.en
                      )
                    }
                    className="inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-full border border-gold/50 bg-ivory px-3 py-1.5 text-xs font-medium text-burgundy transition-colors hover:border-gold hover:bg-parchment"
                  >
                    {isCopied ? (
                      <Check className="h-3.5 w-3.5 text-foliage" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    )}
                    <span>{language === "hi" ? "पता कॉपी" : "Copy Address"}</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Accessible live-region copy status */}
      <div className="mt-3 flex min-h-6 justify-center">
        <span
          role="status"
          aria-live="polite"
          className={`inline-block rounded-full border border-gold/35 bg-parchment px-3.5 py-0.5 text-xs font-medium text-maroon transition-opacity duration-200 ${
            statusMessage ? "opacity-100" : "opacity-0"
          }`}
        >
          {statusMessage}
        </span>
      </div>
    </section>
  );
}
