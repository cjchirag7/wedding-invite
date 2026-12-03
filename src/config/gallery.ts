import { WEDDING_CONFIG } from "@/config/wedding";
import type { BilingualText } from "@/types/wedding";

export type GalleryCategory =
  | "ALL"
  | "OUR_JOURNEY"
  | "WEDDING_ATTIRE"
  | "FAMILY"
  | "SACRED_CELEBRATIONS"
  | "SPECIAL_MOMENTS";

export interface GalleryItem {
  id: string;
  src?: string;
  title: BilingualText;
  caption: BilingualText;
  category: Exclude<GalleryCategory, "ALL">;
  aspect: "portrait" | "landscape" | "square";
  isPlaceholder?: boolean;
}

export const GALLERY_CATEGORIES: { id: GalleryCategory; label: BilingualText }[] = [
  { id: "ALL", label: { en: "All", hi: "सभी" } },
  { id: "OUR_JOURNEY", label: { en: "Our Journey", hi: "हमारी यात्रा" } },
  { id: "WEDDING_ATTIRE", label: { en: "Wedding Attire", hi: "विवाह परिधान" } },
  { id: "FAMILY", label: { en: "Family", hi: "परिवार" } },
  { id: "SACRED_CELEBRATIONS", label: { en: "Sacred Celebrations", hi: "पावन उत्सव" } },
  { id: "SPECIAL_MOMENTS", label: { en: "Special Moments", hi: "विशेष पल" } },
];

/**
 * Centralized Wedding Gallery Configuration (Section 15).
 * Primary assets are the custom illustrated couple & temple paintings;
 * real family photographs can be dropped into public/images/gallery/ and added here.
 * Strictly no generic stock wedding photography.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-hero-attire",
    src: WEDDING_CONFIG.coupleAssets.hero,
    title: {
      en: "Coordinated Hathkargha Khadi",
      hi: "समन्वित हथकरघा खादी परिधान",
    },
    caption: {
      en: "Chirag & Anshu in traditional apricot-peach handspun Khadi dhoti-dupatta and full-coverage saree with crimson borders.",
      hi: "पारंपरिक हथकरघा खादी धोती-दुपट्टा एवं साड़ी परिधान में चिराग एवं अंशु।",
    },
    category: "WEDDING_ATTIRE",
    aspect: "portrait",
  },
  {
    id: "gal-walking-temple",
    src: WEDDING_CONFIG.coupleAssets.walkingTemple,
    title: {
      en: "Path Toward the Jinendra Temple",
      hi: "जिनालय की ओर पावन कदम",
    },
    caption: {
      en: "Two Souls, One Sacred Journey — stepping forward together in faith and serenity.",
      hi: "दो आत्माएँ, एक पावन सफर — आस्था और शांति के साथ एक नई शुरुआत।",
    },
    category: "OUR_JOURNEY",
    aspect: "landscape",
  },
  {
    id: "gal-kundalpur-couple",
    src: WEDDING_CONFIG.coupleAssets.kundalpur,
    title: {
      en: "Before Shri Kundalpur Shikhars",
      hi: "श्री कुण्डलपुर के भव्य शिखरों के समक्ष",
    },
    caption: {
      en: "Seeking the blessings of Bade Baba on the sacred hillside of Kundalpur.",
      hi: "पावन सिद्ध क्षेत्र कुण्डलपुर में बड़े बाबा के आशीर्वाद की कामना।",
    },
    category: "SACRED_CELEBRATIONS",
    aspect: "landscape",
  },
  {
    id: "gal-ritual-mandap",
    src: WEDDING_CONFIG.coupleAssets.ritual,
    title: {
      en: "Chakravarti Vivah Mandap",
      hi: "पावन चक्रवर्ती विवाह मंडप",
    },
    caption: {
      en: "Quiet devotion with traditional brass pujan thalis, floral torans, and timeless Jain vows.",
      hi: "पुष्प तोरण, मंगल कलश एवं पावन जैन संस्कारों के मध्य भक्तिमय वातावरण।",
    },
    category: "SACRED_CELEBRATIONS",
    aspect: "landscape",
  },
  {
    id: "gal-seated-portrait",
    src: WEDDING_CONFIG.coupleAssets.seated,
    title: {
      en: "Royal Serenity",
      hi: "स्नेह एवं गरिमा का संगम",
    },
    caption: {
      en: "A calm seated portrait framed by carved sandstone arches and delicate blossoms.",
      hi: "उत्कीर्ण मंदिर मेहराब एवं पुष्प अलंकरण के बीच सौम्य चित्रण।",
    },
    category: "SPECIAL_MOMENTS",
    aspect: "landscape",
  },
  {
    id: "gal-kundalpur-panorama",
    src: "/images/temple/kundalpur-backdrop.jpg",
    title: {
      en: "Kundalpur Architectural Inspiration",
      hi: "श्री कुण्डलपुर मंदिर वास्तुकला",
    },
    caption: {
      en: "Soaring Nagara shikhars and carved mandapas celebrating Digambar Jain heritage.",
      hi: "दिगंबर जैन विरासत के गौरवशाली शिखर एवं मंडप।",
    },
    category: "SACRED_CELEBRATIONS",
    aspect: "landscape",
  },
  {
    id: "gal-couple-cameo",
    src: WEDDING_CONFIG.coupleAssets.emblem,
    title: {
      en: "Floral Wreath Portrait",
      hi: "पुष्प-माला चित्रण",
    },
    caption: {
      en: "Hand-painted botanical vignette crafted exclusively for Chirag & Anshu.",
      hi: "चिराग एवं अंशु के लिए विशेष रूप से निर्मित हस्तनिर्मित पुष्प चित्रण।",
    },
    category: "WEDDING_ATTIRE",
    aspect: "square",
  },
  {
    id: "gal-family-placeholder",
    title: {
      en: "Cherished Family Portraits",
      hi: "परिवारजनों की स्नेहिल स्मृतियाँ",
    },
    caption: {
      en: "Reserved space for family photographs from both the Groom's and Bride's families — add images under public/images/gallery/ anytime.",
      hi: "वर एवं वधू दोनों पक्षों के परिवारजनों के छायाचित्र शीघ्र यहाँ जोड़े जाएंगे।",
    },
    category: "FAMILY",
    aspect: "landscape",
    isPlaceholder: true,
  },
  {
    id: "gal-moments-placeholder",
    title: {
      en: "Pre-Wedding & Celebration Memories",
      hi: "मंगल उत्सव के विशेष पल",
    },
    caption: {
      en: "Upcoming photographs from engagement, temple darshan, and January 2027 celebrations in Hatta & Neemuch.",
      hi: "सगाई, मंदिर दर्शन एवं जनवरी 2027 के समारोहों के छायाचित्र यहाँ संजोए जाएंगे।",
    },
    category: "SPECIAL_MOMENTS",
    aspect: "landscape",
    isPlaceholder: true,
  },
];
