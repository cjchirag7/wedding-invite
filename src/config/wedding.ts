import type { BilingualText, GuestSide } from "@/types/wedding";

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
    hi: "चक्रवर्ती विवाहोत्सव",
  } satisfies BilingualText,
  sacredGreeting: "॥ श्री पार्श्वनाथाय नमः ॥",
  sacredGreetingSecondary: "॥ श्री मुनिसुव्रत जिनेन्द्राय नमः ॥",
  mangalacharan:
    "मंगलं भगवान वीरो, मंगलं गौतमो गणी। मंगलं कुंद कुंदाद्यो, जैन धर्मोस्तु मंगलम्॥",
  guruBlessings: {
    hi: "108 मुनि श्री सुविवेक सागरजी महाराज एवं समाधिस्थ आर्यिका 105 श्री अचलमती माताजी की अनुकम्पा एवं आशीर्वाद से",
    en: "With the divine grace and blessings of 108 Muni Shri Suvivek Sagarji Maharaj and Samadhistha Aryika 105 Shri Achalmati Mataji",
  } satisfies BilingualText,
  families: {
    groom: {
      prefix: { en: "Ayushman", hi: "आयुष्मान" } satisfies BilingualText,
      name: { en: "Chirag", hi: "चिराग" } satisfies BilingualText,
      grandparents: {
        en: "Grandson of Smt. Nirmala & Shri Surendra Kumar Kuniya",
        hi: "सुपौत्र : श्रीमती निर्मला – श्री सुरेन्द्र कुमार कुणिया",
      } satisfies BilingualText,
      parents: {
        en: "Son of Smt. Nisha & Shri Swastik Kuniya",
        hi: "सुपुत्र : श्रीमती निशा – श्री स्वस्तिक कुणिया",
      } satisfies BilingualText,
      city: { en: "Neemuch (M.P.)", hi: "नीमच (म.प्र.)" } satisfies BilingualText,
      familyName: { en: "Kuniya Parivar", hi: "कुणिया परिवार" } satisfies BilingualText,
    },
    bride: {
      prefix: { en: "Ayushmati", hi: "आयुष्मती" } satisfies BilingualText,
      name: { en: "Anshu", hi: "अंशु" } satisfies BilingualText,
      grandparents: {
        en: "Granddaughter of Smt. Jayantibai & Late Shri Chandrakumarji Singhai",
        hi: "सुपौत्री : श्रीमती जयंतीबाई – स्व. श्री चन्द्रकुमारजी सिंघई",
      } satisfies BilingualText,
      parents: {
        en: "Daughter of Smt. Navlesh & Shri Pradeepkumarji Singhai",
        hi: "सुपुत्री : श्रीमती नवलेश – श्री प्रदीपकुमारजी सिंघई",
      } satisfies BilingualText,
      city: { en: "Hatta, Dist. Damoh (M.P.)", hi: "हटा, जिला दमोह (म.प्र.)" } satisfies BilingualText,
      familyName: { en: "Singhai Parivar", hi: "सिंघई परिवार" } satisfies BilingualText,
    },
  },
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
    hi: "॥ शुभ मंगल पत्र ॥",
    en: "Cordial Invitation",
  } satisfies BilingualText,
  invitationMessage: {
    hi: [
      "परम स्नेही स्वजन, अत्यंत हर्ष एवं आध्यात्मिक उल्लास के साथ आपको हमारे प्रिय चिराग एवं अंशु के चक्रवर्ती विवाहोत्सव पर सादर आमंत्रित करते हैं।",
      "कृपया सपरिवार पधारकर वर-वधू को शुभाशीर्वाद प्रदान कर हमें अनुगृहीत करें। आपकी मंगलमयी उपस्थिति सादर प्रार्थनीय है।",
    ],
    en: [
      "With immense joy and gratitude, we cordially invite you and your family to celebrate the sacred Chakravarti Vivah of Chirag and Anshu.",
      "Your gracious presence and heartfelt blessings for the couple will make this auspicious occasion truly memorable.",
    ],
  },
  diningTraditionNote: {
    hi: "चक्रवर्ती विवाह परंपरा के अनुसार संपूर्ण वैवाहिक कार्यक्रमों में रात्रि भोजन निषेध रहेगा।",
    en: "In keeping with Chakravarti Vivah tradition, dining after sunset (Ratri Bhojan) is kindly avoided throughout all wedding celebrations.",
  } satisfies BilingualText,
  timezone: "Asia/Kolkata",
  dates: {
    mainWedding: {
      en: "25 – 26 January 2027",
      hi: "25 – 26 जनवरी 2027",
      upperEn: "25 – 26 JANUARY 2027",
      isoStartDate: "2027-01-25",
      isoEndDate: "2027-01-26",
    },
    groomReception: {
      en: "31 January 2027 · 11:30 AM onwards",
      hi: "31 जनवरी 2027 · प्रातः 11:30 बजे से",
      upperEn: "31 JANUARY 2027 – RECEPTION (11:30 AM)",
      isoDate: "2027-01-31",
    },
    brideReception: {
      en: "26 January 2027 · 11:00 AM onwards",
      hi: "26 जनवरी 2027 · प्रातः 11:00 बजे से",
      upperEn: "26 JANUARY 2027 – RECEPTION (11:00 AM)",
      isoDate: "2027-01-26",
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
      en: "Jai Jinendra Resort, New Indira Nagar, Neemuch (M.P.)",
      hi: "जय जिनेन्द्र रिसॉर्ट, न्यू इंदिरा नगर, नीमच (म.प्र.)",
      upperShortEn: "JAI JINENDRA RESORT, NEEMUCH",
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
    suggestedDomain: "https://anshuwedschirag.in",
  },
} as const;

