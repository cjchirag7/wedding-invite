import type { BilingualText } from "@/types/wedding";

export const MUSIC_CONFIG = {
  /**
   * Locally hosted royalty-free Indian wedding Flute (Bansuri) & Sitar instrumental.
   * Replace public/audio/jain-flute-sitar-v2.m4a (or point to a custom .mp3) anytime.
   */
  src: "/audio/jain-flute-sitar-v2.m4a",
  mimeType: "audio/mp4",
  title: {
    en: "Festive Flute & Sitar Wedding Instrumental",
    hi: "उल्लासमय बाँसुरी एवं सितार विवाह संगीत",
  } satisfies BilingualText,
  targetVolume: 0.42,
  fadeInDurationMs: 2000,
  playingBanner: {
    en: "Wedding flute & sitar music is playing. You can turn it off anytime.",
    hi: "विवाह का बाँसुरी एवं सितार संगीत चल रहा है। आप इसे कभी भी बंद कर सकते हैं।",
  } satisfies BilingualText,
  disableLabel: {
    en: "Disable Audio",
    hi: "संगीत बंद करें",
  } satisfies BilingualText,
  keepPlayingLabel: {
    en: "Keep Playing",
    hi: "चलने दें",
  } satisfies BilingualText,
} as const;
