import { createContext, useContext, useMemo, useState } from 'react';

const TRANSLATIONS = {
  en: {
    brand: 'YojanaMitra',
    tagline: 'Multilingual AI Government Scheme Assistant',
    navHome: 'Home',
    navDashboard: 'Dashboard',
    navLogin: 'Login',
    navRegister: 'Register',
    navLogout: 'Logout',
    heroTitle: 'Find & Understand Government Schemes with Verified Citations',
    heroSubtitle:
      'Ask questions in Hindi or English, check potential eligibility against structured rules, and view official document sources.',
    heroCtaPrimary: 'Get Started',
    heroCtaSecondary: 'Go to Dashboard',
    apiStatusLabel: 'Backend API Status',
    apiOnline: 'Connected',
    apiOffline: 'Unavailable',
    apiChecking: 'Checking...',
    loginTitle: 'Sign in to YojanaMitra',
    registerTitle: 'Create your YojanaMitra account',
    dashboardTitle: 'Your Dashboard',
    welcomeBack: 'Welcome back',
    emptyDashboardNote:
      'Scheme catalogue, family profiles, AI assistant, and eligibility checks will be added in upcoming days.',
  },
  hi: {
    brand: 'योजनामित्र',
    tagline: 'बहुभाषी AI सरकारी योजना सहायक',
    navHome: 'होम',
    navDashboard: 'डैशबोर्ड',
    navLogin: 'लॉगिन',
    navRegister: 'रजिस्टर',
    navLogout: 'लॉगआउट',
    heroTitle: 'सत्यापित स्रोतों के साथ सरकारी योजनाओं को समझें',
    heroSubtitle:
      'हिंदी या अंग्रेजी में प्रश्न पूछें, पात्रता की जांच करें, और आधिकारिक दस्तावेज़ों के स्रोत देखें।',
    heroCtaPrimary: 'शुरू करें',
    heroCtaSecondary: 'डैशबोर्ड पर जाएं',
    apiStatusLabel: 'बैकएंड API स्थिति',
    apiOnline: 'कनेक्टेड',
    apiOffline: 'उपलब्ध नहीं',
    apiChecking: 'जांच हो रही है...',
    loginTitle: 'योजनामित्र में साइन इन करें',
    registerTitle: 'अपना योजनामित्र खाता बनाएं',
    dashboardTitle: 'आपका डैशबोर्ड',
    welcomeBack: 'वापसी पर स्वागत है',
    emptyDashboardNote:
      'योजना सूची, परिवार प्रोफाइल, AI सहायक और पात्रता जांच अगले चरणों में जोड़े जाएंगे।',
  },
};

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('yojanamitra_lang');
    return saved === 'hi' ? 'hi' : 'en';
  });

  const toggleLanguage = () => {
    setLanguage((prev) => {
      const next = prev === 'en' ? 'hi' : 'en';
      localStorage.setItem('yojanamitra_lang', next);
      return next;
    });
  };

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      t: TRANSLATIONS[language],
    }),
    [language]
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
