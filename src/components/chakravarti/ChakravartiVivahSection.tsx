"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  BookOpenText,
  ChevronDown,
  Compass,
  Flame,
  Landmark,
  Leaf,
  Shirt,
} from "lucide-react";
import {
  CHAKRAVARTI_CONTENT,
  type ChakravartiPillar,
} from "@/config/chakravarti";
import { WEDDING_CONFIG } from "@/config/wedding";
import type { LanguageMode } from "@/types/wedding";
import { BilingualCopy } from "@/components/shared/BilingualCopy";
import {
  AhimsaSymbol,
  FloralCorner,
  OrnamentalDivider,
} from "@/components/shared/TempleOrnaments";

interface ChakravartiVivahSectionProps {
  language: LanguageMode;
}

function PillarIcon({ icon }: { icon: ChakravartiPillar["icon"] }) {
  const iconClass = "h-5 w-5 text-maroon";
  switch (icon) {
    case "scripture":
      return <BookOpenText className={iconClass} aria-hidden="true" />;
    case "temple":
      return <Landmark className={iconClass} aria-hidden="true" />;
    case "rituals":
      return <Flame className={iconClass} aria-hidden="true" />;
    case "ahimsa":
      return <Leaf className={iconClass} aria-hidden="true" />;
    case "khadi":
      return <Shirt className={iconClass} aria-hidden="true" />;
    case "pilgrimage":
      return <Compass className={iconClass} aria-hidden="true" />;
  }
}

