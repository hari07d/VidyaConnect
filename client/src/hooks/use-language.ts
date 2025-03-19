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

// Extended translations for all text content
export const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    home: 'Home',
    temple: 'Temple',
    education: 'Education',
    activities: 'Activities',
    wellness: 'Wellness',
    virtualTour: 'Virtual Tour',
    contact: 'Contact',
    logout: 'Log Out',

    // Virtual Tour
    tourTitle: 'Virtual Temple Tour',
    tourDescription: 'Experience a 360-degree immersive tour of Sri Pejawara Adhokshaja Matha',
    tourInstructions: 'Tour Instructions',
    tourTip1: 'Click and drag to look around in 360 degrees',
    tourTip2: 'Use mouse wheel or pinch gestures to zoom in/out',
    tourTip3: 'Click on hotspots (marked with icons) to view information or move to different areas',
    tourTip4: 'Use the scene buttons at the top to quickly navigate between different temple locations',

    // Scene Descriptions
    templeEntrance: 'Temple Entrance',
    entranceDesc: 'The magnificent entrance of Sri Pejawara Adhokshaja Matha',
    mainCourtyard: 'Main Courtyard',
    courtyardDesc: 'The serene courtyard where devotees gather',
    loadingText: 'Loading panoramic view...',
    scenePrefix: 'Scene',

    // Common UI Elements
    loading: 'Loading...',
    noSelection: 'No selection',
    close: 'Close',
    next: 'Next',
    previous: 'Previous'
  },
  kn: {
    home: 'ಮುಖಪುಟ',
    temple: 'ದೇವಾಲಯ',
    education: 'ಶಿಕ್ಷಣ',
    activities: 'ಚಟುವಟಿಕೆಗಳು',
    wellness: 'ಯೋಗಕ್ಷೇಮ',
    virtualTour: 'ವರ್ಚುವಲ್ ಪ್ರವಾಸ',
    contact: 'ಸಂಪರ್ಕ',
    logout: 'ನಿರ್ಗಮಿಸು',

    tourTitle: 'ದೇವಾಲಯದ ವರ್ಚುವಲ್ ಪ್ರವಾಸ',
    tourDescription: 'ಶ್ರೀ ಪೇಜಾವರ ಅಧೋಕ್ಷಜ ಮಠದ 360-ಡಿಗ್ರಿ ಅನುಭವಾತ್ಮಕ ಪ್ರವಾಸ',
    tourInstructions: 'ಪ್ರವಾಸದ ಸೂಚನೆಗಳು',
    tourTip1: '360 ಡಿಗ್ರಿಗಳಲ್ಲಿ ನೋಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ ಮತ್ತು ಎಳೆಯಿರಿ',
    tourTip2: 'ಜೂಮ್ ಇನ್/ಔಟ್ ಮಾಡಲು ಮೌಸ್ ವೀಲ್ ಅಥವಾ ಪಿಂಚ್ ಜೆಸ್ಚರ್‌ಗಳನ್ನು ಬಳಸಿ',
    tourTip3: 'ಮಾಹಿತಿ ವೀಕ್ಷಿಸಲು ಅಥವಾ ವಿಭಿನ್ನ ಪ್ರದೇಶಗಳಿಗೆ ಚಲಿಸಲು ಹಾಟ್‌ಸ್ಪಾಟ್‌ಗಳನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ',
    tourTip4: 'ವಿಭಿನ್ನ ದೇವಾಲಯದ ಸ್ಥಳಗಳ ನಡುವೆ ತ್ವರಿತವಾಗಿ ನ್ಯಾವಿಗೇಟ್ ಮಾಡಲು ದೃಶ್ಯ ಬಟನ್‌ಗಳನ್ನು ಬಳಸಿ',

    templeEntrance: 'ದೇವಾಲಯದ ಪ್ರವೇಶದ್ವಾರ',
    entranceDesc: 'ಶ್ರೀ ಪೇಜಾವರ ಅಧೋಕ್ಷಜ ಮಠದ ಭವ್ಯ ಪ್ರವೇಶದ್ವಾರ',
    mainCourtyard: 'ಮುಖ್ಯ ಅಂಗಳ',
    courtyardDesc: 'ಭಕ್ತರು ಸೇರುವ ಪ್ರಶಾಂತ ಅಂಗಳ',
    loadingText: 'ಪನೋರಮಿಕ್ ವೀಕ್ಷಣೆ ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
    scenePrefix: 'ದೃಶ್ಯ',

    loading: 'ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
    noSelection: 'ಯಾವುದೇ ಆಯ್ಕೆ ಇಲ್ಲ',
    close: 'ಮುಚ್ಚು',
    next: 'ಮುಂದೆ',
    previous: 'ಹಿಂದೆ'
  },
  // Add similar comprehensive translations for other languages
  te: {
    // ... Telugu translations
    home: 'హోమ్',
    temple: 'దేవాలయం',
    education: 'విద్య',
    activities: 'కార్యకలాపాలు',
    wellness: 'సంక్షేమం',
    virtualTour: 'వర్చువల్ టూర్',
    contact: 'సంప్రదించండి',
    logout: 'లాగ్అవుట్',

    tourTitle: 'వర్చువల్ దేవాలయ టూర్',
    tourDescription: 'శ్రీ పేజావర అధోక్షజ మఠం యొక్క 360-డిగ్రీల నిమగ్న ప్రయాణం',
    tourInstructions: 'టూర్ సూచనలు',
    tourTip1: '360 డిగ్రీలలో చూడటానికి క్లిక్ చేసి డ్రాగ్ చేయండి',
    tourTip2: 'జూమ్ ఇన్/అవుట్ చేయడానికి మౌస్ వీల్ లేదా పించ్ జెస్చర్లను ఉపయోగించండి',
    tourTip3: 'సమాచారాన్ని వీక్షించడానికి లేదా వేరే ప్రాంతాలకు వెళ్లడానికి హాట్‌స్పాట్‌లపై క్లిక్ చేయండి',
    tourTip4: 'వివిధ దేవాలయ ప్రాంతాల మధ్య త్వరగా నావిగేట్ చేయడానికి సీన్ బటన్‌లను ఉపయోగించండి'
  },
  ta: {
    // ... Tamil translations
    home: 'முகப்பு',
    temple: 'கோயில்',
    education: 'கல்வி',
    activities: 'செயல்பாடுகள்',
    wellness: 'நலம்',
    virtualTour: 'மெய்நிகர் சுற்றுலா',
    contact: 'தொடர்பு',
    logout: 'வெளியேறு',

    tourTitle: 'மெய்நிகர் கோயில் சுற்றுலா',
    tourDescription: 'ஸ்ரீ பேஜாவர அதோக்ஷஜ மடத்தின் 360-டிகிரி அனுபவ சுற்றுலா',
    tourInstructions: 'சுற்றுலா வழிமுறைகள்',
    tourTip1: '360 டிகிரிகளில் பார்க்க கிளிக் செய்து இழுக்கவும்',
    tourTip2: 'பெரிதாக்க/சிறிதாக்க சுட்டி சக்கரம் அல்லது பிஞ்ச் ஜெஸ்ச்சர்களை பயன்படுத்தவும்',
    tourTip3: 'தகவலைப் பார்க்க அல்லது வெவ்வேறு பகுதிகளுக்கு நகர ஹாட்ஸ்பாட்களை கிளிக் செய்யவும்',
    tourTip4: 'வெவ்வேறு கோயில் இடங்களுக்கு விரைவாக செல்ல காட்சி பொத்தான்களை பயன்படுத்தவும்'
  },
  hi: {
    // ... Hindi translations
    home: 'मुख्यपृष्ठ',
    temple: 'मंदिर',
    education: 'शिक्षा',
    activities: 'गतिविधियां',
    wellness: 'कल्याण',
    virtualTour: 'आभासी यात्रा',
    contact: 'संपर्क',
    logout: 'लॉग आउट',

    tourTitle: 'आभासी मंदिर यात्रा',
    tourDescription: 'श्री पेजावर अधोक्षज मठ की 360-डिग्री प्रभावशाली यात्रा',
    tourInstructions: 'यात्रा निर्देश',
    tourTip1: '360 डिग्री में देखने के लिए क्लिक करें और खींचें',
    tourTip2: 'जूम इन/आउट के लिए माउस व्हील या पिंच जेस्चर का उपयोग करें',
    tourTip3: 'जानकारी देखने या अलग-अलग क्षेत्रों में जाने के लिए हॉटस्पॉट पर क्लिक करें',
    tourTip4: 'विभिन्न मंदिर स्थानों के बीच तेजी से नेविगेट करने के लिए सीन बटन का उपयोग करें'
  },
  sa: {
    // ... Sanskrit translations
    home: 'मुख्यपृष्ठम्',
    temple: 'देवालयः',
    education: 'शिक्षा',
    activities: 'कार्यक्रमाः',
    wellness: 'कल्याणम्',
    virtualTour: 'आभासी-भ्रमणम्',
    contact: 'सम्पर्कः',
    logout: 'निर्गमनम्',

    tourTitle: 'आभासी देवालय भ्रमणम्',
    tourDescription: 'श्री पेजावर अधोक्षज मठस्य 360-अंश प्रभावी भ्रमणम्',
    tourInstructions: 'भ्रमण निर्देशाः',
    tourTip1: '360 अंशेषु दर्शनाय क्लिक् कृत्वा कर्षयतु',
    tourTip2: 'विवर्धनाय/ह्रासाय मूषक चक्रं वा पिञ्च जेस्चर उपयुज्यताम्',
    tourTip3: 'सूचनां द्रष्टुं विभिन्नक्षेत्रेषु गन्तुं वा हॉटस्पॉट् क्लिक् कुर्वन्तु',
    tourTip4: 'विभिन्न देवालय स्थानेषु शीघ्रं गमनाय दृश्य बटन् उपयुज्यताम्'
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