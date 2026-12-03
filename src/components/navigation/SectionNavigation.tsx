"use client";

import { useEffect, useState } from "react";
import {
  BookHeart,
  CalendarDays,
  Flame,
  Home,
  MapPin,
} from "lucide-react";
import type { LanguageMode } from "@/types/wedding";

interface SectionNavigationProps {
  language: LanguageMode;
}

const NAV_ITEMS = [
  {
    id: "invitation-hero",
    en: "Home",
    hi: "मुख्य पृष्ठ",
    icon: Home,
  },
  {
    id: "chakravarti-vivah",
    en: "Tradition",
    hi: "परंपरा",
    icon: BookHeart,
  },
  {
    id: "events",
    en: "Events",
    hi: "कार्यक्रम",
    icon: CalendarDays,
  },
  {
    id: "rituals",
    en: "Rituals",
    hi: "संस्कार",
    icon: Flame,
  },
  {
    id: "venues",
    en: "Venues",
    hi: "स्थल",
    icon: MapPin,
  },
] as const;

export function SectionNavigation({ language }: SectionNavigationProps) {
  const [activeId, setActiveId] = useState<string>("invitation-hero");

  useEffect(() => {
    const elements = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Invitation sections"
      className="fixed inset-x-0 bottom-2.5 z-40 px-2 sm:bottom-3.5 sm:px-4"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="mx-auto flex max-w-fit items-center gap-0.5 overflow-x-auto rounded-full border border-gold/45 bg-ivory/94 px-2 py-1.5 shadow-[0_12px_34px_rgba(74,21,32,0.16)] backdrop-blur-md">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={isActive ? "location" : undefined}
              className={`inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors sm:px-4 ${
                isActive
                  ? "bg-maroon text-ivory shadow-xs"
                  : "text-ink-muted hover:bg-parchment hover:text-burgundy"
              }`}
            >
              <Icon
                className={`h-3.5 w-3.5 shrink-0 ${
                  isActive ? "text-[#F1D79B]" : "text-gold"
                }`}
                aria-hidden="true"
              />
              <span
                className={
                  language === "hi"
                    ? "font-hi-ui text-[0.75rem]"
                    : "font-serif tracking-wide"
                }
              >
                {language === "hi" ? item.hi : item.en}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
