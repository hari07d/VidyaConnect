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

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <span className="text-lg">{currentLangData.flag}</span>
          <span className="hidden sm:inline font-medium">{currentLangData.name}</span>
          <ChevronDown className="h-3 w-3" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel className="flex items-center gap-2">
          <Globe className="h-4 w-4" />
          Select Language
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {Object.entries(languageData).map(([key, data]) => {
          const language = key as Language;
          return (
            <DropdownMenuItem
              key={language}
              onClick={() => setLanguage(language)}
              className={`flex items-center gap-3 ${currentLanguage === language ? 'bg-primary/10' : ''}`}
            >
              <span className="text-lg">{data.flag}</span>
              <div className="flex-1">
                <p className="font-medium">{data.name}</p>
                <p className="text-xs text-muted-foreground">{data.nativeName}</p>
              </div>
              {currentLanguage === language && (
                <Badge variant="secondary" className="text-xs">Current</Badge>
              )}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}