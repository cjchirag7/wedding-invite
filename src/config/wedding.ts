import type { BilingualText } from "@/types/wedding";

export const WEDDING_CONFIG = {
  couple: {
    groom: {
      en: "Chirag",
      hi: "चिराग",
    } satisfies BilingualText,
    bride: {
      en: "Anshu",
      hi: "अंशु",
    } satisfies BilingualText,
    displayTitle: "CHIRAG ❤️ ANSHU",
    displayTitleHindi: "चिराग ❤️ अंशु",
  },
  style: {
    en: "Chakravarti Vivah",
    hi: "चक्रवर्ती विवाह",
  } satisfies BilingualText,
  sacredGreeting: "॥ श्री पार्श्वनाथाय नमः ॥",
  closingGreeting: "॥ जय जिनेन्द्र ॥",
  tagline: {
    en: "A Sacred Celebration of Love, Faith & Togetherness",
    hi: "प्रेम, आस्था एवं संगम का पावन उत्सव",
  } satisfies BilingualText,
  journeySubtitle: {
    en: "Two Souls, One Sacred Journey",
    hi: "दो आत्माएँ, एक पावन सफर",
  } satisfies BilingualText,
  invitationHeading: {
    hi: "सादर आमंत्रण",
    en: "Cordial Invitation",
  } satisfies BilingualText,
  invitationMessage: {
    hi: [
      "अत्यंत हर्ष एवं आध्यात्मिक उल्लास के साथ सूचित करते हैं कि हमारे प्रिय चिराग एवं अंशु के चक्रवर्ती विवाह समारोह का मंगल अवसर आया है।",
      "इस पावन अवसर पर आपकी गरिमामयी उपस्थिति एवं शुभाशीष सादर प्रार्थनीय है।",
    ],
    en: [
      "With immense joy and gratitude, we invite you to celebrate the sacred Chakravarti Vivah of Chirag and Anshu.",
      "Your gracious presence and blessings will make this auspicious occasion even more special.",
    ],
  },
  timezone: "Asia/Kolkata",
  dates: {
    mainWedding: {
      en: "25 – 26 January 2027",
      hi: "25 – 26 जनवरी 2027",
      upperEn: "25 – 26 JANUARY 2027",
      isoStartDate: "2027-01-25",
      isoEndDate: "2027-01-26",
    },
    reception: {
      en: "31 January 2027",
      hi: "31 जनवरी 2027",
      upperEn: "31 JANUARY 2027 – RECEPTION",
      isoDate: "2027-01-31",
    },
  },
  locations: {
    mainWedding: {
      en: "Hatta, District Damoh, Madhya Pradesh",
      hi: "हटा, जिला दमोह, मध्य प्रदेश",
      shortEn: "Hatta, Madhya Pradesh",
      shortHi: "हटा, मध्य प्रदेश",
      upperShortEn: "HATTA, MADHYA PRADESH",
    },
    pilgrimage: {
      en: "Shri Kundalpur Bade Baba Jain Temple · Siddha Kshetra",
      hi: "श्री कुण्डलपुर बड़े बाबा जैन मंदिर · सिद्ध क्षेत्र",
    },
    reception: {
      en: "Neemuch, Madhya Pradesh",
      hi: "नीमच, मध्य प्रदेश",
      upperShortEn: "NEEMUCH",
    },
  },
  coupleAssets: {
    hero: "/images/couple/couple-hero.jpg",
    walkingTemple: "/images/couple/couple-walking-temple.jpg",
    kundalpur: "/images/couple/couple-kundalpur.jpg",
    ritual: "/images/couple/couple-ritual.jpg",
    seated: "/images/couple/couple-seated.jpg",
    emblem: "/images/couple/couple-emblem.jpg",
  },
  seo: {
    title: "Chirag ❤️ Anshu | Chakravarti Vivah 2027",
    description:
      "Join us in celebrating the sacred Chakravarti Vivah of Chirag and Anshu, rooted in Jain traditions, devotion and blessings.",
    suggestedDomain: "https://chiraganshu.com",
  },
} as const;
