import { useTranslation } from "@/hooks/use-language";

interface TranslatedTextProps {
  textKey: string;
  defaultText?: string;
  className?: string;
}

/**
 * Component for displaying translated text based on the current language
 * Falls back to defaultText or the key itself if translation is not found
 */
export default function TranslatedText({ 
  textKey, 
  defaultText,
  className 
}: TranslatedTextProps) {
  const { t } = useTranslation();
  
  // Get the translated text or fall back to default or key
  const translatedText = t(textKey) || defaultText || textKey;
  
  return <span className={className}>{translatedText}</span>;
}