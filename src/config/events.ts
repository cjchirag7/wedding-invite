import { VENUE_MAPS_URLS } from "@/config/venues";
import { WEDDING_CONFIG } from "@/config/wedding";
import type {
  EventSide,
  GroomInviteTier,
  GuestSide,
  WeddingEvent,
} from "@/types/wedding";

/**
 * Centralized Wedding Events Configuration aligned with the official Groom's Side
 * invitation PDF and Bride's Side reception schedule.
 *
 * Visibility Rules:
 * - GROOM: Groom's side functions in Neemuch (23–24 Jan), Shri Kundalpur Darshan (26 Jan),
 *          and Neemuch Reception (31 Jan) — hidden from Bride's side view.
 * - COMMON: Shared celebrations in Hatta (25–26 Jan) — Mayra & Var Nikasi separated cleanly.
 * - BRIDE: Bride's side Reception on 26 Jan (11:00 AM onwards) in Hatta.
 */
export const WEDDING_EVENTS: WeddingEvent[] = [
  // ── SATURDAY, 23 JANUARY 2027 · GROOM'S SIDE ONLY (NEEMUCH) ──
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
      "श्री पार्श्वनाथ दिगम्बर जैन मंदिर, नीमच में पावन पंच परमेष्ठी विधान एवं जिनेंद्र भक्ति के साथ विवाहोत्सव का मंगल शुभारंभ।",
    side: "GROOM",
    groomTiers: ["all"],
    category: "CEREMONY",
    image: "/images/temple/kundalpur-backdrop.jpg",
    mapsUrl: VENUE_MAPS_URLS.parshwanathMandirNeemuch,
    calendarEnabled: true,
  },
  {
    id: "groom-mehendi",
    title: "Mehendi",
    titleHindi: "मेहंदी",
    date: "2027-01-23",
    startTime: "2:00 PM onwards",
    venue: "Digambar Jain Mangalik Bhawan, Neemuch (M.P.)",
    description:
      "An afternoon of warmth, folk melodies, and joyful family celebration at Digambar Jain Mangalik Bhawan, Neemuch.",
    descriptionHindi:
      "दिगम्बर जैन मांगलिक भवन, नीमच में परिवारजनों के स्नेह और मंगल गीतों के मध्य मेहंदी समारोह।",
    side: "GROOM",
    groomTiers: ["all"],
    category: "OTHER",
    image: WEDDING_CONFIG.coupleAssets.seated,
    mapsUrl: VENUE_MAPS_URLS.mangalikBhawanNeemuch,
    calendarEnabled: true,
  },

  // ── SUNDAY, 24 JANUARY 2027 · GROOM'S SIDE ONLY (NEEMUCH) ──
  {
    id: "groom-dev-darshan",
    title: "Dev Darshan",
    titleHindi: "देव दर्शन",
    date: "2027-01-24",
    startTime: "8:15 AM",
    venue: "Digambar Jain Mangalik Bhawan, Neemuch (M.P.)",
    description:
      "Morning temple darshan and prayers seeking Jinendra Bhagwan's blessings ahead of the wedding ceremonies.",
    descriptionHindi:
      "प्रातः 08:15 बजे जिनेंद्र भगवान के पावन देव दर्शन एवं मंगल प्रार्थना।",
    side: "GROOM",
    groomTiers: ["all"],
    category: "CEREMONY",
    image: WEDDING_CONFIG.coupleAssets.walkingTemple,
    mapsUrl: VENUE_MAPS_URLS.mangalikBhawanNeemuch,
    calendarEnabled: true,
  },
  {
    id: "groom-vanak-mandapa",
    title: "Vanak & Mandapa",
    titleHindi: "वणाक एवं मांडपा",
    date: "2027-01-24",
    startTime: "10:30 AM",
    venue: "Digambar Jain Mangalik Bhawan, Neemuch (M.P.)",
    description:
      "Traditional Vanak and Mandapa ceremonies celebrated with family elders and joyful blessings in Neemuch.",
    descriptionHindi:
      "दिगम्बर जैन मांगलिक भवन, नीमच में पारंपरिक वणाक एवं मांडपा के मंगल संस्कार।",
    side: "GROOM",
    groomTiers: ["all"],
    category: "CEREMONY",
    image: WEDDING_CONFIG.coupleAssets.ritual,
    mapsUrl: VENUE_MAPS_URLS.mangalikBhawanNeemuch,
    calendarEnabled: true,
  },
  {
    id: "groom-baraat-prasthan",
    title: "Baraat Prasthan",
    titleHindi: "बारात प्रस्थान",
    date: "2027-01-24",
    startTime: "1:00 PM",
    venue: "Digambar Jain Mangalik Bhawan, Neemuch → Hatta, Dist. Damoh (M.P.)",
    description:
      "Joyous Baraat departure from Digambar Jain Mangalik Bhawan, Neemuch toward Hatta, District Damoh (M.P.).",
    descriptionHindi:
      "दिगम्बर जैन मांगलिक भवन, नीमच से हटा, जिला दमोह (म.प्र.) के लिए बारात का मंगल प्रस्थान।",
    side: "GROOM",
    groomTiers: ["all"],
    category: "TRAVEL",
    image: WEDDING_CONFIG.coupleAssets.kundalpur,
    mapsUrl: VENUE_MAPS_URLS.mangalikBhawanNeemuch,
    calendarEnabled: true,
  },

  // ── MONDAY, 25 JANUARY 2027 · COMMON FOR BOTH SIDES (HATTA) ──
  {
    id: "common-lagna-ring",
    title: "Lagna Dastur & Ring Ceremony",
    titleHindi: "लग्न दस्तूर एवं रिंग सेरेमनी",
    date: "2027-01-25",
    startTime: "10:00 AM",
    venue: "Akash Palace Marriage Garden, Hatta-Panna Road, Near Govt. Hospital, Hatta",
    description:
      "Formal Lagna Dastur and joyful Ring Ceremony uniting both families in Hatta.",
    descriptionHindi:
      "आकाश पैलेस मैरिज गार्डन, हटा में मंगल लग्न दस्तूर एवं रिंग सेरेमनी समारोह।",
    side: "COMMON",
    category: "CEREMONY",
    image: WEDDING_CONFIG.coupleAssets.hero,
    mapsUrl: VENUE_MAPS_URLS.akashPalaceHatta,
    calendarEnabled: true,
  },
  {
    id: "common-haldi-carnival",
    title: "Haldi Carnival",
    titleHindi: "हल्दी कार्निवल",
    date: "2027-01-25",
    startTime: "11:00 AM",
    venue: "Akash Palace Marriage Garden, Hatta-Panna Road, Near Govt. Hospital, Hatta",
    description:
      "A bright, festive morning Haldi celebration filled with laughter, floral showers, and family blessings.",
    descriptionHindi:
      "आकाश पैलेस मैरिज गार्डन, हटा में मंगलमयी एवं उल्लासमय हल्दी कार्निवल।",
    side: "COMMON",
    category: "OTHER",
    image: WEDDING_CONFIG.coupleAssets.seated,
    mapsUrl: VENUE_MAPS_URLS.akashPalaceHatta,
    calendarEnabled: true,
  },
  {
    id: "groom-mayra",
    title: "Mayra",
    titleHindi: "मायरा",
    date: "2027-01-25",
    startTime: "1:00 PM",
    venue: "Akash Palace Marriage Garden, Hatta-Panna Road, Near Govt. Hospital, Hatta",
    description:
      "Traditional Mayra ceremony celebrating the warm bond, affection, and heartfelt blessings of maternal family elders.",
    descriptionHindi:
      "आकाश पैलेस मैरिज गार्डन, हटा में ननिहाल पक्ष के स्नेह एवं पारंपरिक आशीर्वाद का पावन मायरा समारोह।",
    side: "GROOM",
    category: "CEREMONY",
    image: WEDDING_CONFIG.coupleAssets.walkingTemple,
    mapsUrl: VENUE_MAPS_URLS.akashPalaceHatta,
    calendarEnabled: true,
  },
  {
    id: "common-var-nikasi",
    title: "Var Nikasi",
    titleHindi: "वर निकासी",
    date: "2027-01-25",
    startTime: "3:00 PM",
    venue: "Akash Palace Marriage Garden, Hatta-Panna Road, Near Govt. Hospital, Hatta",
    description:
      "Traditional celebratory Var Nikasi procession with family and loved ones in Hatta.",
    descriptionHindi:
      "आकाश पैलेस मैरिज गार्डन, हटा से पारंपरिक एवं मंगलमय वर निकासी शोभायात्रा।",
    side: "COMMON",
    category: "CEREMONY",
    image: WEDDING_CONFIG.coupleAssets.kundalpur,
    mapsUrl: VENUE_MAPS_URLS.akashPalaceHatta,
    calendarEnabled: true,
  },
  {
    id: "common-bhakti-sandhya",
    title: "Bhakti Sandhya",
    titleHindi: "भक्ति संध्या",
    date: "2027-01-25",
    startTime: "7:00 PM",
    venue: "Shri Parshwanath Digambar Jain Mandir, Hatta (M.P.)",
    description:
      "An uplifting devotional evening of Jain bhajans and spiritual melodies presented by Ahinsa Jain & Party at Shri Parshwanath Digambar Jain Mandir, Hatta.",
    descriptionHindi:
      "श्री पार्श्वनाथ दिगम्बर जैन मंदिर, हटा में 'अहिंसा जैन एण्ड पार्टी' द्वारा भक्तिमय जिनेंद्र भजन संध्या।",
    side: "COMMON",
    category: "CEREMONY",
    image: "/images/temple/kundalpur-backdrop.jpg",
    mapsUrl: VENUE_MAPS_URLS.parshwanathMandirHatta,
    calendarEnabled: true,
    performer: {
      name: "Ahinsa Jain & Party",
      nameHindi: "अहिंसा जैन एण्ड पार्टी",
      instagramHandle: "@singer_ahinsa_jain",
      instagramUrl: "https://www.instagram.com/singer_ahinsa_jain/",
    },
  },

  // ── TUESDAY, 26 JANUARY 2027 · MAIN WEDDING CEREMONY + SIDE-SPECIFIC RECEPTION / DARSHAN ──
  {
    id: "common-chakravarti-vivah-pheras",
    title: "Chakravarti Vivah & Pheras (Main Wedding Ceremony)",
    titleHindi: "चक्रवर्ती विवाह एवं पावन फेरे (मुख्य विवाह समारोह)",
    date: "2027-01-26",
    startTime: "7:00 AM onwards",
    venue: "Shri Adinath Trimurti Mandir, Hatta (M.P.)",
    description:
      "Schedule: Abhishek & Shantidhara (7:00 AM) • Vidhan (8:00 AM) • Chakravarti Vivah & Pheras (9:00 AM) in the divine presence of Jinendra Bhagwan.",
    descriptionHindi:
      "कार्यक्रम समय: अभिषेक एवं शांतिधारा (प्रातः 07:00) • विधान (प्रातः 08:00) • चक्रवर्ती विवाह एवं फेरे (प्रातः 09:00), श्री आदिनाथ त्रिमूर्ति मंदिर, हटा।",
    side: "COMMON",
    category: "CEREMONY",
    image: WEDDING_CONFIG.coupleAssets.ritual,
    mapsUrl: VENUE_MAPS_URLS.trimurtiMandirHatta,
    calendarEnabled: true,
  },
  {
    id: "bride-reception-hatta",
    title: "Wedding Reception & Pritibhoj",
    titleHindi: "आशीर्वाद समारोह एवं प्रीतिभोज (रिसेप्शन)",
    date: "2027-01-26",
    startTime: "11:00 AM onwards",
    venue: "Akash Palace Marriage Garden, Hatta-Panna Road, Near Govt. Hospital, Hatta",
    description:
      "Warm daytime Wedding Reception and pure sattvik Pritibhoj hosted by the Bride's family in Hatta to celebrate and bless Anshu & Chirag.",
    descriptionHindi:
      "वधू पक्ष की ओर से हटा में अंशु एवं चिराग के शुभाशीष हेतु पावन स्वागत समारोह एवं शुद्ध सात्विक प्रीतिभोज (प्रातः 11:00 बजे से)।",
    side: "BRIDE",
    category: "RECEPTION",
    image: WEDDING_CONFIG.coupleAssets.seated,
    mapsUrl: VENUE_MAPS_URLS.akashPalaceHatta,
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
    mapsUrl: VENUE_MAPS_URLS.kundalpur,
    calendarEnabled: true,
  },

  // ── SUNDAY, 31 JANUARY 2027 · GROOM'S SIDE ONLY (NEEMUCH RECEPTION) ──
  {
    id: "groom-aashirwad-samaroh",
    title: "Aashirwad Samaroh & Pritibhoj (Reception)",
    titleHindi: "आशीर्वाद समारोह एवं प्रीतिभोज (रिसेप्शन)",
    date: "2027-01-31",
    startTime: "11:30 AM onwards",
    venue: "Jai Jinendra Resort, New Indira Nagar, Neemuch (M.P.)",
    description:
      "Daytime Aashirwad Samaroh & pure sattvik Pritibhoj (11:30 AM onwards) hosted by Kuniya Parivar in Neemuch to bless Chirag & Anshu.",
    descriptionHindi:
      "जय जिनेन्द्र रिसॉर्ट, न्यू इंदिरा नगर, नीमच में प्रातः 11:30 बजे से आपके आगमन तक आशीर्वाद समारोह एवं शुद्ध सात्विक प्रीतिभोज।",
    side: "GROOM",
    category: "RECEPTION",
    image: WEDDING_CONFIG.coupleAssets.seated,
    mapsUrl: VENUE_MAPS_URLS.jaiJinendraResortNeemuch,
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
 * - groom (tier "all")  -> COMMON + GROOM (all 5 days: 23, 24, 25, 26 & 31 Jan)
 * - groom (tier "main") -> COMMON + GROOM excluding 23–24 Jan (25, 26 & 31 Jan only)
 * - bride               -> COMMON + BRIDE (25–26 Jan Hatta & 26 Jan 11 AM Reception)
 */
export function filterEventsByGuestSide(
  events: WeddingEvent[],
  guestSide: GuestSide,
  groomTier: GroomInviteTier = "all"
): WeddingEvent[] {
  if (guestSide === "groom") {
    return events.filter((e) => {
      if (e.side !== "COMMON" && e.side !== "GROOM") return false;
      if (e.groomTiers && !e.groomTiers.includes(groomTier)) return false;
      return true;
    });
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
