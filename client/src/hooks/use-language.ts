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
    // Hero Section
    heroTitle: 'Welcome to Sri Pejawara Adhokshaja Matha',
    heroSubtitle: 'A Sacred Space for Spiritual Growth',
    heroDescription: 'Experience the divine presence and ancient wisdom in our temple',
    heroCTA: 'Begin Your Journey',

    // Navigation
    home: 'Home',
    aboutUs: 'About Us',
    onlineServices: 'Online Services',
    liveStream: 'Live Stream',
    temples: 'Temples',
    socialService: 'Social Service',
    sevaHistory: 'Seva History',
    temple: 'Temple',
    education: 'Education',
    activities: 'Activities',
    wellness: 'Wellness',
    virtualTour: 'Virtual Tour',
    contact: 'Contact',
    logout: 'Log Out',
    
    // Language Settings
    languageSettings: 'Language Settings',
    languageSettingsDesc: 'Customize your language preference for a personalized experience',
    selectYourLanguage: 'Select Your Preferred Language',
    languageSelection: 'Language Selection',
    textPreview: 'Text Preview',
    languageNoteTitle: 'Multi-language Support',
    languageNoteDesc: 'All content will be displayed in your selected language throughout the site. Your preference is saved automatically.',
    languagePreferenceStored: 'Your language preference is stored on this device and will persist across visits.',
    sampleText: 'Sample Temple Text',
    templeDescription: 'Sri Pejawara Adhokshaja Matha is a sacred space dedicated to spiritual growth and cultural preservation. Founded centuries ago, it serves as a beacon of knowledge and divine connection.',
    dailySchedule: 'Daily Temple Schedule',
    morningAarti: 'Morning Aarti at 6:00 AM with recitation of Vedic mantras',
    noonPrayer: 'Noon prayer service at 12:00 PM with special offerings',
    eveningCeremony: 'Evening ceremony at 6:00 PM with devotional songs and lamp lighting',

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
    previous: 'Previous',
    videos: 'Videos'
  },
  kn: {
    // Hero Section
    heroTitle: 'ಶ್ರೀ ಪೇಜಾವರ ಅಧೋಕ್ಷಜ ಮಠಕ್ಕೆ ಸ್ವಾಗತ',
    heroSubtitle: 'ಆಧ್ಯಾತ್ಮಿಕ ಬೆಳವಣಿಗೆಗೆ ಪವಿತ್ರ ಸ್ಥಳ',
    heroDescription: 'ನಮ್ಮ ದೇವಾಲಯದಲ್ಲಿ ದೈವಿಕ ಉಪಸ್ಥಿತಿ ಮತ್ತು ಪ್ರಾಚೀನ ಜ್ಞಾನವನ್ನು ಅನುಭವಿಸಿ',
    heroCTA: 'ನಿಮ್ಮ ಪ್ರಯಾಣವನ್ನು ಆರಂಭಿಸಿ',

    home: 'ಮುಖಪುಟ',
    aboutUs: 'ನಮ್ಮ ಬಗ್ಗೆ',
    onlineServices: 'ಆನ್‌ಲೈನ್ ಸೇವೆಗಳು',
    liveStream: 'ನೇರ ಪ್ರಸಾರ',
    temples: 'ದೇವಾಲಯಗಳು',
    socialService: 'ಸಾಮಾಜಿಕ ಸೇವೆ',
    sevaHistory: 'ಸೇವಾ ಇತಿಹಾಸ',
    temple: 'ದೇವಾಲಯ',
    education: 'ಶಿಕ್ಷಣ',
    activities: 'ಚಟುವಟಿಕೆಗಳು',
    wellness: 'ಯೋಗಕ್ಷೇಮ',
    virtualTour: 'ವರ್ಚುವಲ್ ಪ್ರವಾಸ',
    contact: 'ಸಂಪರ್ಕ',
    logout: 'ನಿರ್ಗಮಿಸು',
    
    // Language Settings
    languageSettings: 'ಭಾಷಾ ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
    languageSettingsDesc: 'ವೈಯಕ್ತಿಕೃತ ಅನುಭವಕ್ಕಾಗಿ ನಿಮ್ಮ ಭಾಷಾ ಆದ್ಯತೆಯನ್ನು ಕಸ್ಟಮೈಸ್ ಮಾಡಿ',
    selectYourLanguage: 'ನಿಮ್ಮ ಆದ್ಯತೆಯ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    languageSelection: 'ಭಾಷಾ ಆಯ್ಕೆ',
    textPreview: 'ಪಠ್ಯ ಪೂರ್ವವೀಕ್ಷಣೆ',
    languageNoteTitle: 'ಬಹುಭಾಷಾ ಬೆಂಬಲ',
    languageNoteDesc: 'ಎಲ್ಲಾ ವಿಷಯವು ಸೈಟ್ ಅಡ್ಡಲಾಗಿ ನಿಮ್ಮ ಆಯ್ಕೆಮಾಡಿದ ಭಾಷೆಯಲ್ಲಿ ಪ್ರದರ್ಶಿಸಲಾಗುತ್ತದೆ. ನಿಮ್ಮ ಆದ್ಯತೆಯನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಉಳಿಸಲಾಗುತ್ತದೆ.',
    languagePreferenceStored: 'ನಿಮ್ಮ ಭಾಷಾ ಆದ್ಯತೆಯನ್ನು ಈ ಸಾಧನದಲ್ಲಿ ಸಂಗ್ರಹಿಸಲಾಗಿದೆ ಮತ್ತು ಭೇಟಿಗಳಾದ್ಯಂತ ಅದು ಉಳಿಯುತ್ತದೆ.',
    sampleText: 'ದೇವಾಲಯದ ಮಾದರಿ ಪಠ್ಯ',
    templeDescription: 'ಶ್ರೀ ಪೇಜಾವರ ಅಧೋಕ್ಷಜ ಮಠವು ಆಧ್ಯಾತ್ಮಿಕ ಬೆಳವಣಿಗೆ ಮತ್ತು ಸಾಂಸ್ಕೃತಿಕ ಸಂರಕ್ಷಣೆಗೆ ಸಮರ್ಪಿತವಾದ ಪವಿತ್ರ ಸ್ಥಳವಾಗಿದೆ. ಶತಮಾನಗಳ ಹಿಂದೆ ಸ್ಥಾಪಿಸಲಾದ ಇದು ಜ್ಞಾನ ಮತ್ತು ದೈವಿಕ ಸಂಪರ್ಕದ ಬೀಕನ್ ಆಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ.',
    dailySchedule: 'ದೈನಂದಿನ ದೇವಾಲಯದ ವೇಳಾಪಟ್ಟಿ',
    morningAarti: 'ವೈದಿಕ ಮಂತ್ರಗಳ ಪಠಣದೊಂದಿಗೆ ಬೆಳಗಿನ ಆರತಿ ಬೆಳಗ್ಗೆ 6:00 ಕ್ಕೆ',
    noonPrayer: 'ಮಧ್ಯಾಹ್ನ 12:00 ಗಂಟೆಗೆ ವಿಶೇಷ ಕಾಣಿಕೆಗಳೊಂದಿಗೆ ಮಧ್ಯಾಹ್ನದ ಪ್ರಾರ್ಥನಾ ಸೇವೆ',
    eveningCeremony: 'ಸಾಯಂಕಾಲ 6:00 ಗಂಟೆಗೆ ಭಕ್ತಿಗೀತೆಗಳು ಮತ್ತು ದೀಪ ಬೆಳಗಿಸುವುದರೊಂದಿಗೆ ಸಂಜೆಯ ಸಮಾರಂಭ',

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
    videos: 'ವೀಡಿಯೊಗಳು'
  },
  te: {
    // Hero Section
    heroTitle: 'శ్రీ పేజావర అధోక్షజ మఠానికి స్వాగతం',
    heroSubtitle: 'ఆధ్యాత్మిక వృద్ధికి పవిత్ర స్థలం',
    heroDescription: 'మా దేవాలయంలో దైవిక ఉనికిని మరియు పురాతన జ్ఞానాన్ని అనుభవించండి',
    heroCTA: 'మీ ప్రయాణాన్ని ప్రారంభించండి',

    home: 'హోమ్',
    aboutUs: 'మా గురించి',
    onlineServices: 'ఆన్‌లైన్ సేవలు',
    liveStream: 'లైవ్ స్ట్రీమ్',
    temples: 'దేవాలయాలు',
    socialService: 'సామాజిక సేవ',
    sevaHistory: 'సేవా చరిత్ర',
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
    tourTip4: 'వివిధ దేవాలయ ప్రాంతాల మధ్య త్వరగా నావిగేట్ చేయడానికి సీన్ బటన్‌లను ఉపయోగించండి',
    videos: 'వీడియోలు'
  },
  ta: {
    // Hero Section
    heroTitle: 'ஸ்ரீ பேஜாவர அதோக்ஷஜ மடத்திற்கு வரவேற்கிறோம்',
    heroSubtitle: 'ஆன்மீக வளர்ச்சிக்கான புனித இடம்',
    heroDescription: 'எங்கள் கோயிலில் தெய்வீக பிரசன்னத்தையும் பழமையான ஞானத்தையும் அனுபவியுங்கள்',
    heroCTA: 'உங்கள் பயணத்தை தொடங்குங்கள்',

    home: 'முகப்பு',
    aboutUs: 'எங்களை பற்றி',
    onlineServices: 'ஆன்லைன் சேவைகள்',
    liveStream: 'நேரலை',
    temples: 'கோயில்கள்',
    socialService: 'சமூக சேவை',
    sevaHistory: 'சேவை வரலாறு',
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
    tourTip4: 'வெவ்வேறு கோயில் இடங்களுக்கு விரைவாக செல்ல காட்சி பொத்தான்களை பயன்படுத்தவும்',
    videos: 'வீடியோக்கள்'
  },
  hi: {
    // Hero Section
    heroTitle: 'श्री पेजावर अधोक्षज मठ में आपका स्वागत है',
    heroSubtitle: 'आध्यात्मिक विकास के लिए एक पवित्र स्थान',
    heroDescription: 'हमारे मंदिर में दैवीय उपस्थिति और प्राचीन ज्ञान का अनुभव करें',
    heroCTA: 'अपनी यात्रा शुरू करें',

    home: 'मुख्यपृष्ठ',
    aboutUs: 'हमारे बारे में',
    onlineServices: 'ऑनलाइन सेवाएं',
    liveStream: 'लाइव स्ट्रीम',
    temples: 'मंदिर',
    socialService: 'समाज सेवा',
    sevaHistory: 'सेवा इतिहास',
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
    tourTip4: 'विभिन्न मंदिर स्थानों के बीच तेजी से नेविगेट करने के लिए सीन बटन का उपयोग करें',
    videos: 'वीडियो'
  },
  sa: {
    // Hero Section
    heroTitle: 'श्री पेजावर अधोक्षज मठे स्वागतम्',
    heroSubtitle: 'आध्यात्मिक विकासाय पवित्रस्थानम्',
    heroDescription: 'अस्माकं देवालये दैवीयां उपस्थितिं प्राचीनज्ञानं च अनुभवन्तु',
    heroCTA: 'यात्रां प्रारभन्तु',

    home: 'मुख्यपृष्ठम्',
    aboutUs: 'अस्माकं विषये',
    onlineServices: 'अन्तर्जालीय-सेवाः',
    liveStream: 'साक्षात्-प्रसारणम्',
    temples: 'देवालयाः',
    socialService: 'समाज-सेवा',
    sevaHistory: 'सेवा-इतिहासः',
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
    tourTip4: 'विभिन्न देवालय स्थानेषु शीघ्रं गमनाय दृश्य बटन् उपयुज्यताम्',
    videos: 'दृश्यावलिः'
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