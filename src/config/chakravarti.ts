import type { BilingualText } from "@/types/wedding";

export interface ChakravartiPillar {
  id: string;
  icon: "scripture" | "temple" | "rituals" | "ahimsa" | "khadi" | "pilgrimage";
  title: BilingualText;
  subtitle: BilingualText;
  summary: BilingualText;
  details: {
    en: string[];
    hi: string[];
  };
}

export const CHAKRAVARTI_CONTENT = {
  eyebrow: {
    en: "What Is Chakravarti Vivah?",
    hi: "चक्रवर्ती विवाह क्या है?",
  } satisfies BilingualText,
  heading: {
    en: "Beyond a Wedding – A Sacred Jain Tradition",
    hi: "विवाह से बढ़कर – एक पावन जैन परंपरा",
  } satisfies BilingualText,
  intro: {
    en: "Chakravarti Vivah celebrates marriage not merely as a social ceremony, but as a serene spiritual vow anchored in Jinendra devotion, simplicity, compassion, and family harmony.",
    hi: "चक्रवर्ती विवाह केवल एक सामाजिक उत्सव नहीं, बल्कि जिनेंद्र भक्ति, सादगी, अहिंसा और आध्यात्मिक मर्यादा पर आधारित एक पावन जीवन संकल्प है।",
  } satisfies BilingualText,
  pillars: [
    {
      id: "spiritual-foundation",
      icon: "scripture",
      title: {
        en: "Spiritual Foundation",
        hi: "आध्यात्मिक आधार",
      },
      subtitle: {
        en: "Inspired by Adipurana & Mahapurana",
        hi: "आदिपुराण एवं महापुराण से प्रेरित आदर्श",
      },
      summary: {
        en: "Draws inspiration from the noble ideals of righteous Chakravarti rulers depicted in classical Jain literature such as Adipurana and Mahapurana.",
        hi: "आदिपुराण एवं महापुराण जैसे जैन शास्त्रों में वर्णित धर्मनिष्ठ चक्रवर्ती आदर्शों से प्रेरणा लेता है।",
      },
      details: {
        en: [
          "In Jain traditional narratives, marriage is envisioned as a partnership in dharma, self-restraint, and mutual upliftment rather than mere material grandeur.",
          "Every step of the celebration centers on purity of thought, gratitude toward elders and teachers, and inner tranquility.",
        ],
        hi: [
          "जैन परंपरा में गृहस्थ जीवन को धर्म, संयम और परस्पर सद्भाव की सहयात्रा के रूप में देखा गया है।",
          "समारोह का प्रत्येक चरण आडंबर से दूर, भाव-शुद्धि, गुरुजनों के प्रति विनय और आत्मिक शांति पर केंद्रित होता है।",
        ],
      },
    },
    {
      id: "divine-presence",
      icon: "temple",
      title: {
        en: "Divine Presence of Jinendra Bhagwan",
        hi: "जिनेंद्र भगवान का पावन सान्निध्य",
      },
      subtitle: {
        en: "A Union Witnessed in Sanctity",
        hi: "जिनेन्द्र प्रभु की साक्षी में मंगल मिलन",
      },
      summary: {
        en: "Celebrating the union in the serene presence of Jinendra Bhagwan sanctifies the couple's vows with peace, humility, and spiritual mindfulness.",
        hi: "जिनेंद्र भगवान के पावन सान्निध्य में विवाह संपन्न होना दंपति के नवजीवन को शांति, विनय एवं मंगल आशीर्वाद प्रदान करता है।",
      },
      details: {
        en: [
          "Instead of loud revelry, the atmosphere honors the stillness of a Jinendra temple—allowing every prayer and blessing to resonate deeply.",
          "The couple begins their shared life seeking the eternal virtues of the Tirthankaras: non-violence, truthfulness, and compassion.",
        ],
        hi: [
          "शोरगुल के स्थान पर जिनालय की पावन शांति और भक्तिमय वातावरण में प्रत्येक मंत्र व आशीर्वाद हृदय तक पहुँचता है।",
          "वर-वधू तीर्थंकर प्रभु के आदर्शों—अहिंसा, सत्य और करुणा—को जीवन का मार्गदर्शक मानकर नई शुरुआत करते हैं।",
        ],
      },
    },
    {
      id: "sacred-rituals",
      icon: "rituals",
      title: {
        en: "Sacred Rituals",
        hi: "पावन वैवाहिक संस्कार",
      },
      subtitle: {
        en: "From Abhishek to the Seven Pheras",
        hi: "अभिषेक से सप्तपदी तक की मंगल विधि",
      },
      summary: {
        en: "A sequence of devotional Jain rites—Abhishek, Shantidhara, Vidhan / Pujan, Havan, Panigrahan, and the Seven Pheras—guides the ceremony.",
        hi: "अभिषेक, शांतिधारा, विधान/पूजन, हवन, पाणिग्रहण एवं सप्तपदी जैसे पावन संस्कार इस विवाह को दिव्य रूप देते हैं।",
      },
      details: {
        en: [
          "Abhishek & Shantidhara invoke peace and universal well-being at the auspicious start of the ceremony.",
          "Vidhan / Pujan and Havan express devotion and gratitude before Panigrahan (joining of hands) and the Seven Pheras, where the couple pledges lifelong companionship and shared spiritual values.",
        ],
        hi: [
          "अभिषेक एवं शांतिधारा से विश्व शांति और मंगल कामना के साथ समारोह का शुभारंभ होता है।",
          "विधान/पूजन तथा हवन के पश्चात पाणिग्रहण एवं सात फेरों के माध्यम से वर-वधू आजीवन साथ, विश्वास और धर्मपालन का संकल्प लेते हैं।",
        ],
      },
    },
    {
      id: "ahimsa-dietary",
      icon: "ahimsa",
      title: {
        en: "Ahimsa & Dietary Discipline",
        hi: "अहिंसा एवं सात्विक आहार मर्यादा",
      },
      subtitle: {
        en: "Mindful Living in Compassion",
        hi: "करुणा, संयम एवं शुद्ध सात्विक परंपरा",
      },
      summary: {
        en: "Rooted in Ahimsa (non-violence), the wedding observances honor pure vegetarian hospitality free from kandmool and mindful of daytime dining.",
        hi: "अहिंसा परमो धर्मः के भाव से प्रेरित, कंदमूल रहित शुद्ध सात्विक भोजन एवं सूर्यास्त पूर्व आहार मर्यादा का पालन।",
      },
      details: {
        en: [
          "Pure sattvik cuisine prepared with care, avoiding kandmool (root vegetables including onion, garlic, and potatoes).",
          "Respecting the observance of avoiding food after sunset (Ratri Bhojan Tyag) alongside fasting or Ekasana practices observed by the family.",
        ],
        hi: [
          "प्याज, लहसुन, आलू सहित कंदमूल से रहित शुद्ध, सात्विक एवं अहिंसक भोजन की व्यवस्था।",
          "सूर्यास्त के पश्चात भोजन त्याग (रात्रि भोजन त्याग) तथा परिवार की परंपरा अनुसार उपवास या एकासन साधना का सम्मान।",
        ],
      },
    },
    {
      id: "hathkargha-khadi",
      icon: "khadi",
      title: {
        en: "Traditional Hathkargha Khadi Attire",
        hi: "पारंपरिक हथकरघा खादी परिधान",
      },
      subtitle: {
        en: "Handspun Purity & Ahimsa Craft",
        hi: "हस्तनिर्मित शुद्धता एवं स्वावलंबन का प्रतीक",
      },
      summary: {
        en: "Chirag and Anshu honor non-violent handspun craft by wearing coordinated Hathkargha Khadi—traditional dhoti and dupatta for the groom, and an elegant saree for the bride.",
        hi: "चिराग एवं अंशु अहिंसक हस्तकला का सम्मान करते हुए समन्वित हथकरघा खादी परिधान—वर हेतु धोती-दुपट्टा एवं वधू हेतु साड़ी—धारण करेंगे।",
      },
      details: {
        en: [
          "Hathkargha Khadi represents purity, simplicity, and support for skilled rural handloom artisans creating cruelty-free natural fabrics.",
          "Its quiet elegance harmonizes dignity with spiritual grace throughout the sacred temple rituals.",
        ],
        hi: [
          "हथकरघा खादी शुद्धता, अहिंसा और पारंपरिक भारतीय बुनकरों के श्रम के प्रति सम्मान का प्रतीक है।",
          "इसकी सहज सौम्यता पावन मंदिर संस्कारों की आध्यात्मिक गरिमा के पूर्णतः अनुरूप है।",
        ],
      },
    },
    {
      id: "post-wedding-observances",
      icon: "pilgrimage",
      title: {
        en: "Post-Wedding Observances",
        hi: "विवाहोपरांत पावन साधना एवं तीर्थ दर्शन",
      },
      subtitle: {
        en: "Brahmacharya, Siddha Kshetra & Gruh Pravesh",
        hi: "सप्त दिवसीय ब्रह्मचर्य, सिद्ध क्षेत्र यात्रा एवं गृह प्रवेश",
      },
      summary: {
        en: "Following the wedding, the couple honors seven days of Brahmacharya and visits sacred Siddha Kshetras before celebrating Gruh Pravesh.",
        hi: "विवाह के उपरांत सात दिनों के ब्रह्मचर्य व्रत तथा पावन सिद्ध क्षेत्रों के दर्शन के पश्चात मंगल गृह प्रवेश संपन्न होता है।",
      },
      details: {
        en: [
          "Seven days of mindful Brahmacharya discipline cultivate spiritual serenity and gratitude at the threshold of married life.",
          "Pilgrimages to sacred Siddha Kshetras—beginning with Shri Kundalpur Bade Baba—precede the joyous Gruh Pravesh into the new home.",
        ],
        hi: [
          "नवविवाहित जीवन के आरंभ में सात दिनों का संयम एवं ब्रह्मचर्य भाव जीवन में आध्यात्मिक स्थिरता लाता है।",
          "श्री कुण्डलपुर बड़े बाबा सहित पावन सिद्ध क्षेत्रों के दर्शन व वंदना के पश्चात मंगल गृह प्रवेश किया जाता है।",
        ],
      },
    },
  ] satisfies ChakravartiPillar[],
} as const;
