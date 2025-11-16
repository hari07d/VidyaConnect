
import { useTranslation } from "@/hooks/use-language";
import { ReactNode, useEffect, useState } from "react";

type AllowedElements = 'span' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'div' | 'label' | 'button';

interface TranslatedTextProps {
  textKey?: string;
  defaultText?: string;
  className?: string;
  as?: AllowedElements;
  values?: Record<string, string | number>;
  children?: ReactNode;
  animate?: boolean;
  showLanguageIndicator?: boolean;
  // Direct language props (old API)
  en?: string;
  hi?: string;
  kn?: string;
  ta?: string;
  te?: string;
  sa?: string;
}

/**
 * Enhanced component for displaying translated text with animations and language indicators
 * 
 * Examples:
 * 
 * Basic usage with animation: 
 * <TranslatedText textKey="greeting" defaultText="Hello" animate={true} />
 * 
 * With language indicator:
 * <TranslatedText textKey="welcome" showLanguageIndicator={true} />
 * 
 * With values and custom styling:
 * <TranslatedText 
 *   textKey="welcome" 
 *   defaultText="Welcome, {name}!" 
 *   values={{ name: user.name }} 
 *   as="h1" 
 *   className="text-2xl font-bold"
 *   animate={true}
 * />
 */
export default function TranslatedText({ 
  textKey, 
  defaultText,
  className,
  as = 'span',
  values = {},
  children,
  animate = false,
  showLanguageIndicator = false,
  en,
  hi,
  kn,
  ta,
  te,
  sa
}: TranslatedTextProps) {
  const { t, currentLanguage } = useTranslation();
  const [isVisible, setIsVisible] = useState(!animate);
  const [previousLanguage, setPreviousLanguage] = useState(currentLanguage);

  // Check if using direct language props (old API)
  const hasDirectProps = en || hi || kn || ta || te || sa;
  
  // Get the translated text
  let translatedText: string;
  
  if (hasDirectProps) {
    // Old API: use direct language props
    const languageTexts = { en, hi, kn, ta, te, sa };
    translatedText = languageTexts[currentLanguage] || en || '';
  } else if (textKey) {
    // New API: use textKey
    const translated = t(textKey);
    // If translation returns the key itself (no translation found), use defaultText
    translatedText = (translated && translated !== textKey) ? translated : (defaultText || textKey);
  } else {
    // Fallback
    translatedText = defaultText || '';
  }

  // Replace any placeholders with actual values
  if (values && Object.keys(values).length > 0) {
    Object.entries(values).forEach(([key, value]) => {
      const regex = new RegExp(`{${key}}`, 'g');
      translatedText = translatedText.replace(regex, String(value));
    });
  }

  // Handle language change animations
  useEffect(() => {
    if (animate && currentLanguage !== previousLanguage) {
      setIsVisible(false);
      const timer = setTimeout(() => {
        setIsVisible(true);
        setPreviousLanguage(currentLanguage);
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [currentLanguage, previousLanguage, animate]);

  // Element mapping for dynamic component creation
  const ElementMap: Record<AllowedElements, (props: any) => JSX.Element> = {
    span: (props) => <span {...props} />,
    h1: (props) => <h1 {...props} />,
    h2: (props) => <h2 {...props} />,
    h3: (props) => <h3 {...props} />,
    h4: (props) => <h4 {...props} />,
    h5: (props) => <h5 {...props} />,
    h6: (props) => <h6 {...props} />,
    p: (props) => <p {...props} />,
    div: (props) => <div {...props} />,
    label: (props) => <label {...props} />,
    button: (props) => <button {...props} />
  };

  // Get the appropriate element from the map
  const Element = ElementMap[as];

  const getLanguageClass = (lang: string) => {
    const langClasses = {
      'sa': 'font-sanskrit text-yellow-800',
      'hi': 'font-hindi text-red-800', 
      'kn': 'font-kannada text-green-800',
      'ta': 'font-tamil text-orange-800',
      'te': 'font-telugu text-purple-800',
      'en': 'text-blue-800'
    };
    return langClasses[lang as keyof typeof langClasses] || '';
  };

  const getLanguageDirection = (lang: string) => {
    // Most Indian scripts are LTR, but this can be extended for RTL languages
    return 'ltr';
  };

  // Determine animation classes
  const animationClasses = animate 
    ? `language-transition ${isVisible ? 'language-fade-in language-switch-enter' : 'language-switch-exit'}` 
    : 'language-transition';

  // Language indicator component
  const LanguageIndicator = () => {
    if (!showLanguageIndicator) return null;
    
    const languageNames = {
      en: 'EN',
      kn: 'ಕನ್ನ',
      te: 'తెలు',
      ta: 'தமி',
      hi: 'हिं',
      sa: 'संस्'
    };

    return (
      <span 
        className={`language-indicator language-indicator-${currentLanguage} ml-2`}
        title={`Text displayed in ${currentLanguage.toUpperCase()}`}
        aria-label={`Content language: ${currentLanguage}`}
      >
        {languageNames[currentLanguage as keyof typeof languageNames] || currentLanguage.toUpperCase()}
      </span>
    );
  };

  // Render the component with enhanced features
  return (
    <Element 
      className={`${animationClasses} ${getLanguageClass(currentLanguage)} ${className} transition-all duration-300`}
      dir={getLanguageDirection(currentLanguage)}
      lang={currentLanguage}
      style={{ 
        opacity: isVisible ? 1 : 0,
        fontFeatureSettings: '"kern" 1, "liga" 1',
        textRendering: 'optimizeLegibility'
      }}
    >
      {/* Enhanced text with better typography */}
      <span className="inline-block">
        {translatedText}
      </span>
      
      {/* Language indicator */}
      <LanguageIndicator />
      
      {/* Children elements */}
      {children}
    </Element>
  );
}