/**
 * Returns couple names, family lineage order, and invitation copy ordered by family tradition:
 * - Groom's invite: Chirag first, then Anshu (Groom's family first)
 * - Bride's invite: Anshu first, then Chirag (Bride's family first)
 */
export function getOrderedCouple(guestSide: GuestSide) {
  if (guestSide === "bride") {
    return {
      first: WEDDING_CONFIG.couple.bride,
      second: WEDDING_CONFIG.couple.groom,
      displayTitle: "ANSHU ❤️ CHIRAG",
      displayTitleHindi: "अंशु ❤️ चिराग",
      ampersandTitle: "Anshu & Chirag",
      seoTitle: "Anshu ❤️ Chirag | Chakravarti Vivah 2027",
      firstFamily: WEDDING_CONFIG.families.bride,
      secondFamily: WEDDING_CONFIG.families.groom,
      invitationMessage: {
        hi: [
          "परम स्नेही स्वजन, अत्यंत हर्ष एवं आध्यात्मिक उल्लास के साथ आपको हमारी प्रिय अंशु एवं चिराग के चक्रवर्ती विवाहोत्सव पर सादर आमंत्रित करते हैं।",
          "कृपया सपरिवार पधारकर वधू-वर को शुभाशीर्वाद प्रदान कर हमें अनुगृहीत करें। आपकी मंगलमयी उपस्थिति सादर प्रार्थनीय है।",
        ],
        en: [
          "With immense joy and gratitude, we cordially invite you and your family to celebrate the sacred Chakravarti Vivah of Anshu and Chirag.",
          "Your gracious presence and heartfelt blessings for the couple will make this auspicious occasion truly memorable.",
        ],
      },
    };
  }

  return {
    first: WEDDING_CONFIG.couple.groom,
    second: WEDDING_CONFIG.couple.bride,
    displayTitle: WEDDING_CONFIG.couple.displayTitle,
    displayTitleHindi: WEDDING_CONFIG.couple.displayTitleHindi,
    ampersandTitle: "Chirag & Anshu",
    seoTitle: WEDDING_CONFIG.seo.title,
    firstFamily: WEDDING_CONFIG.families.groom,
    secondFamily: WEDDING_CONFIG.families.bride,
    invitationMessage: WEDDING_CONFIG.invitationMessage,
  };
}
