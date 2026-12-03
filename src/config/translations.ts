import type { BilingualText, GuestSide, LanguageMode } from "@/types/wedding";

export const UI_COPY = {
  languageLabels: {
    en: "English",
    hi: "हिंदी",
  } satisfies Record<LanguageMode, string>,
  book: {
    sacredTop: {
      hi: "॥ श्री पार्श्वनाथाय नमः ॥",
      en: "॥ श्री पार्श्वनाथाय नमः ॥",
    } satisfies BilingualText,
    tapToOpen: {
      en: "Tap to Open",
      hi: "निमंत्रण खोलें",
    } satisfies BilingualText,
    ariaOpenBook:
      "Open the 3D wedding invitation book for Chirag and Anshu's Chakravarti Vivah",
    replayBook: {
      en: "Close Cover",
      hi: "आवरण बंद करें",
    } satisfies BilingualText,
    scrollPrompt: {
      en: "Scroll to reveal the date",
      hi: "तिथि देखने के लिए नीचे स्क्रॉल करें",
    } satisfies BilingualText,
  },
  firstPage: {
    pilgrimageBadge: {
      en: "Blessed by Shri Kundalpur Bade Baba Siddha Kshetra",
      hi: "श्री कुण्डलपुर बड़े बाबा सिद्ध क्षेत्र के पावन सान्निध्य में",
    } satisfies BilingualText,
    mainWeddingLabel: {
      en: "Sacred Wedding",
      hi: "पावन विवाह समारोह",
    } satisfies BilingualText,
    receptionLabel: {
      en: "Reception",
      hi: "स्वागत समारोह",
    } satisfies BilingualText,
    portraitCaption: {
      en: "In Traditional Hathkargha Khadi Wedding Attire",
      hi: "पारंपरिक हथकरघा खादी विवाह परिधान में",
    } satisfies BilingualText,
  },
  countdown: {
    heading: {
      en: "Counting Down to the Auspicious Day",
      hi: "शुभ विवाह दिवस की प्रतीक्षा में",
    } satisfies BilingualText,
    note: {
      en: "26 January 2027 · 9:00 AM · Chakravarti Vivah & Pheras, Hatta (IST)",
      hi: "26 जनवरी 2027 · प्रातः 9:00 · चक्रवर्ती विवाह एवं फेरे, हटा",
    } satisfies BilingualText,
    units: {
      days: { en: "Days", hi: "दिन" } satisfies BilingualText,
      hours: { en: "Hours", hi: "घंटे" } satisfies BilingualText,
      minutes: { en: "Minutes", hi: "मिनट" } satisfies BilingualText,
      seconds: { en: "Seconds", hi: "सेकंड" } satisfies BilingualText,
    },
    celebrating: {
      en: "The Sacred Chakravarti Vivah Celebrations Have Begun",
      hi: "चक्रवर्ती विवाह का पावन उत्सव प्रारंभ हो चुका है",
    } satisfies BilingualText,
  },
  saveTheDate: {
    eyebrow: {
      en: "Save the Date",
      hi: "शुभ तिथि सहेजें",
    } satisfies BilingualText,
    heading: {
      en: "The Golden Scroll",
      hi: "स्वर्ण आमंत्रण पत्र",
    } satisfies BilingualText,
    pullPrompt: {
      en: "Pull to Reveal the Wedding Date",
      hi: "तिथि जानने के लिए नीचे खींचें",
    } satisfies BilingualText,
    pullHint: {
      en: "Drag the golden tassel downward or tap to unroll",
      hi: "सुनहरे लटकन को नीचे खींचें या खोलने के लिए टैप करें",
    } satisfies BilingualText,
    rollUp: {
      en: "Roll Scroll Back",
      hi: "पत्र पुनः लपेटें",
    } satisfies BilingualText,
    groomReceptionHindi: "31 जनवरी 2027 – आशीर्वाद समारोह (प्रातः 11:30) · नीमच",
    brideReceptionHindi: "26 जनवरी 2027 – स्वागत समारोह (प्रातः 11:00) · हटा",
    actions: {
      addToCalendar: {
        en: "Add to Calendar (.ics)",
        hi: "कैलेंडर में जोड़ें (.ics)",
      } satisfies BilingualText,
      googleCalendar: {
        en: "Google Calendar",
        hi: "गूगल कैलेंडर",
      } satisfies BilingualText,
      shareInvitation: {
        en: "Share Invitation",
        hi: "निमंत्रण साझा करें",
      } satisfies BilingualText,
      copyLink: {
        en: "Copy Website Link",
        hi: "लिंक कॉपी करें",
      } satisfies BilingualText,
      copiedStatus: {
        en: "Invitation link copied",
        hi: "आमंत्रण लिंक कॉपी हो गया",
      } satisfies BilingualText,
      copyFailedStatus: {
        en: "Could not copy link",
        hi: "लिंक कॉपी नहीं हो सका",
      } satisfies BilingualText,
      sharedStatus: {
        en: "Invitation shared",
        hi: "निमंत्रण साझा किया गया",
      } satisfies BilingualText,
      calendarDownloaded: {
        en: "Calendar file downloaded",
        hi: "कैलेंडर फ़ाइल डाउनलोड हो गई",
      } satisfies BilingualText,
    },
  },
  guestSelection: {
    eyebrow: {
      en: "Personalized Invitation",
      hi: "व्यक्तिगत स्वागत अनुभव",
    } satisfies BilingualText,
    question: {
      en: "Which side of the family are you joining us from?",
      hi: "आप किस परिवार की ओर से पधार रहे हैं?",
    } satisfies BilingualText,
    helper: {
      en: "This personalizes your wedding events and reception schedule. You can change your selection anytime.",
      hi: "इससे आपके परिवार से जुड़े कार्यक्रम एवं स्वागत समारोह का विवरण दिखाई देगा। आप इसे कभी भी बदल सकते हैं।",
    } satisfies BilingualText,
    switchLabel: {
      en: "Family View",
      hi: "परिवार पक्ष",
    } satisfies BilingualText,
    groomMainDescription: {
      en: "Includes Hatta wedding celebrations (25–26 Jan), Shri Kundalpur Darshan, and Neemuch Reception (31 Jan).",
      hi: "हटा विवाह समारोह (25–26 जनवरी), श्री कुण्डलपुर दर्शन एवं नीमच स्वागत समारोह (31 जनवरी) शामिल हैं।",
    } satisfies BilingualText,
    sides: {
      groom: {
        title: { en: "Groom's Family", hi: "वर पक्ष" } satisfies BilingualText,
        short: { en: "Groom's Side", hi: "वर पक्ष" } satisfies BilingualText,
        description: {
          en: "Includes Neemuch ceremonies (23–24 Jan), Hatta wedding celebrations (25–26 Jan), Shri Kundalpur Darshan, and Neemuch Reception (31 Jan).",
          hi: "नीमच के पारिवारिक कार्यक्रम (23–24 जनवरी), हटा विवाह समारोह (25–26 जनवरी), श्री कुण्डलपुर दर्शन एवं नीमच स्वागत समारोह (31 जनवरी) शामिल हैं।",
        } satisfies BilingualText,
      },
      bride: {
        title: { en: "Bride's Family", hi: "वधू पक्ष" } satisfies BilingualText,
        short: { en: "Bride's Side", hi: "वधू पक्ष" } satisfies BilingualText,
        description: {
          en: "Includes Hatta wedding celebrations (25–26 Jan) and the Bride's side Reception on 26 Jan (11:00 AM onwards) in Hatta.",
          hi: "हटा में होने वाले विवाह समारोह (25–26 जनवरी) एवं 26 जनवरी (प्रातः 11:00 बजे से) का स्वागत समारोह शामिल है।",
        } satisfies BilingualText,
      },
    } satisfies Record<
      GuestSide,
      { title: BilingualText; short: BilingualText; description: BilingualText }
    >,
    qrSection: {
      trigger: {
        en: "Shareable Family QR Codes",
        hi: "परिवार अनुसार क्यूआर (QR) कोड",
      } satisfies BilingualText,
      heading: {
        en: "Direct QR Codes for Each Family",
        hi: "प्रत्येक परिवार के लिए प्रत्यक्ष क्यूआर कोड",
      } satisfies BilingualText,
      subtitle: {
        en: "Guests scanning a QR code directly enter their tailored wedding experience without selecting manually.",
        hi: "इन क्यूआर कोड को स्कैन करने पर अतिथि सीधे अपने परिवार के अनुरूप निमंत्रण अनुभव में प्रवेश करेंगे।",
      } satisfies BilingualText,
      copyUrl: { en: "Copy Link", hi: "लिंक कॉपी करें" } satisfies BilingualText,
      downloadSvg: { en: "Download SVG", hi: "SVG डाउनलोड" } satisfies BilingualText,
      copied: { en: "Link copied", hi: "लिंक कॉपी हुआ" } satisfies BilingualText,
    },
  },
  events: {
    eyebrow: {
      en: "Wedding Celebrations & Schedule",
      hi: "विवाह समारोह एवं कार्यक्रम",
    } satisfies BilingualText,
    heading: {
      en: "Sacred Celebrations & Itinerary",
      hi: "मंगल कार्यक्रम एवं यात्रा विवरण",
    } satisfies BilingualText,
    carouselHint: {
      en: "Swipe cards left or right · Switch to Day-by-Day Schedule anytime",
      hi: "कार्ड को दाएँ-बाएँ स्वाइप करें · तिथिवार सूची कभी भी देखें",
    } satisfies BilingualText,
    viewCards: {
      en: "Swipe Cards",
      hi: "चित्र कार्ड",
    } satisfies BilingualText,
    viewSchedule: {
      en: "Day-by-Day Schedule",
      hi: "तिथिवार सूची",
    } satisfies BilingualText,
    timelineHeading: {
      en: "Detailed Day-by-Day Timeline",
      hi: "तिथिवार विस्तृत कार्यक्रम",
    } satisfies BilingualText,
    viewDetails: {
      en: "View Details",
      hi: "विवरण देखें",
    } satisfies BilingualText,
    timeTba: {
      en: "Timing to be updated",
      hi: "समय शीघ्र अद्यतन होगा",
    } satisfies BilingualText,
    addToCalendar: {
      en: "Add to Calendar",
      hi: "कैलेंडर में जोड़ें",
    } satisfies BilingualText,
    openMaps: {
      en: "Google Maps",
      hi: "गूगल मैप्स",
    } satisfies BilingualText,
    changeSide: {
      en: "Switch Family Side",
      hi: "परिवार पक्ष बदलें",
    } satisfies BilingualText,
    categories: {
      CEREMONY: { en: "Ceremony", hi: "संस्कार" },
      TRAVEL: { en: "Travel", hi: "यात्रा" },
      RECEPTION: { en: "Reception", hi: "स्वागत समारोह" },
      OTHER: { en: "Celebration", hi: "उत्सव" },
    },
  },
  sanctum: {
    heading: {
      en: "Rooted in Devotion & Jinendra Blessings",
      hi: "जिनेंद्र भगवान के पावन आशीर्वाद से",
    } satisfies BilingualText,
    caption: {
      en: "A sacred union, rooted in Jain values, celebrated with the blessings of Jinendra Bhagwan.",
      hi: "जैन संस्कारों में निहित एक पावन मिलन, जिनेंद्र भगवान के आशीर्वाद के साथ।",
    } satisfies BilingualText,
    parshwanathLabel: {
      en: "Bhagwan Shri Parshwanath",
      hi: "भगवान श्री पार्श्वनाथ",
    } satisfies BilingualText,
    motionControl: {
      pause: {
        en: "Pause Petals",
        hi: "पंखुड़ियाँ रोकें",
      } satisfies BilingualText,
      resume: {
        en: "Resume Petals",
        hi: "पंखुड़ियाँ चलाएँ",
      } satisfies BilingualText,
    },
  },
} as const;
