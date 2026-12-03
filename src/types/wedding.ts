export type EventSide = "COMMON" | "GROOM" | "BRIDE";

export type GuestSide = "groom" | "bride";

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
