export type EventSide = "COMMON" | "GROOM" | "BRIDE";

export type GuestSide = "groom" | "bride";

/**
 * Silent invite tier for Groom's side links:
 * - "all": All events (23, 24, 25, 26 & 31 Jan) — default for ?side=groom
 * - "main": Main wedding + reception only (25, 26 & 31 Jan) — ?side=groom&t=2 or ?v=g2
 */
export type GroomInviteTier = "all" | "main";

export type LanguageMode = "en" | "hi";

export interface BilingualText {
  hi: string;
  en: string;
}

export interface WeddingEvent {
  id: string;
  title: string;
  titleHindi?: string;
  date: string;
  startTime?: string;
  endTime?: string;
  venue?: string;
  description?: string;
  descriptionHindi?: string;
  side: EventSide;
  /** Optional groom-side tier restriction. When omitted, visible to all groom tiers. */
  groomTiers?: GroomInviteTier[];
  category: "CEREMONY" | "TRAVEL" | "RECEPTION" | "OTHER";
  image?: string;
  mapsUrl?: string;
  calendarEnabled?: boolean;
  performer?: {
    name: string;
    nameHindi?: string;
    instagramHandle?: string;
    instagramUrl?: string;
  };
}

export interface VenueInfo {
  id: string;
  name: BilingualText;
  subtitle: BilingualText;
  region: BilingualText;
  address: BilingualText;
  addressVerified: boolean;
  travelNotes: BilingualText;
  mapsQuery: string;
  mapsUrl?: string;
  image?: string;
  side?: EventSide;
}
