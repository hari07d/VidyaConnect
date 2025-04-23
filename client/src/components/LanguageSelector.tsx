import React, { useState } from "react";
import { useLanguage, type Language, languageLabels } from "@/hooks/use-language";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Globe, Check, Languages } from "lucide-react";
import TranslatedText from "@/components/TranslatedText";
import { ScrollArea } from "@/components/ui/scroll-area";

// Language flag emojis
const languageFlags: Record<Language, string> = {
  en: "🇬🇧",
  kn: "🇮🇳",
  te: "🇮🇳",
  ta: "🇮🇳",
  hi: "🇮🇳",
  sa: "🇮🇳",
};

// Region names
const regionNames: Record<Language, string> = {
  en: "English",
  kn: "Karnataka",
  te: "Andhra/Telangana",
  ta: "Tamil Nadu",
  hi: "Hindi",
  sa: "Sanskrit",
};

// Language details with descriptions
const languageDetails: Record<Language, { name: string, nativeName: string, description: string }> = {
  en: { 
    name: "English", 
    nativeName: "English", 
    description: "International language widely used in temple communication"
  },
  kn: { 
    name: "Kannada", 
    nativeName: "ಕನ್ನಡ", 
    description: "The official language of Karnataka state"
  },
  te: { 
    name: "Telugu", 
    nativeName: "తెలుగు", 
    description: "Language of Andhra Pradesh and Telangana"
  },
  ta: { 
    name: "Tamil", 
    nativeName: "தமிழ்", 
    description: "Classical language of Tamil Nadu with rich history"
  },
  hi: { 
    name: "Hindi", 
    nativeName: "हिन्दी", 
    description: "Widely spoken language across northern India"
  },
  sa: { 
    name: "Sanskrit", 
    nativeName: "संस्कृतम्", 
    description: "Ancient language of Vedic texts and Hindu scriptures"
  },
};

export default function LanguageSelector() {
  const { currentLanguage, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="relative group overflow-hidden h-8 px-2"
          data-language-selector-trigger
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setOpen(true);
          }}
        >
          <div className="flex items-center gap-1.5">
            <Globe className="h-4 w-4 group-hover:text-primary transition-colors" />
            <span className="hidden md:inline-block text-sm">{languageLabels[currentLanguage]}</span>
            <span className="md:hidden">{languageFlags[currentLanguage]}</span>
          </div>
        </Button>
      </DialogTrigger>
      
      <DialogContent className="w-full max-w-md overflow-hidden border-amber-300/40 dark:border-amber-700/40 bg-gradient-to-b from-amber-50 to-white dark:from-amber-950/40 dark:to-black/70">
        {/* Decorative pattern background */}
        <div className="absolute inset-0 overflow-hidden opacity-5 pointer-events-none">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <pattern id="languagePattern" patternUnits="userSpaceOnUse" width="60" height="60" patternTransform="rotate(45)">
              <path d="M10,10 L20,20 M0,20 L20,0 M15,25 L25,15" stroke="currentColor" strokeWidth="1" fill="none" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#languagePattern)" />
          </svg>
        </div>

        {/* Header with ornamental design */}
        <DialogHeader className="pb-3 relative">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-300 via-orange-400 to-amber-300"></div>
          <DialogTitle className="flex items-center gap-2 text-lg pt-3">
            <div className="p-2 bg-gradient-to-br from-amber-100 to-orange-200 dark:from-amber-800/50 dark:to-orange-700/40 rounded-full shadow-md">
              <Languages className="h-5 w-5 text-orange-700 dark:text-orange-300" /> 
            </div>
            <span className="text-orange-800 dark:text-orange-200 font-serif tracking-wide">
              <TranslatedText textKey="language.selector.title" defaultText="Select Your Language" />
            </span>
          </DialogTitle>
          <DialogDescription className="mt-2 text-sm opacity-80 text-orange-700 dark:text-orange-300">
            <TranslatedText 
              textKey="language.selector.description" 
              defaultText="Choose from 6 languages including regional Indian languages" 
            />
          </DialogDescription>
          
          {/* Decorative divider */}
          <div className="mt-3 relative h-1 overflow-hidden rounded-full">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-200 via-amber-300 to-orange-200 dark:from-orange-800/40 dark:via-amber-700/50 dark:to-orange-800/40 animate-shimmer"></div>
          </div>
        </DialogHeader>
        
        <ScrollArea className="max-h-[400px] pr-3 mt-2 overflow-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 p-1">
            {(Object.keys(languageLabels) as Language[]).map((lang) => (
              <button
                key={lang}
                onClick={() => {
                  setLanguage(lang);
                  setOpen(false);
                }}
                className={`relative flex items-start gap-3 p-4 rounded-lg transition-all group overflow-hidden
                  ${currentLanguage === lang 
                    ? "bg-gradient-to-b from-amber-100 to-orange-50 dark:from-amber-900/30 dark:to-orange-900/20 border-2 border-amber-300 dark:border-amber-700 shadow-md" 
                    : "bg-white/90 dark:bg-black/20 border border-amber-200/50 dark:border-amber-800/30 hover:border-amber-300 dark:hover:border-amber-700 hover:shadow-sm"
                  }`}
              >
                {/* Selected indicator */}
                {currentLanguage === lang && (
                  <div className="absolute top-2 right-2 w-5 h-5 bg-orange-500 text-white rounded-full flex items-center justify-center">
                    <Check className="h-3 w-3" />
                  </div>
                )}
                
                {/* Language flag */}
                <div className={`flex items-center justify-center w-12 h-12 rounded-full text-2xl
                  ${currentLanguage === lang 
                    ? "bg-gradient-to-br from-amber-50 to-orange-100 dark:from-amber-900/60 dark:to-orange-800/40 border border-amber-200 dark:border-amber-700/50" 
                    : "bg-amber-50 dark:bg-amber-950/50 border border-amber-100 dark:border-amber-800/30"
                  }`}
                >
                  {languageFlags[lang]}
                </div>
                
                <div className="flex flex-col">
                  <div className="font-medium text-orange-900 dark:text-orange-200">
                    {languageDetails[lang].name}
                  </div>
                  <div className="text-sm text-orange-800 dark:text-orange-300 font-semibold mt-0.5">
                    {languageDetails[lang].nativeName}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1 pr-7">
                    {languageDetails[lang].description}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </ScrollArea>
        
        {/* Footer with ornamental design */}
        <DialogFooter className="mt-3 pt-3 flex items-center justify-between border-t border-amber-200/30 dark:border-amber-800/30 relative">
          {/* Decorative footer pattern */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-300 via-orange-400 to-amber-300"></div>
          
          <Button 
            variant="outline" 
            onClick={() => setOpen(false)}
            className="px-3 py-1.5 h-auto bg-gradient-to-b from-amber-50 to-orange-50 hover:from-amber-100 hover:to-orange-100 border-amber-200 dark:from-amber-950/40 dark:to-orange-950/30 dark:hover:from-amber-900/50 dark:hover:to-orange-900/40 dark:border-amber-700 text-orange-800 dark:text-orange-200"
          >
            <TranslatedText textKey="close" defaultText="Close" />
          </Button>
          
          <div className="text-xs text-muted-foreground italic">
            <TranslatedText 
              textKey="language.selector.help" 
              defaultText="Change language at any time" 
            />
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}