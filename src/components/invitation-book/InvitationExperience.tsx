"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useGuestSide } from "@/hooks/useGuestSide";
import { useLanguage } from "@/hooks/useLanguage";
import { useMusic } from "@/hooks/useMusic";
import { getOrderedCouple } from "@/config/wedding";
import { TempleBackdrop } from "@/components/shared/TempleBackdrop";
import { CarvedPillarEdge } from "@/components/shared/TempleOrnaments";
import { FloatingPetals } from "@/components/shared/FloatingPetals";
import { TopUtilityBar } from "@/components/shared/TopUtilityBar";
import { InvitationBook } from "@/components/invitation-book/InvitationBook";
import { FirstInvitationPage } from "@/components/hero/FirstInvitationPage";
import { SaveTheDateScroll } from "@/components/save-the-date/SaveTheDateScroll";
import { ChakravartiVivahSection } from "@/components/chakravarti/ChakravartiVivahSection";
import { WeddingEventsSection } from "@/components/events/WeddingEventsSection";
import { SacredRitualsSection } from "@/components/rituals/SacredRitualsSection";
import { ClosingExperience } from "@/components/hero/ClosingExperience";
import { GuestSideDialog } from "@/components/guest-selection/GuestSideDialog";
import { FloatingMusicPlayer } from "@/components/music/FloatingMusicPlayer";
import { SectionNavigation } from "@/components/navigation/SectionNavigation";

type BookStage = "closed" | "opening" | "opened";

export function InvitationExperience() {
  const prefersReducedMotion = useReducedMotion();
  const {
    guestSide,
    groomTier,
    hasChosen,
    isHydrated,
    cameFromUrl,
    selectGuestSide,
  } = useGuestSide();
  const { language, setLanguage } = useLanguage();
  const music = useMusic();

  // Hide/lock the family-side switcher when opened from a direct tailored invite link
  const isSideLocked = cameFromUrl || groomTier === "main";

  const [stage, setStage] = useState<BookStage>("closed");
  const [petalsPaused, setPetalsPaused] = useState(false);
  const [petalBurst, setPetalBurst] = useState(false);
  const [sideDialogOpen, setSideDialogOpen] = useState(false);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const promptedOnceRef = useRef(false);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  // Keep browser tab title and document language aligned with active selections
  useEffect(() => {
    if (!isHydrated) return;
    document.title = getOrderedCouple(guestSide).seoTitle;
    document.documentElement.lang = language;
  }, [guestSide, language, isHydrated]);

  // On first visit without ?side= or saved preference, show the family-side selector
  // shortly after the guest opens the invitation book.
  useEffect(() => {
    if (stage === "opened" && isHydrated && !hasChosen && !promptedOnceRef.current) {
      promptedOnceRef.current = true;
      const promptTimer = setTimeout(() => {
        setSideDialogOpen(true);
      }, 650);
      return () => clearTimeout(promptTimer);
    }
  }, [stage, isHydrated, hasChosen]);

  const handleOpenBook = () => {
    if (stage !== "closed") return;

    // Start festive flute & sitar audio immediately on this explicit book-tap gesture
    void music.enableMusic();

    if (prefersReducedMotion) {
      setStage("opened");
      return;
    }

    setStage("opening");
    setPetalBurst(true);

    timerRef.current = setTimeout(() => {
      setStage("opened");
      window.scrollTo({ top: 0, behavior: "instant" });
    }, 1050);
  };

  const handleCloseBook = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setPetalBurst(false);
    setStage("closed");
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "instant" : "smooth" });
  };

  return (
    <div className="relative min-h-dvh w-full">
      {/* Accessible Skip Link for Keyboard Users */}
      <a
        href="#main-invitation"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-maroon focus:px-4 focus:py-2 focus:text-sm focus:text-ivory focus:shadow-lg"
      >
        Skip to invitation content
      </a>

      {/* Layered Kundalpur Temple Architecture Backdrop */}
      <TempleBackdrop prominent={stage === "closed"} />

      {/* Subtle Carved Temple Pillars on Wide Desktops */}
      <CarvedPillarEdge side="left" />
      <CarvedPillarEdge side="right" />

      {/* Subtle Floating Floral Petals (Pauseable + Reduced-Motion Safe) */}
      <FloatingPetals paused={petalsPaused} burst={petalBurst} />

      {/* Top Language Switcher (English | हिंदी), Family Side Badge & Controls */}
      <TopUtilityBar
        language={language}
        onLanguageChange={setLanguage}
        guestSide={guestSide}
        hasChosenSide={hasChosen}
        hideSideSwitcher={isSideLocked}
        onOpenSideSelector={() => setSideDialogOpen(true)}
        petalsPaused={petalsPaused}
        onTogglePetals={() => setPetalsPaused((prev) => !prev)}
        isBookOpen={stage === "opened"}
        onCloseBook={handleCloseBook}
      />

      {/* Native <dialog> Personalized Family-Side Selector (Groom's Family | Bride's Family) */}
      <GuestSideDialog
        open={sideDialogOpen}
        currentSide={guestSide}
        groomTier={groomTier}
        hasChosen={hasChosen}
        language={language}
        onSelect={selectGuestSide}
        onClose={() => setSideDialogOpen(false)}
      />

      {/* Floating Flute & Sitar Wedding Instrumental Music Player */}
      <FloatingMusicPlayer
        language={language}
        music={music}
        showDisablePopup={stage === "opened" && !sideDialogOpen}
      />

      {/* Compact Section Navigation Bar (Visible once book is opened) */}
      {stage === "opened" && <SectionNavigation language={language} />}

      {/* Main Invitation Stage */}
      <main id="main-invitation" className="relative z-30">
        <AnimatePresence mode="wait">
          {stage !== "opened" ? (
            <motion.div
              key="book-closed"
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.2 : 0.45 }}
            >
              <InvitationBook
                language={language}
                guestSide={guestSide}
                isOpening={stage === "opening"}
                onOpen={handleOpenBook}
              />
            </motion.div>
          ) : (
            <motion.div
              key="book-opened"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: prefersReducedMotion ? 0.25 : 0.55 }}
            >
              <FirstInvitationPage language={language} guestSide={guestSide} />
              <SaveTheDateScroll language={language} guestSide={guestSide} />
              <WeddingEventsSection
                language={language}
                guestSide={guestSide}
                groomTier={groomTier}
                hideSideSwitcher={isSideLocked}
                onOpenSideSelector={() => setSideDialogOpen(true)}
              />
              <ChakravartiVivahSection language={language} />
              <SacredRitualsSection language={language} />
              <ClosingExperience
                language={language}
                guestSide={guestSide}
                onReplayBook={handleCloseBook}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
