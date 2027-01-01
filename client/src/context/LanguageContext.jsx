import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const TRANSLATIONS = {
  en: {
    brandEn: 'YojanaSahayak',
    brandHi: 'योजना सहायक',
    tagline: 'Bilingual Government Scheme Assistant',
    searchPlaceholder: 'योजना का नाम खोजें / Search schemes...',
    searchBtn: 'Search',
    navHome: 'Home',
    navDashboard: 'Dashboard',
    navLogin: 'Login',
    navRegister: 'Register',
    navLogout: 'Logout',
    contrastLabel: 'High Contrast',
    heroBadge: '#GOVERNMENTSCHEMES / #SCHEMESFORYOU',
    heroTitle: 'Find Schemes For You',
    heroTitleSub: 'अपने लिए सरकारी योजनाएं खोजें',
    heroSubtitle:
      'Check eligibility for yourself, your parents, and your grandparents in simple Hindi or English.',
    heroCta: 'Find Schemes For You',
    heroSecondaryCta: 'Ask Yojana AI',
    statTotalLabel: 'Total Schemes Available',
    statCentralLabel: 'Central Schemes',
    statStatesLabel: 'States / UTs Covered',
    discoverHeading: 'Explore Government Schemes',
    discoverSubheading: 'Browse verified schemes by category, state, or central ministry',
    tabCategories: 'Categories',
    tabStates: 'States / UTs',
    tabMinistries: 'Central Ministries',
    schemesWord: 'Schemes',
    howTitle: 'How YojanaSahayak Works',
    howSubtitle: 'Simple 3-step guidance built for you and your elders',
    step1Title: 'Enter Family Details',
    step1Desc: 'Select Self, Mom, Dad, or Grandparents with simple age & state details.',
    step2Title: 'Ask in Hindi or English',
    step2Desc: 'Type or speak your question in everyday Hindi or English.',
    step3Title: 'View Verified Eligibility',
    step3Desc: 'See benefits, required documents, and the official PDF source page.',
    faqTitle: 'Frequently Asked Questions',
    faqSubtitle: 'Clear answers for citizens and senior citizens',
    askAiBtn: 'Ask Yojana AI / योजना पूछें',
    apiStatusLabel: 'Backend API Status',
    apiOnline: 'Connected',
    apiOffline: 'Unavailable',
    apiChecking: 'Checking...',
    loginTitle: 'Sign in to YojanaSahayak',
    registerTitle: 'Create your YojanaSahayak account',
    dashboardTitle: 'Your Family Dashboard',
    welcomeBack: 'Welcome back',
    emptyDashboardNote:
      'Your saved family profiles, scheme eligibility reports, and verified PDF citations will appear here.',
    disclaimer:
      'Guidance & pre-check only. Final eligibility and approval are decided by the relevant Government department.',
  },
  hi: {
    brandEn: 'योजना सहायक',
    brandHi: 'YojanaSahayak',
    tagline: 'द्विभाषी सरकारी योजना सहायक',
    searchPlaceholder: 'योजना का नाम खोजें / Search schemes...',
    searchBtn: 'खोजें',
    navHome: 'होम',
    navDashboard: 'डैशबोर्ड',
    navLogin: 'लॉगिन',
    navRegister: 'रजिस्टर',
    navLogout: 'लॉगआउट',
    contrastLabel: 'हाई कंट्रास्ट',
    heroBadge: '#सरकारीयोजनाएं / #आपकेलिएयोजना',
    heroTitle: 'अपने लिए सरकारी योजनाएं खोजें',
    heroTitleSub: 'Find Schemes For You',
    heroSubtitle:
      'सरल हिंदी या अंग्रेजी में अपने, अपने माता-पिता और दादा-दादी के लिए पात्रता की जांच करें।',
    heroCta: 'अपने लिए योजनाएं खोजें',
    heroSecondaryCta: 'योजना AI से पूछें',
    statTotalLabel: 'कुल उपलब्ध योजनाएं',
    statCentralLabel: 'केंद्रीय योजनाएं',
    statStatesLabel: 'राज्य और केंद्र शासित प्रदेश',
    discoverHeading: 'सरकारी योजनाएं देखें',
    discoverSubheading: 'श्रेणी, राज्य या केंद्रीय मंत्रालय के अनुसार योजनाएं खोजें',
    tabCategories: 'श्रेणियाँ (Categories)',
    tabStates: 'राज्य / केंद्र शासित प्रदेश',
    tabMinistries: 'केंद्रीय मंत्रालय',
    schemesWord: 'योजनाएं',
    howTitle: 'योजना सहायक कैसे काम करता है',
    howSubtitle: 'आपके और बुजुर्गों के लिए आसान 3-चरण प्रक्रिया',
    step1Title: 'परिवार का विवरण चुनें',
    step1Desc: 'स्वयं, माता, पिता या दादा-दादी के लिए उम्र और राज्य चुनें।',
    step2Title: 'हिंदी या अंग्रेजी में पूछें',
    step2Desc: 'अपना सवाल टाइप करें या माइक बटन दबाकर बोलें।',
    step3Title: 'सत्यापित पात्रता देखें',
    step3Desc: 'लाभ, आवश्यक दस्तावेज़ और आधिकारिक PDF स्रोत पेज देखें।',
    faqTitle: 'अक्सर पूछे जाने वाले प्रश्न',
    faqSubtitle: 'नागरिकों और वरिष्ठ नागरिकों के लिए सरल उत्तर',
    askAiBtn: 'योजना पूछें / Ask Yojana AI',
    apiStatusLabel: 'बैकएंड API स्थिति',
    apiOnline: 'कनेक्टेड',
    apiOffline: 'उपलब्ध नहीं',
    apiChecking: 'जांच हो रही है...',
    loginTitle: 'योजना सहायक में साइन इन करें',
    registerTitle: 'अपना योजना सहायक खाता बनाएं',
    dashboardTitle: 'आपका परिवार डैशबोर्ड',
    welcomeBack: 'वापसी पर स्वागत है',
    emptyDashboardNote:
      'आपके सहेजे गए परिवार प्रोफाइल, पात्रता रिपोर्ट और सत्यापित PDF स्रोत यहाँ दिखाई देंगे।',
    disclaimer:
      'यह केवल मार्गदर्शन और प्रारंभिक जांच के लिए है। अंतिम पात्रता और स्वीकृति संबंधित सरकारी विभाग द्वारा तय की जाती है।',
  },
};

