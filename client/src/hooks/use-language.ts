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
