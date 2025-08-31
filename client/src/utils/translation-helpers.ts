import { Language } from "@/hooks/use-language";

/**
 * Helper to translate a field in an object based on the current language
 * This is useful for translating data received from the backend
 * 
 * @param item The data object containing fields to translate
 * @param fieldName The base field name (e.g., 'title')
 * @param language The current language code
 * @returns The translated value or the default value
 * 
 * Example usage:
 * 
 * // If your data looks like: { title: "Default Title", title_hi: "हिंदी शीर्षक" }
 * const translated = getTranslatedField(item, 'title', currentLanguage);
 */
export function getTranslatedField<T extends Record<string, any>>(
  item: T,
  fieldName: string,
  language: Language
): string {
  if (!item) return '';
  
  // If the language is English, just return the base field
  if (language === 'en') {
    return item[fieldName] || '';
  }
  
  // Look for a language-specific field (e.g., title_hi for Hindi)
  const languageField = `${fieldName}_${language}`;
  
  // Return the translated field if it exists, otherwise fall back to the default
  return item[languageField] || item[fieldName] || '';
}

/**
 * Helper to translate schedule items, seva items, or other specific content types
 * Based on predefined translations
 * 
 * @param text The text to translate
 * @param type The content type (for categorizing translations)
 * @param language The current language
 * @returns The translated text or the original if no translation exists
 */
export function getTranslatedValue(
  text: string,
  type: string,
  language: Language
): string {
  // Skip translation for English
  if (language === 'en') return text;
  
  // Common translations for various content types
  const commonTranslations: Record<string, Record<string, Record<string, string>>> = {
    'schedule': {
      'Morning Aarti': {
        hi: 'प्रातः आरती',
        kn: 'ಬೆಳಗಿನ ಆರತಿ',
        ta: 'காலை ஆரத்தி',
        te: 'ఉదయం ఆరతి',
        sa: 'प्रातः आरातिः'
      },
      'Evening Aarti': {
        hi: 'संध्या आरती',
        kn: 'ಸಂಜೆ ಆರತಿ',
        ta: 'மாலை ஆரத்தி',
        te: 'సాయంత్రం ఆరతి',
        sa: 'सायं आरातिः'
      },
      'Vedic Chanting': {
        hi: 'वैदिक मंत्रोच्चार',
        kn: 'ವೈದಿಕ ಮಂತ್ರಪಠನ',
        ta: 'வேத ஓதுதல்',
        te: 'వేద పఠనం',
        sa: 'वैदिक मन्त्रोच्चारणम्'
      },
      'Daily Rituals': {
        hi: 'दैनिक अनुष्ठान',
        kn: 'ದೈನಂದಿನ ಆಚರಣೆಗಳು',
        ta: 'தினசரி சடங்குகள்',
        te: 'రోజువారీ ఆచారాలు',
        sa: 'नित्य अनुष्ठानानि'
      }
    },
    'seva': {
      'Flower Offering': {
        hi: 'पुष्प अर्पण',
        kn: 'ಹೂವಿನ ಅರ್ಪಣೆ',
        ta: 'மலர் காணிக்கை',
        te: 'పూల అర్పణ',
        sa: 'पुष्प समर्पणम्'
      },
      'Food Distribution': {
        hi: 'भोजन वितरण',
        kn: 'ಆಹಾರ ವಿತರಣೆ',
        ta: 'உணவு விநியோகம்',
        te: 'ఆహార పంపిణీ',
        sa: 'भोजन वितरणम्'
      },
      'Temple Cleaning': {
        hi: 'मंदिर सफाई',
        kn: 'ದೇವಾಲಯ ಸ್ವಚ್ಛತೆ',
        ta: 'கோயில் சுத்தம்',
        te: 'దేవాలయ శుభ్రపరచడం',
        sa: 'देवालय प्रक्षालनम्'
      },
      'Special Occasion Sevas': {
        hi: 'विशेष अवसर सेवाएं',
        kn: 'ವಿಶೇಷ ಸಂದರ್ಭಗಳ ಸೇವೆಗಳು',
        ta: 'சிறப்பு நிகழ்வு சேவைகள்',
        te: 'ప్రత్యేక సందర్భాల సేవలు',
        sa: 'विशेषदिनानि'
      },
      'Vedic Chanting': {
        hi: 'वैदिक मंत्रोच्चार',
        kn: 'ವೈದಿಕ ಮಂತ್ರಪಠನ',
        ta: 'வேத ஓதுதல்',
        te: 'వేద పఠనం',
        sa: 'वेदाध्यनम्'
      },
      'Food Offering Sevas': {
        hi: 'अन्न दान सेवाएं',
        kn: 'ಅನ್ನ ದಾನ ಸೇವೆಗಳು',
        ta: 'அன்ன தான சேவைகள்',
        te: 'అన్న దాన సేవలు',
        sa: 'अन्नदानम्'
      }
    },
    'event': {
      'Festival': {
        hi: 'उत्सव',
        kn: 'ಹಬ್ಬ',
        ta: 'திருவிழா',
        te: 'పండుగ',
        sa: 'उत्सवः'
      },
      'Workshop': {
        hi: 'कार्यशाला',
        kn: 'ಕಾರ್ಯಾಗಾರ',
        ta: 'பயிற்சிப்பட்டறை',
        te: 'కార్యశాల',
        sa: 'कार्यशाला'
      },
      'Ceremony': {
        hi: 'समारोह',
        kn: 'ಸಮಾರಂಭ',
        ta: 'சடங்கு',
        te: 'వేడుక',
        sa: 'समारोहः'
      }
    }
  };
  
  // Try to find a translation for the text
  const typeTranslations = commonTranslations[type];
  if (typeTranslations && typeTranslations[text] && typeTranslations[text][language]) {
    return typeTranslations[text][language];
  }
  
  // Return the original text if no translation is found
  return text;
}