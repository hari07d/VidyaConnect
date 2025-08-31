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

// Define the translation value type to support nested structures
type SimpleTranslationValue = string;
type NestedTranslationValue = {
  [key: string]: SimpleTranslationValue | NestedTranslationValue;
};
type TranslationValue = SimpleTranslationValue | NestedTranslationValue;

// Extended translations for all text content
export const translations: Record<Language, Record<string, TranslationValue>> = {
  en: {
    // General UI Elements
    success: 'Success',
    error: 'Error',
    remove: 'Remove',
    
    // Temple Names in Navbar
    templeMainName: 'Sri Pejawara Adhokshaja Matha',
    templeMainNameSanskrit: 'श्री पेजावर अधोक्षज मठः',
    vidyapeethName: 'Poornaprajna Vidyapeetha',
    vidyapeethNameSanskrit: 'पूर्णप्रज्ञ विद्यापीठम्',
    vidyapeethTagline: 'A center of excellence in Vedic education and spiritual guidance',
    
    // Live Stream related
    liveDarshan: 'Live Darshan',
    watchLive: 'Watch Live',
    listenLive: 'Listen Live',
    liveStreamDescription: 'Experience temple ceremonies and events live',
    templeChannel: 'Temple Channel',
    mainTempleStream: 'Main temple live stream',
    templeRadio: 'Temple Radio',
    bhajansAndTalks: 'Bhajans and spiritual talks',
    languageStreams: 'Language Streams',
    watchInDifferentLanguages: 'Watch live streams in different languages',
    morningSchedule: 'Morning Schedule',
    eveningSchedule: 'Evening Schedule',
    liveStreamSchedule: 'Live Stream Schedule',
    mainStream: 'Main Stream',
    mobileApp: 'Mobile App',
    downloadMobileApp: 'Download our mobile application',
    
    // Registration Related
    registration: {
      success: 'Registration completed successfully.',
      error: 'Failed to register. Please try again.',
    },
    
    // Devotee Registration Page
    devotee: {
      registration: {
        title: 'Devotee Registration',
        subtitle: 'Please fill in your details below to register as a devotee',
      },
      personal: {
        info: 'Personal Information',
      },
      religious: {
        info: 'Religious Information',
      },
      family: {
        info: 'Family Information',
      },
      name: {
        label: 'Full Name',
        placeholder: 'Enter your full name'
      },
      email: {
        label: 'Email Address',
        placeholder: 'Enter your email address'
      },
      dob: {
        label: 'Date of Birth',
        placeholder: 'Select your date of birth'
      },
      gender: {
        label: 'Gender',
        placeholder: 'Select your gender',
        male: 'Male',
        female: 'Female',
        other: 'Other'
      },
      mobile: {
        label: 'Mobile Number',
        placeholder: 'Enter your 10-digit mobile number',
        description: 'Enter 10-digit mobile number without country code'
      },
      whatsapp: {
        label: 'WhatsApp Number',
        placeholder: 'Enter your WhatsApp number (if different from mobile)'
      },
      address: {
        label: 'Address',
        placeholder: 'Enter your complete address'
      },
      city: {
        label: 'City',
        placeholder: 'Enter your city'
      },
      state: {
        label: 'State',
        placeholder: 'Enter your state'
      },
      country: {
        label: 'Country',
        placeholder: 'Enter your country'
      },
      pincode: {
        label: 'PIN Code',
        placeholder: 'Enter your PIN code'
      },
      devoteeGroup: {
        label: 'Devotee Group',
        placeholder: 'Select your devotee group',
        bhakta: 'Bhakta (Devotee)',
        donor: 'Donor',
        volunteer: 'Volunteer',
        trustee: 'Trustee',
        scholar: 'Scholar',
        general: 'General Visitor'
      },
      rashi: {
        label: 'Rashi (Zodiac Sign)',
        placeholder: 'Select your rashi'
      },
      nakshatra: {
        label: 'Nakshatra (Birth Star)',
        placeholder: 'Select your nakshatra'
      },
      gotra: {
        label: 'Gotra (Lineage)',
        placeholder: 'Select your gotra',
        other: 'Other (Not Listed)'
      },
      preferredLanguage: {
        label: 'Preferred Language',
        placeholder: 'Select your preferred language'
      },
      specialNotes: {
        label: 'Special Notes',
        placeholder: 'Any special notes or requirements'
      },
      addFamilyMember: 'Add Family Member',
      familyMember: {
        name: {
          label: 'Name',
          placeholder: 'Enter family member name'
        },
        relation: {
          label: 'Relation',
          placeholder: 'E.g., Spouse, Child, Parent'
        },
        age: {
          label: 'Age',
          placeholder: 'Age in years'
        },
        add: 'Add Member'
      },
      familyMembers: {
        list: 'Family Members',
        empty: 'No family members added yet'
      },
      submitting: 'Submitting...',
      submit: 'Submit Registration'
    },
    
    // Hero Section
    heroTitle: 'Welcome to Sri Pejawara Adhokshaja Matha',
    heroSubtitle: 'A Sacred Space for Spiritual Growth',
    heroDescription: 'Experience the divine presence and ancient wisdom in our temple',
    heroCTA: 'Begin Your Journey',
    spiritualJourneyBegins: 'Your Spiritual Journey Begins Here',

    // Navigation
    home: 'Home',
    aboutUs: 'About Us',
    navOnlineServices: 'Online Seva',
    liveStream: 'Live Stream',
    temples: 'Temples',
    socialService: 'Social Service',
    sevaHistory: 'Seva History',
    temple: 'Temple',
    education: 'Education',
    activities: 'Activities',
    virtualTour: 'Virtual Tour',
    contact: 'Contact',
    logout: 'Log Out',
    language: 'Language',
    selectLanguage: 'Select Language',
    registerAsDevotee: 'Register as Devotee',
    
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
    videos: 'Videos',
    
    // Quick Links Section
    quickLinks: 'Quick Links',
    quickLinksOnlineServices: 'Online Seva',
    templeInformation: 'Temple Information',
    donations: 'Donations',
    eHundi: 'e-Hundi',
    kalyanavedika: 'Kalyanavedika',
    bookEvents: 'Book Events',
    paymentHistory: 'Payment History',
    downloads: 'Downloads',
    specialOccasionSevas: 'Special Occasion Sevas',
    vedicChantingSevas: 'Vedic Chanting Sevas', 
    foodOfferingSevas: 'Food Offering Sevas',
    dailyPujaSevas: 'Daily Pooja Seva',
    
    // Temple Statistics
    templeStatistics: 'Temple Statistics',
    dailyVisitors: 'Daily Visitors',
    activePrograms: 'Active Programs',
    dailyEvents: 'Daily Events',
    monthlyDonations: 'Monthly Donations',
    
    // Today's Schedule
    todaysTempleSchedule: 'Today\'s Temple Schedule',
    time: 'Time',
    service: 'Service',
    description: 'Description',
    scheduleAarti: 'Morning Aarti',
    dailyMorningPrayer: 'Daily morning prayer and ritual',
    eveningAarti: 'Evening Aarti',
    eveningPrayerCeremony: 'Evening prayer ceremony',
    viewAll: 'View All',
    
    // Important Information & Contact Us
    importantInformation: 'Important Information',
    contactUs: 'Contact Us',
    location: 'Location',
    templeTimings: 'Temple Timings',
    latestUpdates: 'Latest Updates',
    phone: 'Phone',
    email: 'Email',
    submit: 'Submit',
    
    // Common Buttons
    buttons: {
      submit: 'Submit',
      cancel: 'Cancel',
      save: 'Save',
      update: 'Update',
      delete: 'Delete',
      create: 'Create',
      confirm: 'Confirm',
      back: 'Back'
    },
    
    // Translation Test Page
    translationTest: {
      title: 'Translation Test Page',
      subtitle: 'Test all translations and components in one place',
      basicComponents: 'Basic Component Tests',
      heading1: 'This is heading 1',
      heading2: 'This is heading 2',
      heading3: 'This is heading 3',
      paragraph: 'This is a paragraph of text that demonstrates how longer content is translated across different languages. Translation systems need to account for text expansion and contraction depending on the language.',
      dynamicTitle: 'Dynamic Content Translation',
      counter: 'Current count: {count}',
      dateTime: 'The current date and time is: {datetime}',
      welcomeMessage: 'Welcome, {name}! You have {notifications} new notifications.',
      backendTitle: 'Backend Data Translation',
      languageSelector: 'Language Selection',
      currentLanguage: 'Current language: {language}'
    }
  },
  kn: {
    // Temple Names in Navbar
    templeMainName: 'ಶ್ರೀ ಪೇಜಾವರ ಅಧೋಕ್ಷಜ ಮಠ',
    templeMainNameSanskrit: 'श्री पेजावर अधोक्षज मठः',
    vidyapeethName: 'ಪೂರ್ಣಪ್ರಜ್ಞ ವಿದ್ಯಾಪೀಠ',
    vidyapeethNameSanskrit: 'पूर्णप्रज्ञ विद्यापीठम्',
    vidyapeethTagline: 'ವೈದಿಕ ಶಿಕ್ಷಣ ಮತ್ತು ಆಧ್ಯಾತ್ಮಿಕ ಮಾರ್ಗದರ್ಶನದಲ್ಲಿ ಉತ್ಕೃಷ್ಟತೆಯ ಕೇಂದ್ರ',
    
    // Live Stream related
    liveStream: 'ನೇರ ಪ್ರಸಾರ',
    liveDarshan: 'ನೇರ ದರ್ಶನ',
    watchLive: 'ನೇರವಾಗಿ ವೀಕ್ಷಿಸಿ',
    listenLive: 'ನೇರವಾಗಿ ಕೇಳಿ',
    liveStreamDescription: 'ದೇವಸ್ಥಾನದ ಕಾರ್ಯಕ್ರಮಗಳು ಮತ್ತು ಸಮಾರಂಭಗಳನ್ನು ನೇರವಾಗಿ ಅನುಭವಿಸಿ',
    templeChannel: 'ದೇವಸ್ಥಾನದ ಚಾನೆಲ್',
    mainTempleStream: 'ಮುಖ್ಯ ದೇವಸ್ಥಾನದ ನೇರ ಪ್ರಸಾರ',
    templeRadio: 'ದೇವಸ್ಥಾನದ ರೇಡಿಯೋ',
    bhajansAndTalks: 'ಭಜನೆಗಳು ಮತ್ತು ಆಧ್ಯಾತ್ಮಿಕ ಭಾಷಣಗಳು',
    languageStreams: 'ಭಾಷಾ ಪ್ರಸಾರಗಳು',
    watchInDifferentLanguages: 'ವಿವಿಧ ಭಾಷೆಗಳಲ್ಲಿ ನೇರ ಪ್ರಸಾರಗಳನ್ನು ವೀಕ್ಷಿಸಿ',
    morningSchedule: 'ಬೆಳಗಿನ ವೇಳಾಪಟ್ಟಿ',
    eveningSchedule: 'ಸಂಜೆಯ ವೇಳಾಪಟ್ಟಿ',
    liveStreamSchedule: 'ನೇರ ಪ್ರಸಾರ ವೇಳಾಪಟ್ಟಿ',
    mainStream: 'ಮುಖ್ಯ ಪ್ರಸಾರ',
    mobileApp: 'ಮೊಬೈಲ್ ಅಪ್ಲಿಕೇಶನ್',
    downloadMobileApp: 'ನಮ್ಮ ಮೊಬೈಲ್ ಅಪ್ಲಿಕೇಶನ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ',
    
    // Hero Section
    heroTitle: 'ಶ್ರೀ ಪೇಜಾವರ ಅಧೋಕ್ಷಜ ಮಠಕ್ಕೆ ಸ್ವಾಗತ',
    heroSubtitle: 'ಆಧ್ಯಾತ್ಮಿಕ ಬೆಳವಣಿಗೆಗೆ ಪವಿತ್ರ ಸ್ಥಳ',
    heroDescription: 'ನಮ್ಮ ದೇವಾಲಯದಲ್ಲಿ ದೈವಿಕ ಉಪಸ್ಥಿತಿ ಮತ್ತು ಪ್ರಾಚೀನ ಜ್ಞಾನವನ್ನು ಅನುಭವಿಸಿ',
    heroCTA: 'ನಿಮ್ಮ ಪ್ರಯಾಣವನ್ನು ಆರಂಭಿಸಿ',
    spiritualJourneyBegins: 'ನಿಮ್ಮ ಆಧ್ಯಾತ್ಮಿಕ ಪ್ರಯಾಣವು ಇಲ್ಲಿ ಆರಂಭವಾಗುತ್ತದೆ',

    home: 'ಮುಖಪುಟ',
    aboutUs: 'ನಮ್ಮ ಬಗ್ಗೆ',
    navOnlineServices: 'ಆನ್‌ಲೈನ್ ಸೇವೆ',
    temples: 'ದೇವಾಲಯಗಳು',
    socialService: 'ಸಾಮಾಜಿಕ ಸೇವೆ',
    sevaHistory: 'ಸೇವಾ ಇತಿಹಾಸ',
    temple: 'ದೇವಾಲಯ',
    education: 'ಶಿಕ್ಷಣ',
    activities: 'ಚಟುವಟಿಕೆಗಳು',
    virtualTour: 'ವರ್ಚುವಲ್ ಪ್ರವಾಸ',
    contact: 'ಸಂಪರ್ಕ',
    logout: 'ನಿರ್ಗಮಿಸು',
    language: 'ಭಾಷೆ',
    selectLanguage: 'ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    registerAsDevotee: 'ಭಕ್ತರಾಗಿ ನೋಂದಾಯಿಸಿಕೊಳ್ಳಿ',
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
    videos: 'ವೀಡಿಯೊಗಳು',
    
    // Quick Links Section
    quickLinks: 'ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು',
    quickLinksOnlineServices: 'ಆನ್‌ಲೈನ್ ಸೇವೆ',
    templeInformation: 'ದೇವಾಲಯದ ಮಾಹಿತಿ',
    donations: 'ದಾನಗಳು',
    eHundi: 'ಇ-ಹುಂಡಿ',
    kalyanavedika: 'ಕಲ್ಯಾಣವೇದಿಕೆ',
    bookEvents: 'ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ಬುಕ್ ಮಾಡಿ',
    paymentHistory: 'ಪಾವತಿ ಇತಿಹಾಸ',
    downloads: 'ಡೌನ್‌ಲೋಡ್‌ಗಳು',
    specialOccasionSevas: 'ವಿಶೇಷ ಸಂದರ್ಭಗಳ ಸೇವೆಗಳು',
    vedicChantingSevas: 'ವೈದಿಕ ಪಠಣ ಸೇವೆಗಳು',
    foodOfferingSevas: 'ಅನ್ನ ಅರ್ಪಣೆ ಸೇವೆಗಳು',
    dailyPujaSevas: 'ದೈನಂದಿನ ಪೂಜಾ ಸೇವೆ',
    
    // Temple Statistics
    templeStatistics: 'ದೇವಾಲಯದ ಅಂಕಿಅಂಶಗಳು',
    dailyVisitors: 'ದೈನಂದಿನ ಭೇಟಿಗಾರರು',
    activePrograms: 'ಸಕ್ರಿಯ ಕಾರ್ಯಕ್ರಮಗಳು',
    dailyEvents: 'ದೈನಂದಿನ ಕಾರ್ಯಕ್ರಮಗಳು',
    monthlyDonations: 'ಮಾಸಿಕ ದಾನಗಳು',
    
    // Today's Schedule
    todaysTempleSchedule: 'ಇಂದಿನ ದೇವಾಲಯದ ವೇಳಾಪಟ್ಟಿ',
    time: 'ಸಮಯ',
    service: 'ಸೇವೆ',
    description: 'ವಿವರಣೆ',
    scheduleAarti: 'ಬೆಳಗಿನ ಆರತಿ',
    dailyMorningPrayer: 'ದೈನಂದಿನ ಬೆಳಗಿನ ಪ್ರಾರ್ಥನೆ ಮತ್ತು ಪೂಜಾವಿಧಿ',
    eveningAarti: 'ಸಂಜೆ ಆರತಿ',
    eveningPrayerCeremony: 'ಸಂಜೆ ಪ್ರಾರ್ಥನಾ ಸಮಾರಂಭ',
    viewAll: 'ಎಲ್ಲವನ್ನೂ ವೀಕ್ಷಿಸಿ',
    
    // Important Information & Contact Us
    importantInformation: 'ಮುಖ್ಯ ಮಾಹಿತಿ',
    contactUs: 'ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ',
    location: 'ಸ್ಥಳ',
    templeTimings: 'ದೇವಾಲಯದ ಸಮಯಗಳು',
    latestUpdates: 'ಇತ್ತೀಚಿನ ನವೀಕರಣಗಳು',
    phone: 'ಫೋನ್',
    email: 'ಇಮೇಲ್',
    submit: 'ಸಲ್ಲಿಸು',
    
    // Common Buttons
    buttons: {
      submit: 'ಸಲ್ಲಿಸು',
      cancel: 'ರದ್ದುಮಾಡು',
      save: 'ಉಳಿಸು',
      update: 'ನವೀಕರಿಸು',
      delete: 'ಅಳಿಸು',
      create: 'ರಚಿಸು',
      confirm: 'ದೃಢೀಕರಿಸು',
      back: 'ಹಿಂದೆ'
    },
    
    // Translation Test Page
    translationTest: {
      title: 'ಅನುವಾದ ಪರೀಕ್ಷೆ ಪುಟ',
      subtitle: 'ಎಲ್ಲಾ ಅನುವಾದಗಳು ಮತ್ತು ಘಟಕಗಳನ್ನು ಒಂದೇ ಸ್ಥಳದಲ್ಲಿ ಪರೀಕ್ಷಿಸಿ',
      basicComponents: 'ಮೂಲ ಘಟಕ ಪರೀಕ್ಷೆಗಳು',
      heading1: 'ಇದು ಶೀರ್ಷಿಕೆ 1',
      heading2: 'ಇದು ಶೀರ್ಷಿಕೆ 2',
      heading3: 'ಇದು ಶೀರ್ಷಿಕೆ 3',
      paragraph: 'ಇದು ಪಠ್ಯದ ಒಂದು ಪ್ಯಾರಾಗ್ರಾಫ್ ಆಗಿದ್ದು, ವಿವಿಧ ಭಾಷೆಗಳಲ್ಲಿ ದೀರ್ಘ ವಿಷಯವನ್ನು ಹೇಗೆ ಅನುವಾದಿಸಲಾಗುತ್ತದೆ ಎಂಬುದನ್ನು ತೋರಿಸುತ್ತದೆ. ಅನುವಾದ ವ್ಯವಸ್ಥೆಗಳು ಭಾಷೆಯ ಆಧಾರದ ಮೇಲೆ ಪಠ್ಯ ವಿಸ್ತರಣೆ ಮತ್ತು ಸಂಕುಚನವನ್ನು ಪರಿಗಣಿಸಬೇಕು.',
      dynamicTitle: 'ಡೈನಾಮಿಕ್ ವಿಷಯ ಅನುವಾದ',
      counter: 'ಪ್ರಸ್ತುತ ಎಣಿಕೆ: {count}',
      dateTime: 'ಪ್ರಸ್ತುತ ದಿನಾಂಕ ಮತ್ತು ಸಮಯ: {datetime}',
      welcomeMessage: 'ಸ್ವಾಗತ, {name}! ನಿಮಗೆ {notifications} ಹೊಸ ಅಧಿಸೂಚನೆಗಳಿವೆ.',
      backendTitle: 'ಬ್ಯಾಕ್-ಎಂಡ್ ಡೇಟಾ ಅನುವಾದ',
      languageSelector: 'ಭಾಷೆ ಆಯ್ಕೆ',
      currentLanguage: 'ಪ್ರಸ್ತುತ ಭಾಷೆ: {language}'
    }
  },
  te: {
    // Temple Names in Navbar
    templeMainName: 'శ్రీ పేజావర అధోక్షజ మఠం',
    templeMainNameSanskrit: 'श्री पेजावर अधोक्षज मठः',
    vidyapeethName: 'పూర్ణప్రజ్ఞ విద్యాపీఠం',
    vidyapeethNameSanskrit: 'पूर्णप्रज्ञ विद्यापीठम्',
    vidyapeethTagline: 'వైదిక విద్య మరియు ఆధ్యాత్మిక మార్గదర్శకత్వంలో ఉన్నత కేంద్రం',
    
    // Live Stream related
    liveDarshan: 'లైవ్ దర్శనం',
    watchLive: 'లైవ్ చూడండి',
    listenLive: 'లైవ్ వినండి',
    liveStreamDescription: 'దేవాలయ కార్యక్రమాలు మరియు వేడుకలను ప్రత్యక్షంగా అనుభవించండి',
    templeChannel: 'దేవాలయ ఛానల్',
    mainTempleStream: 'ప్రధాన దేవాలయ లైవ్ స్ట్రీమ్',
    templeRadio: 'దేవాలయ రేడియో',
    bhajansAndTalks: 'భజనలు మరియు ఆధ్యాత్మిక ప్రసంగాలు',
    languageStreams: 'భాషా స్ట్రీమ్‌లు',
    watchInDifferentLanguages: 'వివిధ భాషలలో లైవ్ స్ట్రీమ్‌లను వీక్షించండి',
    morningSchedule: 'ఉదయం షెడ్యూల్',
    eveningSchedule: 'సాయంత్రం షెడ్యూల్',
    liveStreamSchedule: 'లైవ్ స్ట్రీమ్ షెడ్యూల్',
    mainStream: 'ప్రధాన స్ట్రీమ్',
    mobileApp: 'మొబైల్ యాప్',
    downloadMobileApp: 'మా మొబైల్ అప్లికేషన్‌ను డౌన్‌లోడ్ చేసుకోండి',
    
    // Hero Section
    heroTitle: 'శ్రీ పేజావర అధోక్షజ మఠానికి స్వాగతం',
    heroSubtitle: 'ఆధ్యాత్మిక వృద్ధికి పవిత్ర స్థలం',
    heroDescription: 'మా దేవాలయంలో దైవిక ఉనికిని మరియు పురాతన జ్ఞానాన్ని అనుభవించండి',
    heroCTA: 'మీ ప్రయాణాన్ని ప్రారంభించండి',
    spiritualJourneyBegins: 'మీ ఆధ్యాత్మిక ప్రయాణం ఇక్కడ ప్రారంభమవుతుంది',

    home: 'హోమ్',
    aboutUs: 'మా గురించి',
    navOnlineServices: 'ఆన్‌లైన్ సేవ',
    liveStream: 'లైవ్ స్ట్రీమ్',
    temples: 'దేవాలయాలు',
    socialService: 'సామాజిక సేవ',
    sevaHistory: 'సేవా చరిత్ర',
    temple: 'దేవాలయం',
    education: 'విద్య',
    activities: 'కార్యకలాపాలు',
    virtualTour: 'వర్చువల్ టూర్',
    contact: 'సంప్రదించండి',
    logout: 'లాగ్అవుట్',
    language: 'భాష',
    selectLanguage: 'భాషను ఎంచుకోండి',
    registerAsDevotee: 'భక్తునిగా నమోదు చేసుకోండి',
    // Language Settings
    languageSettings: 'భాషా సెట్టింగ్‌లు',
    languageSettingsDesc: 'వ్యక్తిగతీకృత అనుభవం కోసం మీ భాషా ప్రాధాన్యతను మార్చుకోండి',
    selectYourLanguage: 'మీకు నచ్చిన భాషను ఎంచుకోండి',
    languageSelection: 'భాషా ఎంపిక',
    textPreview: 'టెక్స్ట్ ప్రివ్యూ',
    languageNoteTitle: 'బహుళ భాషా మద్దతు',
    languageNoteDesc: 'సైట్ అంతటా మీరు ఎంచుకున్న భాషలో అన్ని కంటెంట్ ప్రదర్శించబడుతుంది. మీ ప్రాధాన్యత స్వయంచాలకంగా సేవ్ చేయబడుతుంది.',
    languagePreferenceStored: 'మీ భాషా ప్రాధాన్యత ఈ పరికరంలో నిల్వ చేయబడి, సందర్శనలందు నిలిచి ఉంటుంది.',
    sampleText: 'నమూనా దేవాలయ టెక్స్ట్',
    templeDescription: 'శ్రీ పేజావర అధోక్షజ మఠం ఆధ్యాత్మిక వృద్ధి మరియు సాంస్కృతిక పరిరక్షణకు అంకితం చేయబడిన పవిత్ర స్థలం. శతాబ్దాల క్రితం స్థాపించబడిన ఇది జ్ఞానం మరియు దైవిక అనుసంధానానికి దీపస్తంభంగా సేవలందిస్తుంది.',
    dailySchedule: 'రోజువారీ దేవాలయ షెడ్యూల్',
    morningAarti: 'వేద మంత్రాల పఠనంతో ఉదయం 6:00 నకు మార్నింగ్ ఆరతి',
    noonPrayer: 'ప్రత్యేక నైవేద్యాలతో మధ్యాహ్నం 12:00 నకు మధ్యాహ్న ప్రార్థనా సేవ',
    eveningCeremony: 'భక్తి గీతాలు మరియు దీపం వెలిగించడంతో సాయంత్రం 6:00 నకు సాయంత్రం వేడుక',

    tourTitle: 'వర్చువల్ దేవాలయ టూర్',
    tourDescription: 'శ్రీ పేజావర అధోక్షజ మఠం యొక్క 360-డిగ్రీల నిమగ్న ప్రయాణం',
    tourInstructions: 'టూర్ సూచనలు',
    tourTip1: '360 డిగ్రీలలో చూడటానికి క్లిక్ చేసి డ్రాగ్ చేయండి',
    tourTip2: 'జూమ్ ఇన్/అవుట్ చేయడానికి మౌస్ వీల్ లేదా పించ్ జెస్చర్లను ఉపయోగించండి',
    tourTip3: 'సమాచారాన్ని వీక్షించడానికి లేదా వేరే ప్రాంతాలకు వెళ్లడానికి హాట్‌స్పాట్‌లపై క్లిక్ చేయండి',
    tourTip4: 'వివిధ దేవాలయ ప్రాంతాల మధ్య త్వరగా నావిగేట్ చేయడానికి సీన్ బటన్‌లను ఉపయోగించండి',
    videos: 'వీడియోలు',
    
    // Quick Links Section
    quickLinks: 'త్వరిత లింకులు',
    quickLinksOnlineServices: 'ఆన్‌లైన్ సేవ',
    templeInformation: 'దేవాలయ సమాచారం',
    donations: 'విరాళాలు',
    eHundi: 'ఇ-హుండి',
    kalyanavedika: 'కల్యాణవేదిక',
    bookEvents: 'కార్యక్రమాలను బుక్ చేయండి',
    paymentHistory: 'చెల్లింపు చరిత్ర',
    downloads: 'డౌన్‌లోడ్‌లు',
    specialOccasionSevas: 'ప్రత్యేక సందర్భాల సేవలు',
    vedicChantingSevas: 'వేద పఠన సేవలు',
    foodOfferingSevas: 'అన్న నైవేద్య సేవలు',
    dailyPujaSevas: 'రోజువారీ పూజా సేవ',
    
    // Temple Statistics
    templeStatistics: 'దేవాలయ గణాంకాలు',
    dailyVisitors: 'రోజువారీ సందర్శకులు',
    activePrograms: 'క్రియాశీల కార్యక్రమాలు',
    dailyEvents: 'రోజువారీ కార్యక్రమాలు',
    monthlyDonations: 'నెలవారీ విరాళాలు',
    
    // Today's Schedule
    todaysTempleSchedule: 'నేటి దేవాలయ షెడ్యూల్',
    time: 'సమయం',
    service: 'సేవ',
    description: 'వివరణ',
    scheduleAarti: 'ఉదయం ఆరతి',
    dailyMorningPrayer: 'రోజువారీ ఉదయ ప్రార్థన మరియు పూజా కార్యక్రమం',
    eveningAarti: 'సాయంత్రం ఆరతి',
    eveningPrayerCeremony: 'సాయంత్రం ప్రార్థన కార్యక్రమం',
    viewAll: 'అన్నింటినీ చూడండి',
    
    // Important Information & Contact Us
    importantInformation: 'ముఖ్యమైన సమాచారం',
    contactUs: 'మమ్మల్ని సంప్రదించండి',
    location: 'స్థానం',
    templeTimings: 'దేవాలయ సమయాలు',
    latestUpdates: 'తాజా నవీకరణలు',
    phone: 'ఫోన్',
    email: 'ఇమెయిల్',
    submit: 'సమర్పించు'
  },
  ta: {
    // Temple Names in Navbar
    templeMainName: 'ஸ்ரீ பேஜாவர அதோக்ஷஜ மடம்',
    templeMainNameSanskrit: 'श्री पेजावर अधोक्षज मठः',
    vidyapeethName: 'பூர்ணப்ரஜ்ஞ வித்யாபீடம்',
    vidyapeethNameSanskrit: 'पूर्णप्रज्ञ विद्यापीठम्',
    vidyapeethTagline: 'வேத கல்வி மற்றும் ஆன்மீக வழிகாட்டுதலில் சிறந்த மையம்',
    
    // Live Stream related
    liveDarshan: 'நேரலை தரிசனம்',
    watchLive: 'நேரலையில் காண',
    listenLive: 'நேரலையில் கேட்க',
    liveStreamDescription: 'கோயில் சடங்குகள் மற்றும் நிகழ்வுகளை நேரலையில் அனுபவிக்கவும்',
    templeChannel: 'கோயில் சேனல்',
    mainTempleStream: 'முக்கிய கோயில் நேரலை ஒளிபரப்பு',
    templeRadio: 'கோயில் வானொலி',
    bhajansAndTalks: 'பஜனைகள் மற்றும் ஆன்மீக உரைகள்',
    languageStreams: 'மொழி ஒளிபரப்புகள்',
    watchInDifferentLanguages: 'பல்வேறு மொழிகளில் நேரலை ஒளிபரப்புகளைக் காணுங்கள்',
    morningSchedule: 'காலை அட்டவணை',
    eveningSchedule: 'மாலை அட்டவணை',
    liveStreamSchedule: 'நேரலை ஒளிபரப்பு அட்டவணை',
    mainStream: 'முக்கிய ஒளிபரப்பு',
    mobileApp: 'மொபைல் செயலி',
    downloadMobileApp: 'எங்கள் மொபைல் செயலியைப் பதிவிறக்கவும்',
    
    // Hero Section
    heroTitle: 'ஸ்ரீ பேஜாவர அதோக்ஷஜ மடத்திற்கு வரவேற்கிறோம்',
    heroSubtitle: 'ஆன்மீக வளர்ச்சிக்கான புனித இடம்',
    heroDescription: 'எங்கள் கோயிலில் தெய்வீக பிரசன்னத்தையும் பழமையான ஞானத்தையும் அனுபவியுங்கள்',
    heroCTA: 'உங்கள் பயணத்தை தொடங்குங்கள்',
    spiritualJourneyBegins: 'உங்கள் ஆன்மீக பயணம் இங்கே தொடங்குகிறது',

    home: 'முகப்பு',
    aboutUs: 'எங்களை பற்றி',
    navOnlineServices: 'ஆன்லைன் சேவை',
    liveStream: 'நேரலை',
    temples: 'கோயில்கள்',
    socialService: 'சமூக சேவை',
    sevaHistory: 'சேவை வரலாறு',
    temple: 'கோயில்',
    education: 'கல்வி',
    activities: 'செயல்பாடுகள்',
    virtualTour: 'மெய்நிகர் சுற்றுலா',
    contact: 'தொடர்பு',
    logout: 'வெளியேறு',
    language: 'மொழி',
    selectLanguage: 'மொழியைத் தேர்ந்தெடுக்கவும்',
    registerAsDevotee: 'பக்தராக பதிவு செய்யவும்',
    // Language Settings
    languageSettings: 'மொழி அமைப்புகள்',
    languageSettingsDesc: 'தனிப்பயனாக்கப்பட்ட அனுபவத்திற்கு உங்கள் மொழி விருப்பத்தை தனிப்பயனாக்கவும்',
    selectYourLanguage: 'உங்கள் விருப்பமான மொழியைத் தேர்ந்தெடுக்கவும்',
    languageSelection: 'மொழி தேர்வு',
    textPreview: 'உரை முன்னோட்டம்',
    languageNoteTitle: 'பல மொழி ஆதரவு',
    languageNoteDesc: 'அனைத்து உள்ளடக்கமும் தளம் முழுவதும் நீங்கள் தேர்ந்தெடுத்த மொழியில் காட்டப்படும். உங்கள் விருப்பம் தானாகவே சேமிக்கப்படுகிறது.',
    languagePreferenceStored: 'உங்கள் மொழி விருப்பம் இந்த சாதனத்தில் சேமிக்கப்பட்டு, வருகைகளில் நிலைத்திருக்கும்.',
    sampleText: 'மாதிரி கோயில் உரை',
    templeDescription: 'ஸ்ரீ பேஜாவர அதோக்ஷஜ மடம் ஆன்மீக வளர்ச்சி மற்றும் கலாச்சார பாதுகாப்புக்கு அர்ப்பணிக்கப்பட்ட புனித இடமாகும். நூற்றாண்டுகளுக்கு முன்பு நிறுவப்பட்டது, இது அறிவு மற்றும் தெய்வீக இணைப்பின் விளக்கமாக செயல்படுகிறது.',
    dailySchedule: 'தினசரி கோயில் அட்டவணை',
    morningAarti: 'வேத மந்திரங்களை ஓதுவதுடன் காலை 6:00 மணிக்கு காலை ஆரத்தி',
    noonPrayer: 'சிறப்பு வழிபாடுகளுடன் நண்பகல் 12:00 மணிக்கு மதிய பிரார்த்தனை சேவை',
    eveningCeremony: 'பக்தி பாடல்கள் மற்றும் விளக்கை ஏற்றுவதுடன் மாலை 6:00 மணிக்கு மாலை சடங்கு',

    tourTitle: 'மெய்நிகர் கோயில் சுற்றுலா',
    tourDescription: 'ஸ்ரீ பேஜாவர அதோக்ஷஜ மடத்தின் 360-டிகிரி அனுபவ சுற்றுலா',
    tourInstructions: 'சுற்றுலா வழிமுறைகள்',
    tourTip1: '360 டிகிரிகளில் பார்க்க கிளிக் செய்து இழுக்கவும்',
    tourTip2: 'பெரிதாக்க/சிறிதாக்க சுட்டி சக்கரம் அல்லது பிஞ்ச் ஜெஸ்ச்சர்களை பயன்படுத்தவும்',
    tourTip3: 'தகவலைப் பார்க்க அல்லது வெவ்வேறு பகுதிகளுக்கு நகர ஹாட்ஸ்பாட்களை கிளிக் செய்யவும்',
    tourTip4: 'வெவ்வேறு கோயில் இடங்களுக்கு விரைவாக செல்ல காட்சி பொத்தான்களை பயன்படுத்தவும்',
    videos: 'வீடியோக்கள்',
    
    // Quick Links Section
    quickLinks: 'விரைவு இணைப்புகள்',
    quickLinksOnlineServices: 'ஆன்லைன் சேவை',
    templeInformation: 'கோயில் தகவல்',
    donations: 'நன்கொடைகள்',
    eHundi: 'இ-ஹுண்டி',
    kalyanavedika: 'கல்யாணவேதிகை',
    bookEvents: 'நிகழ்வுகளை பதிவு செய்யவும்',
    paymentHistory: 'பணம் செலுத்திய வரலாறு',
    downloads: 'பதிவிறக்கங்கள்',
    specialOccasionSevas: 'சிறப்பு சந்தர்ப்பங்களின் சேவைகள்',
    vedicChantingSevas: 'வேத ஓதுதல் சேவைகள்',
    foodOfferingSevas: 'அன்ன நைவேத்திய சேவைகள்',
    dailyPujaSevas: 'தினசரி பூஜை சேவை',
    
    // Temple Statistics
    templeStatistics: 'கோயில் புள்ளிவிவரங்கள்',
    dailyVisitors: 'தினசரி வருகையாளர்கள்',
    activePrograms: 'செயலில் உள்ள நிகழ்ச்சிகள்',
    dailyEvents: 'தினசரி நிகழ்வுகள்',
    monthlyDonations: 'மாதாந்திர நன்கொடைகள்',
    
    // Today's Schedule
    todaysTempleSchedule: 'இன்றைய கோயில் அட்டவணை',
    time: 'நேரம்',
    service: 'சேவை',
    description: 'விளக்கம்',
    scheduleAarti: 'காலை ஆரத்தி',
    dailyMorningPrayer: 'தினசரி காலை பிரார்த்தனை மற்றும் வழிபாடு',
    eveningAarti: 'மாலை ஆரத்தி',
    eveningPrayerCeremony: 'மாலை பிரார்த்தனை நிகழ்வு',
    viewAll: 'அனைத்தையும் காண',
    
    // Important Information & Contact Us
    importantInformation: 'முக்கிய தகவல்',
    contactUs: 'எங்களை தொடர்பு கொள்ளவும்',
    location: 'இடம்',
    templeTimings: 'கோயில் நேரங்கள்',
    latestUpdates: 'சமீபத்திய புதுப்பிப்புகள்',
    phone: 'தொலைபேசி',
    email: 'மின்னஞ்சல்',
    submit: 'சமர்ப்பிக்கவும்'
  },
  hi: {
    // Temple Names in Navbar
    templeMainName: 'श्री पेजावर अधोक्षज मठ',
    templeMainNameSanskrit: 'श्री पेजावर अधोक्षज मठः',
    vidyapeethName: 'पूर्णप्रज्ञ विद्यापीठ',
    vidyapeethNameSanskrit: 'पूर्णप्रज्ञ विद्यापीठम्',
    vidyapeethTagline: 'वैदिक शिक्षा और आध्यात्मिक मार्गदर्शन में उत्कृष्टता का केंद्र',
    
    // Live Stream related
    liveDarshan: 'लाइव दर्शन',
    watchLive: 'लाइव देखें',
    listenLive: 'लाइव सुनें',
    liveStreamDescription: 'मंदिर समारोहों और कार्यक्रमों का लाइव अनुभव करें',
    templeChannel: 'मंदिर चैनल',
    mainTempleStream: 'मुख्य मंदिर लाइव स्ट्रीम',
    templeRadio: 'मंदिर रेडियो',
    bhajansAndTalks: 'भजन और आध्यात्मिक प्रवचन',
    languageStreams: 'भाषा स्ट्रीम',
    watchInDifferentLanguages: 'विभिन्न भाषाओं में लाइव स्ट्रीम देखें',
    morningSchedule: 'सुबह का कार्यक्रम',
    eveningSchedule: 'शाम का कार्यक्रम',
    liveStreamSchedule: 'लाइव स्ट्रीम कार्यक्रम',
    mainStream: 'मुख्य स्ट्रीम',
    mobileApp: 'मोबाइल ऐप',
    downloadMobileApp: 'हमारा मोबाइल एप्लिकेशन डाउनलोड करें',
    
    // Hero Section
    heroTitle: 'श्री पेजावर अधोक्षज मठ में आपका स्वागत है',
    heroSubtitle: 'आध्यात्मिक विकास के लिए एक पवित्र स्थान',
    heroDescription: 'हमारे मंदिर में दैवीय उपस्थिति और प्राचीन ज्ञान का अनुभव करें',
    heroCTA: 'अपनी यात्रा शुरू करें',
    spiritualJourneyBegins: 'आपकी आध्यात्मिक यात्रा यहां से शुरू होती है',

    home: 'मुख्यपृष्ठ',
    aboutUs: 'हमारे बारे में',
    navOnlineServices: 'ऑनलाइन सेवा',
    liveStream: 'लाइव स्ट्रीम',
    temples: 'मंदिर',
    socialService: 'समाज सेवा',
    sevaHistory: 'सेवा इतिहास',
    temple: 'मंदिर',
    education: 'शिक्षा',
    activities: 'गतिविधियां',
    virtualTour: 'आभासी यात्रा',
    contact: 'संपर्क',
    logout: 'लॉग आउट',
    language: 'भाषा',
    selectLanguage: 'भाषा चुनें',
    registerAsDevotee: 'भक्त के रूप में पंजीकरण करें',
    // Language Settings
    languageSettings: 'भाषा सेटिंग्स',
    languageSettingsDesc: 'व्यक्तिगत अनुभव के लिए अपनी भाषा प्राथमिकता को अनुकूलित करें',
    selectYourLanguage: 'अपनी पसंदीदा भाषा चुनें',
    languageSelection: 'भाषा चयन',
    textPreview: 'टेक्स्ट प्रीव्यू',
    languageNoteTitle: 'बहुभाषा समर्थन',
    languageNoteDesc: 'सभी सामग्री आपकी चुनी हुई भाषा में पूरी साइट पर प्रदर्शित की जाएगी। आपकी प्राथमिकता स्वचालित रूप से सहेजी जाती है।',
    languagePreferenceStored: 'आपकी भाषा प्राथमिकता इस डिवाइस पर संग्रहीत है और यह विज़िट के दौरान बनी रहेगी।',
    sampleText: 'नमूना मंदिर टेक्स्ट',
    templeDescription: 'श्री पेजावर अधोक्षज मठ आध्यात्मिक विकास और सांस्कृतिक संरक्षण के लिए समर्पित एक पवित्र स्थान है। सदियों पहले स्थापित, यह ज्ञान और दिव्य संबंध के प्रकाशस्तंभ के रूप में कार्य करता है।',
    dailySchedule: 'दैनिक मंदिर कार्यक्रम',
    morningAarti: 'वैदिक मंत्रों के उच्चारण के साथ सुबह 6:00 बजे प्रातः आरती',
    noonPrayer: 'विशेष प्रसाद के साथ दोपहर 12:00 बजे मध्याह्न प्रार्थना सेवा',
    eveningCeremony: 'भक्ति गीतों और दीप प्रज्वलन के साथ शाम 6:00 बजे सांयकालीन समारोह',

    tourTitle: 'आभासी मंदिर यात्रा',
    tourDescription: 'श्री पेजावर अधोक्षज मठ की 360-डिग्री प्रभावशाली यात्रा',
    tourInstructions: 'यात्रा निर्देश',
    tourTip1: '360 डिग्री में देखने के लिए क्लिक करें और खींचें',
    tourTip2: 'जूम इन/आउट के लिए माउस व्हील या पिंच जेस्चर का उपयोग करें',
    tourTip3: 'जानकारी देखने या अलग-अलग क्षेत्रों में जाने के लिए हॉटस्पॉट पर क्लिक करें',
    tourTip4: 'विभिन्न मंदिर स्थानों के बीच तेजी से नेविगेट करने के लिए सीन बटन का उपयोग करें',
    videos: 'वीडियो',
    
    // Quick Links Section
    quickLinks: 'त्वरित लिंक',
    quickLinksOnlineServices: 'ऑनलाइन सेवा',
    templeInformation: 'मंदिर की जानकारी',
    donations: 'दान',
    eHundi: 'ई-हुंडी',
    kalyanavedika: 'कल्याणवेदिका',
    bookEvents: 'कार्यक्रम बुक करें',
    paymentHistory: 'भुगतान इतिहास',
    downloads: 'डाउनलोड',
    specialOccasionSevas: 'विशेष अवसरों की सेवाएं',
    vedicChantingSevas: 'वैदिक मंत्र जाप सेवाएं',
    foodOfferingSevas: 'अन्न नैवेद्य सेवाएं',
    dailyPujaSevas: 'दैनिक पूजा सेवा',
    
    // Temple Statistics
    templeStatistics: 'मंदिर आंकड़े',
    dailyVisitors: 'दैनिक आगंतुक',
    activePrograms: 'सक्रिय कार्यक्रम',
    dailyEvents: 'दैनिक कार्यक्रम',
    monthlyDonations: 'मासिक दान',
    
    // Today's Schedule
    todaysTempleSchedule: 'आज का मंदिर कार्यक्रम',
    time: 'समय',
    service: 'सेवा',
    description: 'विवरण',
    scheduleAarti: 'सुबह की आरती',
    dailyMorningPrayer: 'दैनिक सुबह की प्रार्थना और पूजा समारोह',
    eveningAarti: 'शाम की आरती',
    eveningPrayerCeremony: 'शाम की प्रार्थना समारोह',
    viewAll: 'सभी देखें',
    
    // Important Information & Contact Us
    importantInformation: 'महत्वपूर्ण जानकारी',
    contactUs: 'संपर्क करें',
    location: 'स्थान',
    templeTimings: 'मंदिर समय',
    latestUpdates: 'नवीनतम अपडेट',
    phone: 'फोन',
    email: 'ईमेल',
    submit: 'सबमिट करें'
  },
  sa: {
    // Temple Names in Navbar
    templeMainName: 'श्री पेजावर अधोक्षज मठः',
    templeMainNameSanskrit: 'श्री पेजावर अधोक्षज मठः',
    vidyapeethName: 'पूर्णप्रज्ञ विद्यापीठम्',
    vidyapeethNameSanskrit: 'पूर्णप्रज्ञ विद्यापीठम्',
    vidyapeethTagline: 'वैदिक शिक्षायां आध्यात्मिक मार्गदर्शने च उत्कृष्टतायाः केन्द्रम्',
    
    // Live Stream related
    liveDarshan: 'साक्षात् दर्शनम्',
    watchLive: 'साक्षात् पश्यतु',
    listenLive: 'साक्षात् श्रुणोतु',
    liveStreamDescription: 'देवालय समारोहाणां कार्यक्रमाणां च साक्षात् अनुभूतिं प्राप्नोतु',
    templeChannel: 'देवालय वाहिनी',
    mainTempleStream: 'मुख्य देवालय साक्षात् प्रसारणम्',
    templeRadio: 'देवालय आकाशवाणी',
    bhajansAndTalks: 'भजनानि आध्यात्मिक प्रवचनानि च',
    languageStreams: 'भाषा प्रवाहाः',
    watchInDifferentLanguages: 'विविधासु भाषासु साक्षात् प्रसारणं पश्यतु',
    morningSchedule: 'प्रातः कार्यक्रमः',
    eveningSchedule: 'सायं कार्यक्रमः',
    liveStreamSchedule: 'साक्षात् प्रसारण कार्यक्रमः',
    mainStream: 'मुख्य प्रवाहः',
    mobileApp: 'चलदूरवाणी अनुप्रयोगः',
    downloadMobileApp: 'अस्माकं चलदूरवाणी अनुप्रयोगं अवारोपयतु',
    
    // Hero Section
    heroTitle: 'श्री पेजावर अधोक्षज मठे स्वागतम्',
    heroSubtitle: 'आध्यात्मिक विकासाय पवित्रस्थानम्',
    heroDescription: 'अस्माकं देवालये दैवीयां उपस्थितिं प्राचीनज्ञानं च अनुभवन्तु',
    heroCTA: 'यात्रां प्रारभन्तु',
    spiritualJourneyBegins: 'भवतः आध्यात्मिक यात्रा अत्र प्रारभते',

    home: 'मुख्यपृष्ठम्',
    aboutUs: 'अस्माकं विषये',
    navOnlineServices: 'अन्तर्जालीय-सेवा',
    liveStream: 'साक्षात्-प्रसारणम्',
    temples: 'देवालयाः',
    socialService: 'समाज-सेवा',
    sevaHistory: 'सेवा-इतिहासः',
    temple: 'देवालयः',
    education: 'शिक्षा',
    activities: 'कार्यक्रमाः',
    virtualTour: 'आभासी-भ्रमणम्',
    contact: 'सम्पर्कः',
    logout: 'निर्गमनम्',
    language: 'भाषा',
    selectLanguage: 'भाषां चिनोतु',
    registerAsDevotee: 'भक्तरूपेण पञ्जीकरणं कुर्वन्तु',
    // Language Settings
    languageSettings: 'भाषा-व्यवस्था',
    languageSettingsDesc: 'वैयक्तिकृत अनुभवार्थं स्वस्य भाषा-वरीयतां परिवर्तयतु',
    selectYourLanguage: 'स्वस्य इष्टभाषां चिनोतु',
    languageSelection: 'भाषा-चयनम्',
    textPreview: 'पाठ्य-पूर्वावलोकनम्',
    languageNoteTitle: 'बहुभाषा-समर्थनम्',
    languageNoteDesc: 'सर्वं विषयवस्तु संपूर्णसाइटे भवता चिता भाषायां प्रदर्शितं भविष्यति। भवतः वरीयता स्वतः एव सुरक्षिता भवति।',
    languagePreferenceStored: 'भवतः भाषावरीयता अस्मिन् उपकरणे संग्रहिता अस्ति, सा च आगमनेषु स्थिरा भविष्यति।',
    sampleText: 'उदाहरण देवालय पाठ्यम्',
    templeDescription: 'श्री पेजावर अधोक्षज मठः आध्यात्मिक विकासाय सांस्कृतिक संरक्षणाय च समर्पितं पवित्रस्थानम् अस्ति। शताब्दीपूर्वं स्थापितम्, इदं ज्ञानस्य दिव्यसंबन्धस्य च प्रकाशकरूपेण कार्यं करोति।',
    dailySchedule: 'दैनिक देवालय कार्यक्रमः',
    morningAarti: 'वैदिक मन्त्रोच्चारणेन सह प्रातः 6:00 वादने प्रातःकालीन आरती',
    noonPrayer: 'विशेष निवेदनैः सह मध्याह्ने 12:00 वादने मध्याह्न प्रार्थना सेवा',
    eveningCeremony: 'भक्तिगीतैः दीपपूजया च सह सायं 6:00 वादने सायंकालीन समारोहः',

    tourTitle: 'आभासी देवालय भ्रमणम्',
    tourDescription: 'श्री पेजावर अधोक्षज मठस्य 360-अंश प्रभावी भ्रमणम्',
    tourInstructions: 'भ्रमण निर्देशाः',
    tourTip1: '360 अंशेषु दर्शनाय क्लिक् कृत्वा कर्षयतु',
    tourTip2: 'विवर्धनाय/ह्रासाय मूषक चक्रं वा पिञ्च जेस्चर उपयुज्यताम्',
    tourTip3: 'सूचनां द्रष्टुं विभिन्नक्षेत्रेषु गन्तुं वा हॉटस्पॉट् क्लिक् कुर्वन्तु',
    tourTip4: 'विभिन्न देवालय स्थानेषु शीघ्रं गमनाय दृश्य बटन् उपयुज्यताम्',
    videos: 'दृश्यावलिः',
    
    // Quick Links Section
    quickLinks: 'शीघ्र-संयोजनानि',
    quickLinksOnlineServices: 'अन्तर्जालीय-सेवा',
    templeInformation: 'देवालय-सूचना',
    donations: 'दानम्',
    eHundi: 'ई-हुण्डी',
    kalyanavedika: 'कल्याणवेदिका',
    bookEvents: 'कार्यक्रमान् आरक्षयतु',
    paymentHistory: 'भुगतान-इतिहासः',
    downloads: 'अवतारणानि',
    specialOccasionSevas: 'विशेषदिनानि',
    vedicChantingSevas: 'वेदाध्यनम्',
    foodOfferingSevas: 'अन्नदानम्',
    dailyPujaSevas: 'दैनिक पूजा सेवा',
    
    // Temple Statistics
    templeStatistics: 'देवालय-सांख्यिकी',
    dailyVisitors: 'दैनिक-आगन्तुकाः',
    activePrograms: 'सक्रिय-कार्यक्रमाः',
    dailyEvents: 'दैनिक-कार्यक्रमाः',
    monthlyDonations: 'मासिक-दानानि',
    
    // Today's Schedule
    todaysTempleSchedule: 'अद्य देवालयस्य कार्यक्रमः',
    time: 'समयः',
    service: 'सेवा',
    description: 'विवरणम्',
    scheduleAarti: 'प्रातः आरती',
    dailyMorningPrayer: 'दैनिक प्रातः प्रार्थना एवं पूजा समारोहः',
    eveningAarti: 'सायं आरती',
    eveningPrayerCeremony: 'सायं प्रार्थना समारोहः',
    viewAll: 'सर्वं पश्यतु',
    
    // Important Information & Contact Us
    importantInformation: 'महत्त्वपूर्ण सूचना',
    contactUs: 'सम्पर्कं कुर्वन्तु',
    location: 'स्थानम्',
    templeTimings: 'देवालय-समयः',
    latestUpdates: 'नवीनतम अद्यतनानि',
    phone: 'दूरभाषः',
    email: 'ईमेल्',
    submit: 'प्रेषयतु'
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

  /**
   * Extracts a string value from an object-type translation
   * Tries common property names in order of priority
   */
  const extractStringFromObject = (obj: any): string => {
    if (!obj || typeof obj !== 'object') return '';
    
    // Check for common property names that might contain the main text
    if ('label' in obj && typeof obj.label === 'string') return obj.label;
    if ('title' in obj && typeof obj.title === 'string') return obj.title;
    if ('text' in obj && typeof obj.text === 'string') return obj.text;
    if ('value' in obj && typeof obj.value === 'string') return obj.value;
    if ('name' in obj && typeof obj.name === 'string') return obj.name;
    if ('content' in obj && typeof obj.content === 'string') return obj.content;
    
    // If none of the above properties are found, return the first string property
    for (const key in obj) {
      if (typeof obj[key] === 'string') return obj[key];
    }
    
    return '';
  };

  /**
   * Gets a translation for the given key
   * Supports nested keys with dot notation like 'buttons.submit'
   * Falls back to English if translation not found in current language
   * Falls back to key if no translation found at all
   */
  const t = (key: string): string => {
    // Handle dot notation for nested keys
    if (key && typeof key === 'string' && key.includes('.')) {
      const parts = key.split('.');
      
      // Try to get translation from current language
      let currentValue: any = translations[currentLanguage];
      
      // Navigate through the nested structure
      for (let i = 0; i < parts.length; i++) {
        const part = parts[i];
        if (!currentValue || typeof currentValue !== 'object' || !(part in currentValue)) {
          // If we can't find the path in current language, try English
          let englishValue: any = translations.en;
          let englishFound = true;
          
          // Navigate through the same path in English
          for (let j = 0; j <= i; j++) {
            if (!englishValue || typeof englishValue !== 'object' || !(parts[j] in englishValue)) {
              englishFound = false;
              break;
            }
            englishValue = englishValue[parts[j]];
          }
          
          // If we found the path in English
          if (englishFound) {
            // For the final part in the path
            if (i === parts.length - 1) {
              if (typeof englishValue === 'string') {
                return englishValue;
              } else if (typeof englishValue === 'object') {
                return extractStringFromObject(englishValue);
              }
            }
            
            // For intermediate parts, continue with the English branch
            for (let j = i + 1; j < parts.length; j++) {
              if (!englishValue || typeof englishValue !== 'object' || !(parts[j] in englishValue)) {
                return parts[parts.length - 1]; // Return the last part of the key as fallback
              }
              englishValue = englishValue[parts[j]];
            }
            
            // We've found the complete path in English
            if (typeof englishValue === 'string') {
              return englishValue;
            } else if (typeof englishValue === 'object') {
              return extractStringFromObject(englishValue);
            }
          }
          
          // If we can't find in English either, return the last part of the key
          return parts[parts.length - 1];
        }
        
        // Move to the next level in the current language
        currentValue = currentValue[part];
      }
      
      // We've found the complete path in current language
      if (typeof currentValue === 'string') {
        return currentValue;
      } else if (typeof currentValue === 'object') {
        return extractStringFromObject(currentValue);
      }
      
      // Fallback to the last part of the key
      return parts[parts.length - 1];
    }
    
    // Handle non-nested keys
    const translation = translations[currentLanguage]?.[key];
    if (translation) {
      if (typeof translation === 'string') {
        return translation;
      } else if (typeof translation === 'object') {
        return extractStringFromObject(translation);
      }
    }
    
    // Fallback to English
    const enTranslation = translations.en[key];
    if (enTranslation) {
      if (typeof enTranslation === 'string') {
        return enTranslation;
      } else if (typeof enTranslation === 'object') {
        return extractStringFromObject(enTranslation);
      }
    }
    
    // Final fallback to the key itself
    return key;
  };

  return { t, currentLanguage };
};