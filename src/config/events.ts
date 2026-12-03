import { WEDDING_CONFIG } from "@/config/wedding";
import { buildGoogleMapsSearchUrl } from "@/lib/maps";
import type { EventSide, GuestSide, WeddingEvent } from "@/types/wedding";

/**
 * Centralized Wedding Events Configuration.
 *
 * Visibility Rules:
 * - GROOM: Groom's side functions in Neemuch (23–24 Jan 2027) — hidden from Bride's side view.
 * - COMMON: Shared celebrations in Hatta (25–26 Jan 2027) & Reception in Neemuch (31 Jan 2027).
 * - BRIDE: Bride-side exclusive functions (if added later).
 */
export const WEDDING_EVENTS: WeddingEvent[] = [
  // ── 23 JANUARY 2027 · SATURDAY · GROOM'S SIDE ONLY (NEEMUCH) ──
  {
    id: "groom-panch-parmeshthi-vidhan",
    title: "Panch Parmeshthi Vidhan",
    titleHindi: "पंच परमेष्ठी विधान",
    date: "2027-01-23",
    startTime: "7:30 AM onwards",
    venue: "Shri Parshwanath Digambar Jain Mandir, Neemuch (M.P.)",
    description:
      "Auspicious spiritual beginning of the wedding celebrations with sacred Panch Parmeshthi Vidhan and Jinendra devotion in Neemuch.",
    descriptionHindi:
      "नीमच में श्री पार्श्वनाथ दिगंबर जैन मंदिर में पावन पंच परमेष्ठी विधान एवं जिनेंद्र भक्ति के साथ विवाह समारोह का मंगल शुभारंभ।",
    side: "GROOM",
    category: "CEREMONY",
    image: "/images/temple/kundalpur-backdrop.jpg",
    mapsUrl: buildGoogleMapsSearchUrl(
      "Shri Parshwanath Digambar Jain Mandir, Neemuch, Madhya Pradesh"
    ),
    calendarEnabled: true,
  },
  {
    id: "groom-mehendi",
    title: "Mehendi",
    titleHindi: "मेहंदी समारोह",
    date: "2027-01-23",
    startTime: "2:00 PM onwards",
    venue: "Digambar Jain Mangalik Bhawan, Neemuch (M.P.)",
    description:
      "An afternoon of warmth, folk melodies, and joyful family celebration for the Groom's family at Digambar Jain Mangalik Bhawan, Neemuch.",
    descriptionHindi:
      "दिगंबर जैन मांगलिक भवन, नीमच में परिवारजनों के स्नेह और मंगल गीतों के मध्य मेहंदी समारोह।",
    side: "GROOM",
    category: "OTHER",
    image: WEDDING_CONFIG.coupleAssets.seated,
    mapsUrl: buildGoogleMapsSearchUrl(
      "Digambar Jain Mangalik Bhawan, Neemuch, Madhya Pradesh"
    ),
    calendarEnabled: true,
  },

  // ── 24 JANUARY 2027 · SUNDAY · GROOM'S SIDE ONLY (NEEMUCH) ──
  {
    id: "groom-dev-darshan-vanak-mandap",
    title: "Dev Darshan, Vanak & Mandap Vidhan",
    titleHindi: "देव दर्शन, वनक एवं मंडप विधान",
    date: "2027-01-24",
    startTime: "8:15 AM – 12:30 PM",
    venue: "Digambar Jain Mangalik Bhawan, Neemuch (M.P.)",
    description:
      "Schedule: Dev Darshan (8:15 AM) • Vanak (10:30 AM) • Mandap Vidhan (11:30 AM) at Digambar Jain Mangalik Bhawan, Neemuch.",
    descriptionHindi:
      "कार्यक्रम समय: देव दर्शन (प्रातः 8:15) • वनक (प्रातः 10:30) • मंडप विधान (प्रातः 11:30), दिगंबर जैन मांगलिक भवन, नीमच।",
    side: "GROOM",
    category: "CEREMONY",
    image: WEDDING_CONFIG.coupleAssets.walkingTemple,
    mapsUrl: buildGoogleMapsSearchUrl(
      "Digambar Jain Mangalik Bhawan, Neemuch, Madhya Pradesh"
    ),
    calendarEnabled: true,
  },
  {
    id: "groom-baraat-prasthan",
    title: "Baraat Prasthan (Departure)",
    titleHindi: "बारात प्रस्थान",
    date: "2027-01-24",
    startTime: "1:00 PM",
    venue: "From Digambar Jain Mangalik Bhawan, Neemuch to Hatta, Dist. Damoh (M.P.)",
    description:
      "Joyous Baraat departure from Digambar Jain Mangalik Bhawan, Neemuch toward Hatta, District Damoh (M.P.) for the main wedding celebrations.",
    descriptionHindi:
      "दिगंबर जैन मांगलिक भवन, नीमच से हटा, जिला दमोह (म.प्र.) के लिए बारात का मंगल प्रस्थान।",
    side: "GROOM",
    category: "TRAVEL",
    image: WEDDING_CONFIG.coupleAssets.kundalpur,
    mapsUrl: buildGoogleMapsSearchUrl(
      "Digambar Jain Mangalik Bhawan, Neemuch, Madhya Pradesh"
    ),
    calendarEnabled: true,
  },

  // ── 25 JANUARY 2027 · MONDAY · COMMON FOR BOTH SIDES (HATTA) ──
  {
    id: "common-lagna-ring-haldi",
    title: "Lagna Dastur, Ring Ceremony & Haldi Carnival",
    titleHindi: "लग्न दस्तूर, रिंग सेरेमनी एवं हल्दी उत्सव",
    date: "2027-01-25",
    startTime: "10:00 AM onwards",
    venue: "Akash Palace Marriage Garden, Hatta-Panna Road, Near Govt. Hospital, Hatta",
    description:
      "Schedule: Lagna Dastur & Ring Ceremony (10:00 AM) • Haldi Carnival (11:00 AM) • Mayra (1:30 PM) • Var Nikasi (3:00 PM).",
    descriptionHindi:
      "कार्यक्रम समय: लग्न दस्तूर व रिंग सेरेमनी (प्रातः 10:00) • हल्दी उत्सव (प्रातः 11:00) • मायरा (दोपहर 1:30) • वर निकासी (दोपहर 3:00)।",
    side: "COMMON",
    category: "CEREMONY",
    image: WEDDING_CONFIG.coupleAssets.hero,
    mapsUrl: "https://maps.app.goo.gl/ksk5nyqxr7G8uanK9",
    calendarEnabled: true,
  },
  {
    id: "common-bhakti-sandhya",
    title: "Bhakti Sandhya",
    titleHindi: "भक्ति संध्या",
    date: "2027-01-25",
    startTime: "7:00 PM onwards",
    venue: "Bada Parshwanath Digambar Jain Mandir, Hatta (M.P.)",
    description:
      "An uplifting devotional musical evening of Jain bhajans and spiritual melodies presented by Ahinsa Jain & Party at Bada Parshwanath Digambar Jain Mandir, Hatta.",
    descriptionHindi:
      "बड़ा पार्श्वनाथ दिगंबर जैन मंदिर, हटा में 'अहिंसा जैन एवं पार्टी' द्वारा भक्तिमय जिनेंद्र भजन संध्या।",
    side: "COMMON",
    category: "CEREMONY",
    image: WEDDING_CONFIG.coupleAssets.kundalpur,
    mapsUrl: buildGoogleMapsSearchUrl(
      "Bada Parshwanath Digambar Jain Mandir, Hatta, Damoh, Madhya Pradesh"
    ),
    calendarEnabled: true,
    performer: {
      name: "Ahinsa Jain & Party",
      nameHindi: "अहिंसा जैन एवं पार्टी",
      instagramHandle: "@singer_ahinsa_jain",
      instagramUrl: "https://www.instagram.com/singer_ahinsa_jain/",
    },
  },

  // ── 26 JANUARY 2027 · TUESDAY · COMMON FOR BOTH SIDES (HATTA) ──
  {
    id: "common-chakravarti-vivah-pheras",
    title: "Chakravarti Vivah & Pheras (Main Wedding Ceremony)",
    titleHindi: "चक्रवर्ती विवाह एवं पावन फेरे (मुख्य विवाह समारोह)",
    date: "2027-01-26",
    startTime: "7:00 AM onwards",
    venue: "Shri Adinath Trimurti Mandir, Hatta (M.P.)",
    description:
      "Schedule: Abhishek & Shantidhara (7:00 AM) • Bhaktamar Vidhan (8:00 AM) • Chakravarti Vivah & Pheras (9:00 AM) in the divine presence of Jinendra Bhagwan.",
    descriptionHindi:
      "कार्यक्रम समय: अभिषेक एवं शांतिधारा (प्रातः 7:00) • भक्तामर विधान (प्रातः 8:00) • चक्रवर्ती विवाह एवं पावन फेरे (प्रातः 9:00), श्री आदिनाथ त्रिमूर्ति मंदिर, हटा।",
    side: "COMMON",
    category: "CEREMONY",
    image: WEDDING_CONFIG.coupleAssets.ritual,
    mapsUrl: "https://maps.app.goo.gl/fjgy8fuiJGA3Wscw7",
    calendarEnabled: true,
  },
  {
    id: "groom-kundalpur-darshan",
    title: "Shri Kundalpur Bade Baba Darshan",
    titleHindi: "श्री कुण्डलपुर बड़े बाबा दर्शन",
    date: "2027-01-26",
    startTime: "3:30 PM onwards",
    venue: "Shri Digambar Jain Siddha Kshetra Kundalpur, District Damoh (M.P.)",
    description:
      "Sacred afternoon pilgrimage and Bade Baba darshan at Shri Kundalpur Siddha Kshetra for the Groom's family.",
    descriptionHindi:
      "वर पक्ष के परिवारजनों एवं अतिथियों हेतु श्री कुण्डलपुर सिद्ध क्षेत्र में बड़े बाबा के पावन दर्शन एवं आशीर्वाद।",
    side: "GROOM",
    category: "CEREMONY",
    image: "/images/temple/kundalpur-backdrop.jpg",
    mapsUrl: "https://maps.app.goo.gl/n6GQzr1mTPAm8dAF6",
    calendarEnabled: true,
  },

  // ── 31 JANUARY 2027 · SUNDAY · COMMON FOR BOTH SIDES (NEEMUCH) ──
  {
    id: "common-aashirwad-samaroh",
    title: "Aashirwad Samaroh & Pritibhoj (Reception)",
    titleHindi: "आशीर्वाद समारोह एवं प्रीतिभोज (स्वागत समारोह)",
    date: "2027-01-31",
    startTime: "11:30 AM onwards (Daytime)",
    venue: "Jai Jinendra Resort, New Indira Nagar, Neemuch (M.P.)",
    description:
      "A daytime Aashirwad Samaroh & pure sattvik Pritibhoj welcoming family and loved ones in Neemuch to bless Chirag & Anshu.",
    descriptionHindi:
      "जय जिनेन्द्र रिसॉर्ट, न्यू इंदिरा नगर, नीमच में चिराग एवं अंशु के शुभाशीष हेतु दिन का आशीर्वाद समारोह एवं प्रीतिभोज।",
    side: "COMMON",
    category: "RECEPTION",
    image: WEDDING_CONFIG.coupleAssets.seated,
    mapsUrl: "https://maps.app.goo.gl/qev1YoqHB7PaMcVa9",
    calendarEnabled: true,
  },
];

