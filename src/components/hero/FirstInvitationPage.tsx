"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { UI_COPY } from "@/config/translations";
import { getOrderedCouple, WEDDING_CONFIG } from "@/config/wedding";
import type { GuestSide, LanguageMode } from "@/types/wedding";
import { BilingualCopy } from "@/components/shared/BilingualCopy";
import {
  FloralCorner,
  FloralToran,
  HangingTempleBell,
  JainEmblemMedallion,
  OrnamentalDivider,
  TempleArchFrame,
} from "@/components/shared/TempleOrnaments";

interface FirstInvitationPageProps {
  language: LanguageMode;
  guestSide: GuestSide;
}

export function FirstInvitationPage({
  language,
  guestSide,
}: FirstInvitationPageProps) {
  const prefersReducedMotion = useReducedMotion();
  const ordered = getOrderedCouple(guestSide);

  const reveal = (delay: number) =>
    prefersReducedMotion
      ? {
          initial: { opacity: 1 },
          animate: { opacity: 1 },
        }
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="invitation-hero"
      aria-label="Sacred Wedding Invitation"
      className="relative mx-auto w-full max-w-4xl px-3 pt-4 pb-10 sm:px-6 sm:pt-6 sm:pb-14"
    >
      {/* Main Parchment Invitation Card */}
      <motion.article
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 12 }}
        animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="surface-parchment relative overflow-hidden rounded-[24px] border border-gold/45 shadow-[0_24px_70px_rgba(74,21,32,0.14)]"
      >
        {/* Festive Top Floral Toran */}
        <div className="relative z-10 w-full">
          <FloralToran className="h-12 w-full sm:h-16" />
        </div>

        {/* Hanging Brass Temple Bells on Left & Right */}
        <div aria-hidden="true" className="pointer-events-none absolute top-4 left-2 hidden sm:block md:left-6">
          <HangingTempleBell className="h-28 w-9 opacity-85" chainHeight={38} />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute top-4 right-2 hidden sm:block md:right-6">
          <HangingTempleBell className="h-28 w-9 opacity-85" chainHeight={46} />
        </div>

        {/* Ornamental Inner Double Frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-[18px] border border-gold/40 sm:inset-4"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4.5 rounded-[14px] border border-gold/20 sm:inset-6"
        />

        {/* Delicate Floral Corners */}
        <FloralCorner className="pointer-events-none absolute top-3 left-3 h-14 w-14 opacity-85 sm:top-4 sm:left-4 sm:h-16 sm:w-16" />
        <FloralCorner className="pointer-events-none absolute top-3 right-3 h-14 w-14 scale-x-[-1] opacity-85 sm:top-4 sm:right-4 sm:h-16 sm:w-16" />
        <FloralCorner className="pointer-events-none absolute bottom-3 left-3 h-14 w-14 scale-y-[-1] opacity-85 sm:bottom-4 sm:left-4 sm:h-16 sm:w-16" />
        <FloralCorner className="pointer-events-none absolute right-3 bottom-3 h-14 w-14 scale-[-1] opacity-85 sm:right-4 sm:bottom-4 sm:h-16 sm:w-16" />

        {/* Invitation Content */}
        <div className="relative z-10 flex flex-col items-center px-5 pt-2 pb-10 text-center sm:px-12 sm:pt-3 sm:pb-14">
          {/* Sacred Invocation & Authentic Standalone Jain Teen Lok Emblem */}
          <motion.div {...reveal(0.1)} className="flex flex-col items-center">
            <p lang="hi" className="font-hi text-base font-semibold text-maroon sm:text-lg">
              {WEDDING_CONFIG.sacredGreeting}
            </p>
            <div className="mt-3">
              <JainEmblemMedallion
                variant="maroon"
                className="h-[4.5rem] w-[4.5rem] sm:h-20 sm:w-20"
              />
            </div>
          </motion.div>

          {/* Shubh Mangal Patra / Cordial Invitation */}
          <motion.div {...reveal(0.18)} className="mt-4">
            <BilingualCopy
              text={WEDDING_CONFIG.invitationHeading}
              mode={language}
              hiClassName="font-hi text-xl font-semibold text-maroon sm:text-2xl"
              enClassName="font-display text-xs tracking-[0.26em] uppercase text-gold sm:text-sm"
            />
          </motion.div>

          {/* Guru Blessings from Official Card */}
          <motion.div {...reveal(0.22)} className="mt-2.5 max-w-[54ch]">
            <BilingualCopy
              text={WEDDING_CONFIG.guruBlessings}
              mode={language}
              enClassName="font-serif prose-pretty text-xs italic leading-relaxed text-ink-muted sm:text-sm"
              hiClassName="font-hi prose-pretty text-xs leading-relaxed text-maroon/90 sm:text-sm"
            />
          </motion.div>

          <motion.div {...reveal(0.25)} className="my-3">
            <OrnamentalDivider className="h-6 w-52 sm:w-64" />
          </motion.div>

          {/* Prominent Couple Names (Ordered by family side, stacked on mobile) */}
          <motion.div {...reveal(0.32)}>
            <h1 className="flex flex-col items-center justify-center text-center leading-tight font-semibold text-burgundy sm:flex-row sm:gap-3">
              <span
                className={
                  language === "hi"
                    ? "font-hi text-[clamp(1.85rem,1.2rem+3vw,3.15rem)]"
                    : "font-display text-[clamp(1.8rem,1.15rem+3vw,3.15rem)] tracking-[0.16em]"
                }
              >
                {language === "hi"
                  ? ordered.first.hi
                  : ordered.first.en.toUpperCase()}
              </span>
              <span
                aria-label="and"
                className="my-0.5 text-xl leading-none text-maroon sm:my-0 sm:text-2xl"
              >
                ♥
              </span>
              <span
                className={
                  language === "hi"
                    ? "font-hi text-[clamp(1.85rem,1.2rem+3vw,3.15rem)]"
                    : "font-display text-[clamp(1.8rem,1.15rem+3vw,3.15rem)] tracking-[0.16em]"
                }
              >
                {language === "hi"
                  ? ordered.second.hi
                  : ordered.second.en.toUpperCase()}
              </span>
            </h1>

            <div className="mt-2">
              <BilingualCopy
                text={WEDDING_CONFIG.style}
                mode={language}
                hiClassName="font-hi text-xl font-semibold text-maroon sm:text-2xl"
                enClassName="font-editorial text-lg italic text-gold sm:text-xl"
              />
            </div>

            <div className="mt-2">
              <BilingualCopy
                text={WEDDING_CONFIG.journeySubtitle}
                mode={language}
                enClassName="font-serif text-base italic tracking-wide text-ink-muted sm:text-lg"
                hiClassName="font-hi text-sm text-ink-muted/90 sm:text-base"
              />
            </div>
          </motion.div>

          {/* Custom Hand-Painted Couple Portrait inside Golden Scalloped Temple Arch */}
          <motion.div
            {...reveal(0.42)}
            className="mt-7 w-full max-w-[320px] sm:max-w-[360px]"
          >
            <TempleArchFrame>
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[145px] rounded-b-xl border border-gold/45 bg-ivory shadow-[0_14px_34px_rgba(74,21,32,0.13)]">
                <Image
                  src={WEDDING_CONFIG.coupleAssets.hero}
                  alt="Custom hand-painted editorial illustration of Chirag and Anshu"
                  fill
                  priority
                  sizes="(max-width: 640px) 300px, 340px"
                  className="object-cover object-top"
                />
              </div>
            </TempleArchFrame>
          </motion.div>

          {/* Couple Family Lineage Cards (Ordered by Family Side) */}
          <motion.div
            {...reveal(0.48)}
            className="mt-7 grid w-full max-w-2xl grid-cols-1 gap-3.5 sm:grid-cols-2"
          >
            {[ordered.firstFamily, ordered.secondFamily].map((family, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-gold/40 bg-ivory/85 px-4 py-4 shadow-[0_6px_20px_rgba(74,21,32,0.05)]"
              >
                <p className="flex items-baseline justify-center gap-1.5">
                  <span
                    className={
                      language === "hi"
                        ? "font-hi text-xs font-medium text-maroon sm:text-sm"
                        : "font-serif text-xs italic font-medium text-maroon sm:text-sm"
                    }
                  >
                    {language === "hi" ? family.prefix.hi : family.prefix.en}
                  </span>
                  <span
                    className={
                      language === "hi"
                        ? "font-hi text-lg font-semibold text-burgundy sm:text-xl"
                        : "font-editorial text-lg font-semibold text-burgundy sm:text-xl"
                    }
                  >
                    {language === "hi" ? family.name.hi : family.name.en}
                  </span>
                </p>
                <p
                  className={`mt-1.5 text-xs leading-relaxed text-ink-muted ${
                    language === "hi" ? "font-hi" : "font-serif sm:text-[0.8125rem]"
                  }`}
                >
                  {language === "hi"
                    ? family.grandparents.hi
                    : family.grandparents.en}
                </p>
                <p
                  className={`mt-1 text-xs leading-relaxed text-ink ${
                    language === "hi" ? "font-hi" : "font-serif sm:text-[0.8125rem]"
                  }`}
                >
                  {language === "hi" ? family.parents.hi : family.parents.en}
                </p>
                <p className="mt-2 inline-block rounded-full border border-gold/40 bg-parchment/70 px-3 py-0.5 text-[0.72rem] font-medium text-maroon">
                  {language === "hi" ? family.city.hi : family.city.en}
                </p>
              </div>
            ))}
          </motion.div>

          {/* Formal Invitation Message (Selected Language & Side Order) */}
          <motion.div {...reveal(0.54)} className="mt-6 max-w-[56ch]">
            {language === "hi" ? (
              <div lang="hi" className="font-hi prose-pretty space-y-2.5 text-[1.02rem] text-ink sm:text-[1.1rem]">
                {ordered.invitationMessage.hi.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            ) : (
              <div lang="en" className="font-serif prose-pretty space-y-2.5 text-[1.05rem] leading-relaxed text-ink-muted sm:text-[1.18rem]">
                {ordered.invitationMessage.en.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            )}
          </motion.div>

          {/* Kundalpur Pilgrimage Ribbon — Groom's Side Only */}
          {guestSide === "groom" && (
            <motion.div
              {...reveal(0.62)}
              className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-foliage/35 bg-foliage/10 px-4 py-1.5 text-xs text-ink-muted sm:text-sm"
            >
              <BilingualCopy
                text={UI_COPY.firstPage.pilgrimageBadge}
                mode={language}
                enClassName="font-serif italic text-burgundy"
                hiClassName="font-hi text-xs text-maroon"
              />
            </motion.div>
          )}

          {/* Animated Scroll-Down Indicator pointing to The Golden Scroll reveal */}
          <motion.a
            href="#save-the-date"
            {...reveal(0.7)}
            className="mt-8 inline-flex flex-col items-center gap-1.5 text-ink-muted transition-colors hover:text-maroon"
          >
            <span className={language === "hi" ? "font-hi-ui text-xs" : "font-serif text-xs tracking-[0.16em] uppercase"}>
              {language === "hi"
                ? UI_COPY.book.scrollPrompt.hi
                : UI_COPY.book.scrollPrompt.en}
            </span>
            <motion.span
              animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/45 bg-ivory"
            >
              <ChevronDown className="h-4 w-4 text-gold" aria-hidden="true" />
            </motion.span>
          </motion.a>
        </div>
      </motion.article>
    </section>
  );
}
