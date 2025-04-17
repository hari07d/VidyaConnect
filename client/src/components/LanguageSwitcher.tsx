import React from 'react';
import { useLanguage, type Language, languageLabels } from '@/hooks/use-language';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

// Language flag emojis corresponding to each language
const languageFlags: Record<Language, string> = {
  en: "🇬🇧",
  kn: "🇮🇳",
  te: "🇮🇳",
  ta: "🇮🇳",
  hi: "🇮🇳",
  sa: "🇮🇳",
};

// Display names for regions
const regionNames: Record<Language, string> = {
  en: "English",
  kn: "Karnataka",
  te: "Andhra/Telangana",
  ta: "Tamil Nadu",
  hi: "Hindi",
  sa: "Sanskrit",
};

interface LanguageSwitcherProps {
  className?: string;
  buttonClassName?: string;
  compact?: boolean;
}

export default function LanguageSwitcher({ className = '', buttonClassName = '', compact = false }: LanguageSwitcherProps) {
  const { currentLanguage, setLanguage } = useLanguage();
  
  return (
    <div className={cn('flex flex-wrap gap-2', className)}>
      {(Object.keys(languageLabels) as Language[]).map((lang) => (
        <Button
          key={lang}
          variant={currentLanguage === lang ? 'default' : 'outline'} 
          size="sm"
          onClick={() => setLanguage(lang)}
          className={cn(
            'relative transition-all',
            currentLanguage === lang 
              ? 'bg-orange-600 hover:bg-orange-700 text-white' 
              : 'hover:border-orange-300 hover:bg-orange-50',
            compact ? 'px-2 py-1 h-8' : 'px-3 py-2 h-10',
            buttonClassName
          )}
        >
          <span className="mr-2 text-lg">{languageFlags[lang]}</span>
          {!compact && (
            <div className="flex flex-col items-start">
              <span className="text-sm font-medium">{languageLabels[lang]}</span>
              <span className="text-[10px] opacity-80">{regionNames[lang]}</span>
            </div>
          )}
          {compact && <span className="text-xs font-medium">{languageLabels[lang]}</span>}
          {currentLanguage === lang && (
            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-orange-100 text-orange-600 shadow-sm border border-orange-200">
              <Check className="h-2.5 w-2.5" />
            </span>
          )}
        </Button>
      ))}
    </div>
  );
}