const FONT_PX = {
  sm: '16px',
  md: '18px',
  lg: '20px',
};

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('yojanamitra_lang');
    return saved === 'hi' ? 'hi' : 'en';
  });

  const [fontScale, setFontScale] = useState(() => {
    const saved = localStorage.getItem('yojanamitra_font_scale');
    return saved === 'sm' || saved === 'lg' ? saved : 'md';
  });

  const [highContrast, setHighContrast] = useState(() => {
    return localStorage.getItem('yojanamitra_high_contrast') === 'true';
  });

  useEffect(() => {
    document.documentElement.style.fontSize = FONT_PX[fontScale] || '18px';
    localStorage.setItem('yojanamitra_font_scale', fontScale);
  }, [fontScale]);

  useEffect(() => {
    localStorage.setItem('yojanamitra_high_contrast', String(highContrast));
  }, [highContrast]);

  const toggleLanguage = () => {
    setLanguage((prev) => {
      const next = prev === 'en' ? 'hi' : 'en';
      localStorage.setItem('yojanamitra_lang', next);
      return next;
    });
  };

  const setLanguageDirect = (lang) => {
    const next = lang === 'hi' ? 'hi' : 'en';
    localStorage.setItem('yojanamitra_lang', next);
    setLanguage(next);
  };

  const value = useMemo(
    () => ({
      language,
      setLanguage: setLanguageDirect,
      toggleLanguage,
      fontScale,
      setFontScale,
      highContrast,
      toggleHighContrast: () => setHighContrast((prev) => !prev),
      t: TRANSLATIONS[language],
    }),
    [language, fontScale, highContrast]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
