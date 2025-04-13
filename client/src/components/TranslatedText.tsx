import { ReactNode } from "react";
import { useTranslation } from "@/hooks/use-language";
import AnimatedText from "./AnimatedText";

interface TranslatedTextProps {
  textKey: string;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
  animationType?: "fade" | "slideUp" | "letterReveal" | "ripple" | "sweepRight";
  staggerLetters?: boolean;
  duration?: number;
  ease?: "easeInOut" | "easeOut" | "easeIn" | "anticipate" | "bounce";
}

export default function TranslatedText({ 
  textKey, 
  as = "span", 
  className = "",
  animationType = "fade",
  staggerLetters = false,
  duration = 0.5,
  ease = "easeInOut" 
}: TranslatedTextProps) {
  const { t, currentLanguage } = useTranslation();
  const Component = as;
  
  // Choose animation type based on context or importance
  const getAnimationType = () => {
    // For hero titles or important headings
    if (
      textKey.includes("title") || 
      textKey.includes("Title") || 
      as === "h1" || 
      as === "h2"
    ) {
      return staggerLetters ? "letterReveal" : "ripple";
    }
    
    // For buttons or calls to action
    if (
      textKey.includes("CTA") || 
      textKey.includes("button") || 
      as === "button"
    ) {
      return "sweepRight";
    }
    
    // For navigation items
    if (
      textKey.includes("nav") || 
      textKey.includes("menu") || 
      className.includes("nav")
    ) {
      return "slideUp";
    }
    
    // Use the provided animation type as default
    return animationType;
  };

  return (
    <Component className={className}>
      <AnimatedText 
        type={getAnimationType()} 
        staggerChildren={staggerLetters}
        duration={duration}
        ease={ease}
      >
        {t(textKey)}
      </AnimatedText>
    </Component>
  );
}
