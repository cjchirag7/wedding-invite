import { WEDDING_CONFIG } from "@/config/wedding";
import type { VenueInfo } from "@/types/wedding";

/**
 * Single source of truth for verified official Google Maps links shared across
 * both the Venues section and the Events schedule.
 */
export const VENUE_MAPS_URLS = {
  mangalikBhawanNeemuch: "https://maps.app.goo.gl/7AWd85PVX8voTbZ77",
  parshwanathMandirNeemuch: "https://maps.app.goo.gl/3QKoVwRLzQgFLxps8",
  parshwanathMandirHatta: "https://maps.app.goo.gl/BfT3cjyr2Y9nuy2B7",
  akashPalaceHatta: "https://maps.app.goo.gl/ksk5nyqxr7G8uanK9",
  trimurtiMandirHatta: "https://maps.app.goo.gl/fjgy8fuiJGA3Wscw7",
  kundalpur: "https://maps.app.goo.gl/n6GQzr1mTPAm8dAF6",
  jaiJinendraResortNeemuch: "https://maps.app.goo.gl/qev1YoqHB7PaMcVa9",
} as const;

/**
 * Centralized Venues Configuration with verified addresses and official Google Maps links.
 * Visibility:
 * - Akash Palace & Trimurti Mandir: COMMON (Hatta)
 * - Shri Kundalpur Siddha Kshetra & Jai Jinendra Resort (Neemuch 31 Jan Reception): GROOM only
 */
export const VENUES_LIST: VenueInfo[] = [
  {
    id: "akash-palace-hatta",
    name: {
      en: "Akash Palace Marriage Garden",
      hi: "आकाश पैलेस मैरिज गार्डन, हटा",
    },
    subtitle: {
      en: "25 January 2027 · Lagna Dastur, Ring Ceremony, Haldi & Var Nikasi",
      hi: "25 जनवरी 2027 · लग्न दस्तूर, रिंग सेरेमनी, हल्दी एवं वर निकासी",
    },
    region: {
      en: "Hatta, District Damoh (M.P.)",
      hi: "हटा, जिला दमोह (म.प्र.)",
    },
    address: {
      en: "Akash Palace Marriage Garden, Hatta-Panna Road, Near Govt. Hospital, Hatta, District Damoh, Madhya Pradesh",
      hi: "आकाश पैलेस मैरिज गार्डन, हटा-पन्ना रोड, शासकीय चिकित्सालय के पास, हटा, जिला दमोह, मध्य प्रदेश",
    },
    addressVerified: true,
    travelNotes: {
      en: "Nearest Railway Station: Damoh · Nearest Airports: Khajuraho, Jabalpur",
      hi: "निकटतम रेलवे स्टेशन: दमोह · निकटतम हवाई अड्डे: खजुराहो, जबलपुर",
    },
    mapsQuery: "Akash Palace Marriage Garden, Hatta, Madhya Pradesh",
    mapsUrl: VENUE_MAPS_URLS.akashPalaceHatta,
    image: WEDDING_CONFIG.coupleAssets.hero,
    side: "COMMON",
  },
  {
    id: "trimurti-mandir-hatta",
    name: {
      en: "Shri Adinath Trimurti Digambar Jain Mandir",
      hi: "श्री आदिनाथ त्रिमूर्ति दिगंबर जैन मंदिर, हटा",
    },
    subtitle: {
      en: "26 January 2027 · Abhishek, Shantidhara, Vidhan & Chakravarti Vivah",
      hi: "26 जनवरी 2027 · अभिषेक, शांतिधारा, विधान एवं चक्रवर्ती विवाह",
    },
    region: {
      en: "Hatta, District Damoh (M.P.)",
      hi: "हटा, जिला दमोह (म.प्र.)",
    },
    address: {
      en: "Shri Adinath Trimurti Digambar Jain Mandir, Hatta, District Damoh, Madhya Pradesh",
      hi: "श्री आदिनाथ त्रिमूर्ति दिगंबर जैन मंदिर, हटा, जिला दमोह, मध्य प्रदेश",
    },
    addressVerified: true,
    travelNotes: {
      en: "Main Chakravarti Vivah ceremony begins 7:00 AM onwards with Abhishek & Shantidhara.",
      hi: "मुख्य चक्रवर्ती विवाह समारोह प्रातः 07:00 बजे से अभिषेक एवं शांतिधारा के साथ प्रारंभ।",
    },
    mapsQuery: "Shri Adinath Trimurti Digambar Jain Mandir, Hatta, Madhya Pradesh",
    mapsUrl: VENUE_MAPS_URLS.trimurtiMandirHatta,
    image: WEDDING_CONFIG.coupleAssets.ritual,
    side: "COMMON",
  },
  {
    id: "kundalpur",
    name: {
      en: "Shri Kundalpur Siddha Kshetra",
      hi: "श्री कुण्डलपुर सिद्ध क्षेत्र, दमोह",
    },
    subtitle: {
      en: "26 January 2027 · Sacred Bade Baba Darshan & Pilgrimage",
      hi: "26 जनवरी 2027 · श्री बड़े बाबा दर्शन एवं पावन तीर्थ यात्रा",
    },
    region: {
      en: "District Damoh (M.P.)",
      hi: "जिला दमोह (म.प्र.)",
    },
    address: {
      en: "Shri Digambar Jain Siddha Kshetra Kundalpur, District Damoh, Madhya Pradesh",
      hi: "श्री दिगंबर जैन सिद्ध क्षेत्र कुण्डलपुर, जिला दमोह, मध्य प्रदेश",
    },
    addressVerified: true,
    travelNotes: {
      en: "Sacred Digambar Jain Siddha Kshetra near Hatta for Bade Baba darshan and blessings.",
      hi: "हटा के समीप स्थित पावन दिगंबर जैन सिद्ध क्षेत्र, बड़े बाबा के दर्शन एवं आशीर्वाद हेतु।",
    },
    mapsQuery: "Shri Kundalpur Siddha Kshetra, Damoh, Madhya Pradesh",
    mapsUrl: VENUE_MAPS_URLS.kundalpur,
    image: "/images/temple/kundalpur-backdrop.jpg",
    side: "GROOM",
  },
  {
    id: "jai-jinendra-resort-neemuch",
    name: {
      en: "Jai Jinendra Resort, Neemuch",
      hi: "जय जिनेन्द्र रिसॉर्ट, नीमच",
    },
    subtitle: {
      en: "31 January 2027 · 11:30 AM onwards · Aashirwad Samaroh & Pritibhoj",
      hi: "31 जनवरी 2027 · प्रातः 11:30 बजे से · आशीर्वाद समारोह एवं प्रीतिभोज",
    },
    region: {
      en: "Neemuch (M.P.)",
      hi: "नीमच (म.प्र.)",
    },
    address: {
      en: "Jai Jinendra Resort, New Indira Nagar, Neemuch, Madhya Pradesh",
      hi: "जय जिनेन्द्र रिसॉर्ट, न्यू इंदिरा नगर, नीमच, मध्य प्रदेश",
    },
    addressVerified: true,
    travelNotes: {
      en: "Daytime Aashirwad Samaroh & pure sattvik Pritibhoj reception in Neemuch.",
      hi: "नीमच में दिन का आशीर्वाद समारोह एवं शुद्ध सात्विक प्रीतिभोज।",
    },
    mapsQuery: "Jai Jinendra Resort, New Indira Nagar, Neemuch, Madhya Pradesh",
    mapsUrl: VENUE_MAPS_URLS.jaiJinendraResortNeemuch,
    image: WEDDING_CONFIG.coupleAssets.seated,
    side: "GROOM",
  },
];
