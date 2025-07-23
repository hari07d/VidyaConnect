import { useTranslation } from "@/hooks/use-language";
import { ReactNode } from "react";

type AllowedElements = 'span' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'div' | 'label' | 'button';

interface TranslatedTextProps {
  textKey: string;
  defaultText?: string;
  className?: string;
  as?: AllowedElements;
  values?: Record<string, string | number>;
  children?: ReactNode; // Allow for nested components
}

/**
 * Component for displaying translated text based on the current language
 * Falls back to defaultText or the key itself if translation is not found
 * 
 * Examples:
 * 
 * Basic usage: 
 * <TranslatedText textKey="greeting" defaultText="Hello" />
 * 
 * With values:
 * <TranslatedText textKey="welcome" defaultText="Welcome, {name}!" values={{ name: user.name }} />
 * 
 * With a specific element:
 * <TranslatedText textKey="pageTitle" defaultText="Dashboard" as="h1" className="text-2xl font-bold" />
 */
export default function TranslatedText({ 
  textKey, 
  defaultText,
  className,
  as = 'span',
  values = {},
  children
}: TranslatedTextProps) {
  const { t, currentLanguage } = useTranslation();

  // Get the translated text or fall back to default or key
  let translatedText = t(textKey) || defaultText || textKey;

  // Replace any placeholders with actual values
  if (values && Object.keys(values).length > 0) {
    Object.entries(values).forEach(([key, value]) => {
      const regex = new RegExp(`{${key}}`, 'g');
      translatedText = translatedText.replace(regex, String(value));
    });
  }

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
      'sa': 'sanskrit-text lang-decoration-sanskrit',
      'hi': 'hindi-text lang-decoration-hindi', 
      'kn': 'kannada-text lang-decoration-kannada',
      'ta': 'tamil-text lang-decoration-tamil',
      'te': 'telugu-text lang-decoration-telugu',
      'en': ''
    };
    return langClasses[lang as keyof typeof langClasses] || '';
  };

  // Render the component
  return (
    <Element className={`language-transition language-fade-in ${getLanguageClass(currentLanguage)} ${className}`}>
      {translatedText}
      {children}
    </Element>
  );
}