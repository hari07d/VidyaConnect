import React, { useRef } from "react";
import { useLanguage, type Language } from "@/hooks/use-language";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, Globe, Check } from "lucide-react";

// Language data with accessibility information
const languageData: Record<Language, {
  flag: string;
  name: string;
  nativeName: string;
  region: string;
  direction: 'ltr' | 'rtl';
  ariaLabel: string;
}> = {
  en: { 
    flag: "🇬🇧", 
    name: "English", 
    nativeName: "English", 
    region: "Global",
    direction: 'ltr',
    ariaLabel: "Switch to English language"
  },
  kn: { 
    flag: "🇮🇳", 
    name: "Kannada", 
    nativeName: "ಕನ್ನಡ", 
    region: "Karnataka, India",
    direction: 'ltr',
    ariaLabel: "Switch to Kannada language (ಕನ್ನಡ)"
  },
  te: { 
    flag: "🇮🇳", 
    name: "Telugu", 
    nativeName: "తెలుగు", 
    region: "Andhra Pradesh and Telangana, India",
    direction: 'ltr',
    ariaLabel: "Switch to Telugu language (తెలుగు)"
  },
  ta: { 
    flag: "🇮🇳", 
    name: "Tamil", 
    nativeName: "தமிழ்", 
    region: "Tamil Nadu, India",
    direction: 'ltr',
    ariaLabel: "Switch to Tamil language (தமிழ்)"
  },
  hi: { 
    flag: "🇮🇳", 
    name: "Hindi", 
    nativeName: "हिन्दी", 
    region: "Northern India",
    direction: 'ltr',
    ariaLabel: "Switch to Hindi language (हिन्दी)"
  },
  sa: { 
    flag: "🕉️", 
    name: "Sanskrit", 
    nativeName: "संस्कृतम्", 
    region: "India (Classical)",
    direction: 'ltr',
    ariaLabel: "Switch to Sanskrit language (संस्कृतम्)"
  },
};

export default function LanguageSelector() {
  const { currentLanguage, setLanguage } = useLanguage();
  const currentLangData = languageData[currentLanguage];
  const triggerRef = useRef<HTMLButtonElement>(null);

  const handleLanguageChange = (language: Language) => {
    const previousLanguage = currentLangData.name;
    const newLanguage = languageData[language].name;
    
    setLanguage(language);
    
    // Announce language change to screen readers
    const announcement = `Language changed from ${previousLanguage} to ${newLanguage}`;
    const srAnnouncement = document.createElement('div');
    srAnnouncement.setAttribute('aria-live', 'polite');
    srAnnouncement.setAttribute('aria-atomic', 'true');
    srAnnouncement.className = 'sr-only';
    srAnnouncement.textContent = announcement;
    document.body.appendChild(srAnnouncement);
    
    // Clean up announcement after delay
    setTimeout(() => {
      document.body.removeChild(srAnnouncement);
    }, 1000);

    // Return focus to trigger button
    setTimeout(() => {
      triggerRef.current?.focus();
    }, 100);
  };

  return (
    <div role="region" aria-label="Language selection">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button 
            ref={triggerRef}
            variant="outline" 
            size="sm" 
            className="gap-2 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            aria-label={`Current language: ${currentLangData.name} (${currentLangData.nativeName}). Click to change language`}
            aria-haspopup="menu"
            aria-expanded={false}
          >
            <span 
              className="text-lg" 
              role="img" 
              aria-label={`${currentLangData.region} flag`}
            >
              {currentLangData.flag}
            </span>
            <span className="hidden sm:inline font-medium">
              {currentLangData.name}
            </span>
            <ChevronDown 
              className="h-3 w-3" 
              aria-hidden="true"
            />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent 
          align="end" 
          className="w-64"
          role="menu"
          aria-label="Available languages"
        >
          <DropdownMenuLabel className="flex items-center gap-2 text-sm font-semibold">
            <Globe className="h-4 w-4" aria-hidden="true" />
            Select Language
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          {Object.entries(languageData).map(([key, data]) => {
            const language = key as Language;
            const isSelected = currentLanguage === language;
            
            return (
              <DropdownMenuItem
                key={language}
                onClick={() => handleLanguageChange(language)}
                className={`flex items-center gap-3 p-3 cursor-pointer focus:outline-none focus:bg-primary/10 ${
                  isSelected ? 'bg-primary/10 font-medium' : ''
                }`}
                role="menuitemradio"
                aria-checked={isSelected}
                aria-label={data.ariaLabel}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleLanguageChange(language);
                  }
                }}
              >
                <span 
                  className="text-lg flex-shrink-0" 
                  role="img" 
                  aria-label={`${data.region} flag`}
                >
                  {data.flag}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate" dir={data.direction}>
                    {data.name}
                  </p>
                  <p 
                    className="text-xs text-muted-foreground truncate" 
                    dir={data.direction}
                    lang={language}
                  >
                    {data.nativeName}
                  </p>
                  <p className="text-xs text-muted-foreground/70 truncate">
                    {data.region}
                  </p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {isSelected && (
                    <>
                      <Check 
                        className="h-4 w-4 text-primary" 
                        aria-hidden="true"
                      />
                      <Badge 
                        variant="secondary" 
                        className="text-xs"
                        aria-label="Currently selected language"
                      >
                        Current
                      </Badge>
                    </>
                  )}
                </div>
              </DropdownMenuItem>
            );
          })}
          
          <DropdownMenuSeparator />
          
          {/* Accessibility info */}
          <div className="px-3 py-2">
            <p className="text-xs text-muted-foreground" role="note">
              Use keyboard arrows to navigate • Press Enter to select
            </p>
          </div>
        </DropdownMenuContent>
      </DropdownMenu>
      
      {/* Screen reader only status */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        Current language: {currentLangData.name} ({currentLangData.nativeName})
      </div>
    </div>
  );
}