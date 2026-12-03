"use client";

import { useEffect, useId, useRef } from "react";
import Image from "next/image";
import { Check, X } from "lucide-react";
import groomAvatar from "../../../public/images/couple/groom-avatar.jpg";
import brideAvatar from "../../../public/images/couple/bride-avatar.jpg";
import { UI_COPY } from "@/config/translations";
import type {
  GroomInviteTier,
  GuestSide,
  LanguageMode,
} from "@/types/wedding";
import { BilingualCopy } from "@/components/shared/BilingualCopy";
import {
  FloralCorner,
  OrnamentalDivider,
} from "@/components/shared/TempleOrnaments";

interface GuestSideDialogProps {
  open: boolean;
  currentSide: GuestSide;
  groomTier: GroomInviteTier;
  hasChosen: boolean;
  language: LanguageMode;
  onSelect: (side: GuestSide) => void;
  onClose: () => void;
}

const SIDE_ORDER: GuestSide[] = ["groom", "bride"];

/**
 * Native <dialog> modal presenting Groom's Family & Bride's Family selection cards
 * with circular gold-rimmed illustrated portrait medallions of Chirag and Anshu.
 */
export function GuestSideDialog({
  open,
  currentSide,
  groomTier,
  hasChosen,
  language,
  onSelect,
  onClose,
}: GuestSideDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const titleId = useId();
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const isPointerOutside = (
    event: React.PointerEvent<HTMLDialogElement>,
    dialog: HTMLDialogElement
  ) => {
    const rect = dialog.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  };

  const handleSelectSide = (side: GuestSide) => {
    onSelect(side);
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      onPointerDown={(event) => {
        if (!dialogRef.current) return;
        pressedOutsideRef.current = isPointerOutside(event, dialogRef.current);
      }}
      onPointerUp={(event) => {
        if (!dialogRef.current) return;
        if (
          !("closedBy" in HTMLDialogElement.prototype) &&
          pressedOutsideRef.current &&
          isPointerOutside(event, dialogRef.current)
        ) {
          onClose();
        }
        pressedOutsideRef.current = false;
      }}
      {...({ closedby: "any" } as Record<string, string>)}
      className="temple-dialog w-full"
    >
      <div className="surface-parchment relative mx-auto max-h-[88dvh] max-w-2xl overflow-y-auto rounded-[24px] border-2 border-gold/60 px-5 py-7 text-center shadow-[0_28px_70px_rgba(46,21,25,0.4)] sm:px-9 sm:py-9">
        <FloralCorner className="pointer-events-none absolute top-2 left-2 h-11 w-11 opacity-80" />
        <FloralCorner className="pointer-events-none absolute top-2 right-2 h-11 w-11 scale-x-[-1] opacity-80" />
        <FloralCorner className="pointer-events-none absolute bottom-2 left-2 h-11 w-11 scale-y-[-1] opacity-80" />
        <FloralCorner className="pointer-events-none absolute right-2 bottom-2 h-11 w-11 scale-[-1] opacity-80" />

        {/* Visible Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close family side selector"
          className="absolute top-3.5 right-3.5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-gold/45 bg-ivory/90 text-ink-muted transition-colors hover:border-gold hover:text-maroon"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="relative z-10 flex flex-col items-center">
          <p className="font-display text-xs font-semibold tracking-[0.22em] uppercase text-gold">
            {language === "hi"
              ? UI_COPY.guestSelection.eyebrow.hi
              : UI_COPY.guestSelection.eyebrow.en}
          </p>

          <h1 id={titleId} className="mt-2 max-w-[30ch]">
            <BilingualCopy
              text={UI_COPY.guestSelection.question}
              mode={language}
              enClassName="font-editorial heading-balance text-xl font-semibold text-burgundy sm:text-2xl"
              hiClassName="font-hi text-lg font-semibold text-burgundy sm:text-xl"
            />
          </h1>

          <OrnamentalDivider className="my-3.5 h-5 w-44" />

          {/* Two Family Selection Cards with Illustrated Groom & Bride Portrait Avatars */}
          <div className="mt-2 grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
            {SIDE_ORDER.map((side, index) => {
              const meta = UI_COPY.guestSelection.sides[side];
              const isSelected = hasChosen && currentSide === side;
              const avatarSrc = side === "groom" ? groomAvatar : brideAvatar;
              const avatarAlt =
                side === "groom"
                  ? "Illustrated portrait of Chirag (Groom's Family)"
                  : "Illustrated portrait of Anshu (Bride's Family)";

              return (
                <button
                  key={side}
                  type="button"
                  autoFocus={index === 0}
                  onClick={() => handleSelectSide(side)}
                  className={`group relative flex flex-col items-center rounded-2xl border px-5 py-6 text-center transition-all ${
                    isSelected
                      ? "border-maroon bg-ivory shadow-[0_10px_28px_rgba(113,31,44,0.16)] ring-2 ring-gold/60"
                      : "border-gold/45 bg-ivory/90 hover:-translate-y-0.5 hover:border-maroon/70 hover:bg-ivory hover:shadow-[0_10px_24px_rgba(74,21,32,0.1)]"
                  }`}
                >
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="absolute top-3 right-3 flex h-6 w-6 items-center justify-center rounded-full bg-maroon text-ivory"
                    >
                      <Check className="h-3.5 w-3.5" />
                    </span>
                  )}

                  {/* Circular Gold-Framed Face Medallion */}
                  <div className="relative h-24 w-24 overflow-hidden rounded-full border-2 border-gold/75 bg-ivory p-1 shadow-[0_8px_20px_rgba(74,21,32,0.14)] transition-transform duration-300 group-hover:scale-105">
                    <div className="relative h-full w-full overflow-hidden rounded-full bg-[#FFFFFF]">
                      <Image
                        src={avatarSrc}
                        alt={avatarAlt}
                        fill
                        sizes="96px"
                        className="object-cover object-top"
                      />
                    </div>
                  </div>

                  <BilingualCopy
                    text={meta.title}
                    mode={language}
                    className="mt-3.5"
                    enClassName="font-display text-base font-semibold tracking-wider text-burgundy"
                    hiClassName="font-hi text-base font-semibold text-burgundy"
                  />

                  <BilingualCopy
                    text={
                      side === "groom" && groomTier === "main"
                        ? UI_COPY.guestSelection.groomMainDescription
                        : meta.description
                    }
                    mode={language}
                    className="mt-2"
                    enClassName="font-serif text-xs leading-relaxed text-ink-muted sm:text-sm"
                    hiClassName="font-hi-ui text-xs leading-relaxed text-ink-muted sm:text-[0.8125rem]"
                  />
                </button>
              );
            })}
          </div>

          <p className="mt-5 max-w-[52ch] font-serif text-xs text-ink-muted sm:text-sm">
            {language === "hi"
              ? UI_COPY.guestSelection.helper.hi
              : UI_COPY.guestSelection.helper.en}
          </p>
        </div>
      </div>
    </dialog>
  );
}
