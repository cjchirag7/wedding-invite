"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  SACRED_RITUALS_CONTENT,
  type SacredRitualItem,
} from "@/config/rituals";
import type { LanguageMode } from "@/types/wedding";
import { BilingualCopy } from "@/components/shared/BilingualCopy";
import { OrnamentalDivider } from "@/components/shared/TempleOrnaments";

interface SacredRitualsSectionProps {
  language: LanguageMode;
}

function RitualMedallionSvg({ symbol }: { symbol: SacredRitualItem["symbol"] }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className="h-12 w-12" aria-hidden="true">
      <circle cx="32" cy="32" r="29" stroke="#B38A45" strokeWidth="1" strokeDasharray="2 3" />
      <circle cx="32" cy="32" r="24" fill="#FFF8EB" stroke="#B38A45" strokeWidth="1.2" />
      {symbol === "kalash" && (
        <>
          <path d="M24 23 H40 L37 28 H27 Z" fill="#D59A48" />
          <path d="M26 28 C21 31 20 40 25 45 H39 C44 40 43 31 38 28 Z" stroke="#711F2C" strokeWidth="1.4" fill="#E8B9A1" fillOpacity="0.35" />
          <path d="M28 21 C30 17 34 17 36 21" stroke="#78856A" strokeWidth="1.4" strokeLinecap="round" />
        </>
      )}
      {symbol === "stream" && (
        <>
          <path d="M32 16 C32 23 26 26 26 33 C26 37 28.5 40 32 40 C35.5 40 38 37 38 33 C38 26 32 23 32 16 Z" fill="#E8B9A1" fillOpacity="0.45" stroke="#711F2C" strokeWidth="1.3" />
          <path d="M20 45 Q26 42 32 45 T44 45" stroke="#B38A45" strokeWidth="1.3" strokeLinecap="round" />
        </>
      )}
      {symbol === "lotus" && (
        <>
          <path d="M32 18 C36 25 36 33 32 40 C28 33 28 25 32 18 Z" fill="#E8B9A1" fillOpacity="0.55" stroke="#711F2C" strokeWidth="1.2" />
          <path d="M32 40 C23 38 19 32 21 25 C26 28 29 34 32 40 Z" fill="#E8B9A1" fillOpacity="0.35" stroke="#B38A45" strokeWidth="1.1" />
          <path d="M32 40 C41 38 45 32 43 25 C38 28 35 34 32 40 Z" fill="#E8B9A1" fillOpacity="0.35" stroke="#B38A45" strokeWidth="1.1" />
          <path d="M21 44 H43" stroke="#711F2C" strokeWidth="1.2" strokeLinecap="round" />
        </>
      )}
      {symbol === "flame" && (
        <>
          <path d="M32 17 C37 24 38 30 35 35 C34 37 30 37 29 35 C26 30 27 24 32 17 Z" fill="#D59A48" fillOpacity="0.5" stroke="#711F2C" strokeWidth="1.3" />
          <path d="M20 38 H44 L40 46 H24 Z" fill="#FFF8EB" stroke="#B38A45" strokeWidth="1.3" />
        </>
      )}
      {symbol === "hands" && (
        <>
          <circle cx="26" cy="32" r="8" stroke="#711F2C" strokeWidth="1.3" fill="#E8B9A1" fillOpacity="0.25" />
          <circle cx="38" cy="32" r="8" stroke="#B38A45" strokeWidth="1.3" fill="#D59A48" fillOpacity="0.22" />
          <circle cx="32" cy="32" r="2.2" fill="#711F2C" />
        </>
      )}
      {symbol === "circles" && (
        <>
          <circle cx="32" cy="32" r="12" stroke="#711F2C" strokeWidth="1.2" />
          <circle cx="32" cy="32" r="6" stroke="#D59A48" strokeWidth="1.2" />
          {Array.from({ length: 7 }).map((_, i) => {
            const angle = (i * 2 * Math.PI) / 7 - Math.PI / 2;
            const cx = 32 + 12 * Math.cos(angle);
            const cy = 32 + 12 * Math.sin(angle);
            return <circle key={i} cx={cx} cy={cy} r="2.1" fill="#711F2C" />;
          })}
        </>
      )}
    </svg>
  );
}

export function SacredRitualsSection({ language }: SacredRitualsSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="rituals"
      aria-labelledby="rituals-heading"
      className="relative mx-auto w-full max-w-4xl px-3 py-10 sm:px-6 sm:py-14"
    >
      {/* Section Header */}
      <div className="text-center">
        <p className="font-display text-xs font-semibold tracking-[0.24em] uppercase text-gold">
          {language === "hi"
            ? SACRED_RITUALS_CONTENT.eyebrow.hi
            : SACRED_RITUALS_CONTENT.eyebrow.en}
        </p>
        <h2 id="rituals-heading" className="mt-1.5">
          <BilingualCopy
            text={SACRED_RITUALS_CONTENT.heading}
            mode={language}
            enClassName="font-editorial heading-balance text-2xl font-semibold text-burgundy sm:text-3xl"
            hiClassName="font-hi text-xl font-semibold text-burgundy sm:text-2xl"
          />
        </h2>
        <OrnamentalDivider className="mx-auto my-3.5 h-5 w-52" />
        <BilingualCopy
          text={SACRED_RITUALS_CONTENT.intro}
          mode={language}
          className="mx-auto max-w-[56ch]"
          enClassName="font-serif prose-pretty text-base text-ink-muted sm:text-lg"
          hiClassName="font-hi prose-pretty text-sm text-ink-muted/95 sm:text-base"
        />
      </div>

      {/* Six Circular-Motif Ritual Cards */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SACRED_RITUALS_CONTENT.rituals.map((ritual, idx) => (
          <motion.article
            key={ritual.id}
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.05 }}
            className="surface-parchment relative flex flex-col items-center rounded-[22px] border border-gold/45 px-5 py-6 text-center shadow-[0_10px_28px_rgba(74,21,32,0.07)]"
          >
            <span className="font-display text-[0.7rem] font-semibold tracking-[0.22em] text-gold">
              {ritual.order}
            </span>
            <div className="mt-2">
              <RitualMedallionSvg symbol={ritual.symbol} />
            </div>

            <h3 className="mt-3">
              <BilingualCopy
                text={ritual.title}
                mode={language}
                enClassName="font-editorial text-lg font-semibold text-burgundy"
                hiClassName="font-hi text-base font-semibold text-burgundy"
              />
            </h3>

            <p className="mt-1 font-serif text-xs italic text-gold">
              {language === "hi"
                ? ritual.sanskritSubtitle.hi
                : ritual.sanskritSubtitle.en}
            </p>

            <BilingualCopy
              text={ritual.description}
              mode={language}
              className="mt-3"
              enClassName="font-serif prose-pretty text-sm leading-relaxed text-ink-muted"
              hiClassName="font-hi prose-pretty text-xs leading-relaxed text-ink-muted/90"
            />
          </motion.article>
        ))}
      </div>
    </section>
  );
}
