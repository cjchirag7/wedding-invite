"use client";

import type { BilingualText, LanguageMode } from "@/types/wedding";

interface BilingualCopyProps {
  text: BilingualText;
  mode: LanguageMode;
  className?: string;
  hiClassName?: string;
  enClassName?: string;
  primary?: "hi" | "en";
}

/**
 * Renders strictly in the user's selected language (English or Hindi).
 */
export function BilingualCopy({
  text,
  mode,
  className = "",
  hiClassName = "font-hi",
  enClassName = "",
}: BilingualCopyProps) {
  if (mode === "hi") {
    return (
      <span lang="hi" className={`block ${hiClassName} ${className}`}>
        {text.hi}
      </span>
    );
  }

  return (
    <span lang="en" className={`block ${enClassName} ${className}`}>
      {text.en}
    </span>
  );
}
