import type { BilingualText } from "@/types/wedding";

export interface SacredRitualItem {
  id: string;
  order: string;
  title: BilingualText;
  sanskritSubtitle: BilingualText;
  description: BilingualText;
  symbol: "kalash" | "stream" | "lotus" | "flame" | "hands" | "circles";
}

export const SACRED_RITUALS_CONTENT = {
  eyebrow: {
    en: "Sacred Rituals · Visual Storytelling",
    hi: "पावन वैवाहिक संस्कार",
  } satisfies BilingualText,
  heading: {
    en: "Six Devotional Steps of Chakravarti Vivah",
    hi: "चक्रवर्ती विवाह के पावन संस्कार",
  } satisfies BilingualText,
  intro: {
    en: "Each ceremony unfolds in calm devotion before Jinendra Bhagwan—honoring purity, peace, gratitude, and lifelong spiritual companionship.",
    hi: "प्रत्येक संस्कार जिनेंद्र भगवान के शांत, भक्तिमय सान्निध्य में संपन्न होता है—शुद्धता, शांति, कृतज्ञता एवं आजीवन धर्म-सहचर्य का प्रतीक।",
  } satisfies BilingualText,
  rituals: [
    {
      id: "abhishek",
      order: "01",
      title: { en: "Abhishek", hi: "अभिषेक" },
      sanskritSubtitle: {
        en: "Sacred Bathing of Jinendra Bhagwan",
        hi: "जिनेन्द्र प्रभु का पावन अभिषेक",
      },
      description: {
        en: "The auspicious morning begins with Jinendra Abhishek, offering pure consecrated water with devotion and humility to purify body, mind, and intention.",
        hi: "शुभ प्रातः का आरंभ जिनेंद्र भगवान के पावन अभिषेक से होता है—शुद्ध जल से भक्तिपूर्वक पूजन कर मन, वचन और कर्म की शुद्धि का संकल्प।",
      },
      symbol: "kalash",
    },
    {
      id: "shantidhara",
      order: "02",
      title: { en: "Shantidhara", hi: "शांतिधारा" },
      sanskritSubtitle: {
        en: "Stream of Universal Peace & Well-being",
        hi: "विश्व शांति एवं मंगल कामना की धारा",
      },
      description: {
        en: "A serene continuous stream of pure water accompanied by peaceful Jain mantras invoking harmony, health, and tranquility for both families and all living beings.",
        hi: "मंगल शांति मंत्रों के उच्चारण के साथ अविरल शुद्ध जलधारा, जो दोनों परिवारों एवं समस्त प्राणी मात्र के कल्याण और शांति की कामना करती है।",
      },
      symbol: "stream",
    },
    {
      id: "vidhan-pujan",
      order: "03",
      title: { en: "Vidhan / Pujan", hi: "विधान / पूजन" },
      sanskritSubtitle: {
        en: "Devotional Worship & Offerings",
        hi: "भक्तिमय देव-शास्त्र-गुरु पूजन",
      },
      description: {
        en: "Reverent Jain Pujan and Vidhan with traditional Ashtadravya offerings expressing gratitude toward the Tirthankaras and seeking spiritual blessings for the new home.",
        hi: "अष्टद्रव्य समर्पण के साथ देव-शास्त्र-गुरु की भक्तिमय आराधना एवं नवदंपति के मंगलमय गृहस्थ जीवन हेतु शुभाशीष की प्रार्थना।",
      },
      symbol: "lotus",
    },
    {
      id: "havan",
      order: "04",
      title: { en: "Havan", hi: "हवन" },
      sanskritSubtitle: {
        en: "Sacred Offering of Devotion & Purity",
        hi: "पावन आहुति एवं वातावरण शुद्धि",
      },
      description: {
        en: "Performed in accordance with peaceful Jain ceremony traditions, dedicating fragrant sacred offerings with prayers for righteousness, warmth, and auspiciousness.",
        hi: "जैन वैवाहिक परंपरा के अनुरूप पावन मंत्रोच्चार एवं सुगंधित द्रव्यों से मंगल आहुति, धर्म और सद्भाव की कामना के साथ।",
      },
      symbol: "flame",
    },
    {
      id: "panigrahan",
      order: "05",
      title: { en: "Panigrahan", hi: "पाणिग्रहण" },
      sanskritSubtitle: {
        en: "Sacred Joining of Hands",
        hi: "आजीवन साथ का मंगल संकल्प",
      },
      description: {
        en: "With the heartfelt blessings of parents and elders, the bride and groom join hands—accepting one another as lifelong companions in joy, duty, and dharma.",
        hi: "माता-पिता एवं वरिष्ठजनों के पावन आशीर्वाद के साथ वर-वधू एक-दूसरे का हाथ थामकर जीवन भर के स्नेह, सम्मान व धर्म-सहचर्य को स्वीकार करते हैं।",
      },
      symbol: "hands",
    },
    {
      id: "seven-pheras",
      order: "06",
      title: { en: "Seven Pheras", hi: "सप्तपदी / सात फेरे" },
      sanskritSubtitle: {
        en: "Seven Sacred Circles of Lifelong Vows",
        hi: "सात पावन वचनों के मंगल फेरे",
      },
      description: {
        en: "Seven serene circumambulations symbolizing shared values, mutual respect, spiritual growth, and enduring devotion between two souls walking one sacred path.",
        hi: "सात पावन परिक्रमाएँ, जो परस्पर विश्वास, सम्मान, धर्मानुकूल जीवन और दो आत्माओं की अखंड सहयात्रा का प्रतीक हैं।",
      },
      symbol: "circles",
    },
  ] satisfies SacredRitualItem[],
} as const;
