"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

interface TempleBackdropProps {
  prominent?: boolean;
}

/**
 * Layered Kundalpur-inspired architectural backdrop with subtle scroll parallax
 * and soft ivory atmosphere so text always maintains high legibility.
 */
export function TempleBackdrop({ prominent = false }: TempleBackdropProps) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 900], [0, prefersReducedMotion ? 0 : 64]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ivory"
    >
      {/* Layer 1: Subtle warm ivory radial daylight */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 60% at 50% 8%, rgba(243, 232, 212, 0.72) 0%, rgba(255, 248, 235, 0.96) 55%, rgba(255, 248, 235, 1) 100%)",
        }}
      />

      {/* Layer 2: Subtle carved jali lattice pattern */}
      <div className="pattern-jali absolute inset-0 opacity-60" />

      {/* Layer 3: Layered Kundalpur-inspired Jain temple skyline */}
      <motion.div
        style={{ y: parallaxY }}
        className={`absolute inset-x-0 bottom-0 mx-auto max-w-6xl transition-opacity duration-700 ${
          prominent ? "opacity-35 sm:opacity-40" : "opacity-22 sm:opacity-28"
        }`}
      >
        <div className="relative aspect-[16/9] w-full">
          <Image
            src="/images/temple/kundalpur-backdrop.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-bottom mix-blend-multiply"
          />
          {/* Seamless soft ivory edge dissolves */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, #FFF8EB 0%, rgba(255,248,235,0.45) 28%, rgba(255,248,235,0.12) 70%, rgba(255,248,235,0.85) 100%)",
            }}
          />
        </div>
      </motion.div>
    </div>
  );
}
