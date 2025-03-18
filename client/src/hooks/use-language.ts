import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Language = 'en' | 'kn' | 'te' | 'ta' | 'hi' | 'sa';

type LanguageStore = {
  currentLanguage: Language;
  setLanguage: (language: Language) => void;
};

export const languageLabels: Record<Language, string> = {
  en: 'English',
  kn: 'ಕನ್ನಡ',
  te: 'తెలుగు',
  ta: 'தமிழ்',
  hi: 'हिंदी',
  sa: 'संस्कृतम्'
};

// Sample translations for demonstration
export const translations: Record<Language, Record<string, string>> = {
  en: {
    home: 'Home',
    temple: 'Temple',
    education: 'Education',
    activities: 'Activities',
    wellness: 'Wellness',
    virtualTour: 'Virtual Tour',
    contact: 'Contact',
    logout: 'Log Out'
  },
  kn: {
    home: 'ಮುಖಪುಟ',
    temple: 'ದೇವಾಲಯ',
    education: 'ಶಿಕ್ಷಣ',
    activities: 'ಚಟುವಟಿಕೆಗಳು',
    wellness: 'ಯೋಗಕ್ಷೇಮ',
    virtualTour: 'ವರ್ಚುವಲ್ ಪ್ರವಾಸ',
    contact: 'ಸಂಪರ್ಕ',
    logout: 'ನಿರ್ಗಮಿಸು'
  },
  te: {
    home: 'హోమ్',
    temple: 'దేవాలయం',
    education: 'విద్య',
    activities: 'కార్యకలాపాలు',
    wellness: 'సంక్షేమం',
    virtualTour: 'వర్చువల్ టూర్',
    contact: 'సంప్రదించండి',
    logout: 'లాగ్అవుట్'
  },
  ta: {
    home: 'முகப்பு',
    temple: 'கோயில்',
    education: 'கல்வி',
    activities: 'செயல்பாடுகள்',
    wellness: 'நலம்',
    virtualTour: 'மெய்நிகர் சுற்றுலா',
    contact: 'தொடர்பு',
    logout: 'வெளியேறு'
  },
  hi: {
    home: 'मुख्यपृष्ठ',
    temple: 'मंदिर',
    education: 'शिक्षा',
    activities: 'गतिविधियां',
    wellness: 'कल्याण',
    virtualTour: 'आभासी यात्रा',
    contact: 'संपर्क',
    logout: 'लॉग आउट'
  },
  sa: {
    home: 'मुख्यपृष्ठम्',
    temple: 'देवालयः',
    education: 'शिक्षा',
    activities: 'कार्यक्रमाः',
    wellness: 'कल्याणम्',
    virtualTour: 'आभासी-भ्रमणम्',
    contact: 'सम्पर्कः',
    logout: 'निर्गमनम्'
  }
};

export const useLanguage = create<LanguageStore>()(
  persist(
    (set) => ({
      currentLanguage: 'en',
      setLanguage: (language) => set({ currentLanguage: language }),
    }),
    {
      name: 'language-storage',
    }
  )
);

// Helper hook to get translations
export const useTranslation = () => {
  const { currentLanguage } = useLanguage();

  const t = (key: string): string => {
    return translations[currentLanguage]?.[key] || translations.en[key] || key;
  };

  return { t, currentLanguage };
};