export function ChakravartiVivahSection({
  language,
}: ChakravartiVivahSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [openIds, setOpenIds] = useState<Set<string>>(() => new Set());

  const allExpanded = openIds.size === CHAKRAVARTI_CONTENT.pillars.length;

  const toggleAll = () => {
    if (allExpanded) {
      setOpenIds(new Set());
    } else {
      setOpenIds(new Set(CHAKRAVARTI_CONTENT.pillars.map((p) => p.id)));
    }
  };

  const handleToggle = (id: string, isOpen: boolean) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (isOpen) next.add(id);
      else next.delete(id);
      return next;
    });
  };

  return (
    <section
      id="chakravarti-vivah"
      aria-labelledby="chakravarti-heading"
      className="relative mx-auto w-full max-w-4xl px-3 py-10 sm:px-6 sm:py-14"
    >
      {/* Main Storytelling Container */}
      <div className="surface-parchment relative overflow-hidden rounded-[24px] border border-gold/45 px-4 py-8 shadow-[0_20px_56px_rgba(74,21,32,0.1)] sm:px-9 sm:py-12">
        <FloralCorner className="pointer-events-none absolute top-2.5 left-2.5 h-12 w-12 opacity-80" />
        <FloralCorner className="pointer-events-none absolute top-2.5 right-2.5 h-12 w-12 scale-x-[-1] opacity-80" />
        <FloralCorner className="pointer-events-none absolute bottom-2.5 left-2.5 h-12 w-12 scale-y-[-1] opacity-80" />
        <FloralCorner className="pointer-events-none absolute right-2.5 bottom-2.5 h-12 w-12 scale-[-1] opacity-80" />

        <div className="relative z-10 flex flex-col items-center text-center">
          <AhimsaSymbol className="h-12 w-12" />

          <p className="mt-2 font-display text-xs font-semibold tracking-[0.24em] uppercase text-gold">
            {language === "hi"
              ? CHAKRAVARTI_CONTENT.eyebrow.hi
              : CHAKRAVARTI_CONTENT.eyebrow.en}
          </p>

          <h2 id="chakravarti-heading" className="mt-1.5">
            <BilingualCopy
              text={CHAKRAVARTI_CONTENT.heading}
              mode={language}
              primary="en"
              enClassName="font-editorial heading-balance text-2xl font-semibold text-burgundy sm:text-3xl"
              hiClassName="font-hi text-lg font-medium text-maroon mt-1 sm:text-xl"
            />
          </h2>

          <OrnamentalDivider className="my-4 h-5 w-52" />

          <BilingualCopy
            text={CHAKRAVARTI_CONTENT.intro}
            mode={language}
            primary="en"
            className="max-w-[58ch]"
            enClassName="font-serif prose-pretty text-base text-ink-muted sm:text-lg"
            hiClassName="font-hi prose-pretty text-sm text-ink-muted/95 mt-1.5 sm:text-base"
          />

          {/* Editorial Ritual Visual Vignette */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 w-full max-w-xl overflow-hidden rounded-2xl border-2 border-gold/50 bg-ivory p-2 shadow-[0_12px_32px_rgba(74,21,32,0.12)]"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
              <Image
                src={WEDDING_CONFIG.coupleAssets.ritual}
                alt="Chirag and Anshu seated serenely inside a Digambar Jain ceremonial temple mandap adorned with flowers and brass pujan thalis"
                fill
                sizes="(max-width: 768px) 92vw, 576px"
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* Expand / Collapse All Control (WCAG accessible aria-expanded) */}
          <div className="mt-7 flex w-full justify-end">
            <button
              type="button"
              onClick={toggleAll}
              aria-expanded={allExpanded}
              className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-gold/45 bg-ivory/90 px-3.5 py-1 text-xs font-medium text-maroon transition-colors hover:border-gold hover:bg-ivory"
            >
              <span className={language === "hi" ? "font-hi-ui" : "font-serif tracking-wide"}>
                {allExpanded
                  ? language === "hi"
                    ? "सभी संक्षिप्त करें"
                    : "Collapse All"
                  : language === "hi"
                    ? "सभी विस्तार से पढ़ें"
                    : "Expand All"}
              </span>
            </button>
          </div>

          {/* Six Interactive Storytelling Pillars */}
          <div className="mt-3 grid w-full grid-cols-1 gap-3.5 text-left md:grid-cols-2">
            {CHAKRAVARTI_CONTENT.pillars.map((pillar, idx) => {
              const isOpen = openIds.has(pillar.id);

              return (
                <motion.div
                  key={pillar.id}
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                >
                  <details
                    open={isOpen}
                    onToggle={(event) =>
                      handleToggle(pillar.id, event.currentTarget.open)
                    }
                    className="temple-details group h-full rounded-2xl border border-gold/40 bg-ivory/92 shadow-[0_6px_22px_rgba(74,21,32,0.06)] transition-colors hover:border-gold/75"
                  >
                    <summary className="flex cursor-pointer items-start gap-3.5 p-4 sm:p-5">
                      <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/45 bg-parchment/85">
                        <PillarIcon icon={pillar.icon} />
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="flex items-start justify-between gap-2">
                          <span className="block">
                            <span className={`block text-base font-semibold text-burgundy sm:text-[1.0625rem] ${language === "hi" ? "font-hi" : "font-editorial"}`}>
                              {language === "hi" ? pillar.title.hi : pillar.title.en}
                            </span>
                          </span>
                          <ChevronDown
                            className="mt-1 h-4 w-4 shrink-0 text-gold transition-transform duration-200 group-open:rotate-180"
                            aria-hidden="true"
                          />
                        </span>

                        <span className="mt-1 block font-serif text-xs italic text-gold sm:text-[0.8125rem]">
                          {language === "hi"
                            ? pillar.subtitle.hi
                            : pillar.subtitle.en}
                        </span>

                        <span className="mt-2 block font-serif text-sm leading-relaxed text-ink-muted">
                          {language === "hi"
                            ? pillar.summary.hi
                            : pillar.summary.en}
                        </span>
                      </span>
                    </summary>

                    <div className="border-t border-gold/20 px-4 pt-3.5 pb-4.5 sm:px-5 sm:pb-5">
                      <div className="space-y-2.5 pl-0 sm:pl-[3.35rem]">
                        {language !== "hi" && (
                          <ul className="space-y-2 font-serif text-sm leading-relaxed text-ink sm:text-[0.95rem]">
                            {pillar.details.en.map((item, i) => (
                              <li key={i} className="flex gap-2">
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold"
                                />
                                <span className="prose-pretty">{item}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {language !== "en" && (
                          <ul
                            lang="hi"
                            className="font-hi space-y-2 text-xs text-ink-muted sm:text-[0.875rem]"
                          >
                            {pillar.details.hi.map((item, i) => (
                              <li key={i} className="flex gap-2">
                                <span
                                  aria-hidden="true"
                                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-maroon/70"
                                />
                                <span className="prose-pretty">{item}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </details>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