export interface EventDateDisplay {
  date: string;
  enDate: string;
  enDay: string;
  hiDate: string;
  hiDay: string;
}

export const EVENT_DATE_META: Record<string, EventDateDisplay> = {
  "2027-01-23": {
    date: "2027-01-23",
    enDate: "23 January 2027",
    enDay: "Saturday",
    hiDate: "23 जनवरी 2027",
    hiDay: "शनिवार",
  },
  "2027-01-24": {
    date: "2027-01-24",
    enDate: "24 January 2027",
    enDay: "Sunday",
    hiDate: "24 जनवरी 2027",
    hiDay: "रविवार",
  },
  "2027-01-25": {
    date: "2027-01-25",
    enDate: "25 January 2027",
    enDay: "Monday",
    hiDate: "25 जनवरी 2027",
    hiDay: "सोमवार",
  },
  "2027-01-26": {
    date: "2027-01-26",
    enDate: "26 January 2027",
    enDay: "Tuesday",
    hiDate: "26 जनवरी 2027",
    hiDay: "मंगलवार",
  },
  "2027-01-31": {
    date: "2027-01-31",
    enDate: "31 January 2027",
    enDay: "Sunday",
    hiDate: "31 जनवरी 2027",
    hiDay: "रविवार",
  },
};

/**
 * Centralized Event Visibility Filter:
 * - groom -> COMMON + GROOM
 * - bride -> COMMON + BRIDE (never exposes groom-only Neemuch functions)
 */
export function filterEventsByGuestSide(
  events: WeddingEvent[],
  guestSide: GuestSide
): WeddingEvent[] {
  if (guestSide === "groom") {
    return events.filter((e) => e.side === "COMMON" || e.side === "GROOM");
  }
  return events.filter((e) => e.side === "COMMON" || e.side === "BRIDE");
}

export function getSideBadgeMeta(side: EventSide): {
  en: string;
  hi: string;
  tone: string;
} {
  switch (side) {
    case "GROOM":
      return {
        en: "Groom's Side",
        hi: "वर पक्ष",
        tone: "border-maroon/35 bg-maroon/10 text-maroon",
      };
    case "BRIDE":
      return {
        en: "Bride's Side",
        hi: "वधू पक्ष",
        tone: "border-foliage/45 bg-foliage/15 text-burgundy",
      };
    default:
      return {
        en: "Both Families",
        hi: "दोनों पक्ष",
        tone: "border-gold/50 bg-gold/15 text-burgundy",
      };
  }
}
