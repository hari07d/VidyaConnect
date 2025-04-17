import { ReactNode } from "react";
import { useTranslation } from "@/hooks/use-language";
import AnimatedText from "./AnimatedText";
import { cn } from "@/lib/utils";
import type { Language } from "@/hooks/use-language";

interface TranslatedTextProps {
  textKey: string;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
  animate?: boolean;
}

// Font family and style mapping for different languages
const languageFontStyles: Record<Language, string> = {
  en: "font-sans",
  kn: "font-kannada",
  te: "font-telugu",
  ta: "font-tamil",
  hi: "font-hindi",
  sa: "font-sanskrit"
};

// Font size adjustments for certain languages that need larger text
const languageSizeAdjustments: Partial<Record<Language, string>> = {
  kn: "text-[105%]",
  ta: "text-[105%]",
  sa: "text-[105%]"
};

export default function TranslatedText({ 
  textKey, 
  as = "span", 
  className = "",
  animate = true
}: TranslatedTextProps) {
  const { t, currentLanguage } = useTranslation();
  const Component = as;
  
  // Apply language-specific font styles
  const fontClass = languageFontStyles[currentLanguage] || "";
  const sizeClass = languageSizeAdjustments[currentLanguage] || "";
  
  const combinedClassName = cn(
    className,
    fontClass,
    sizeClass
  );

  return (
    <Component className={combinedClassName}>
      {animate ? (
        <AnimatedText>{t(textKey)}</AnimatedText>
      ) : (
        t(textKey)
      )}
    </Component>
  );
}
