import { useTranslation } from "@/hooks/use-language";

interface TranslatedTextProps {
  textKey: string;
  defaultText?: string;
  className?: string;
  as?: string;
}

/**
 * Component for displaying translated text based on the current language
 * Falls back to defaultText or the key itself if translation is not found
 */
export default function TranslatedText({ 
  textKey, 
  defaultText,
  className,
  as = 'span'
}: TranslatedTextProps) {
  const { t } = useTranslation();
  
  // Get the translated text or fall back to default or key
  const translatedText = t(textKey) || defaultText || textKey;
  
  // Dynamically create the appropriate element based on the 'as' prop
  if (as === 'h1') return <h1 className={className}>{translatedText}</h1>;
  if (as === 'h2') return <h2 className={className}>{translatedText}</h2>;
  if (as === 'h3') return <h3 className={className}>{translatedText}</h3>;
  if (as === 'p') return <p className={className}>{translatedText}</p>;
  if (as === 'div') return <div className={className}>{translatedText}</div>;
  
  // Default to span
  return <span className={className}>{translatedText}</span>;
}