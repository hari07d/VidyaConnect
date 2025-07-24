
import React, { useRef, useState } from "react";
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
import { ChevronDown, Globe, Check, Languages, Sparkles } from "lucide-react";

// Enhanced language data with richer information
const languageData: Record<Language, {
  flag: string;
  name: string;
  nativeName: string;
  region: string;
  direction: 'ltr' | 'rtl';
  ariaLabel: string;
  gradient: string;
  accent: string;
  script: string;
}> = {
  en: { 
    flag: "🇬🇧", 
    name: "English", 
    nativeName: "English", 
    region: "Global",
    direction: 'ltr',
    ariaLabel: "Switch to English language",
    gradient: "from-blue-500 to-indigo-600",
    accent: "text-blue-600",
    script: "Latin"
  },
  kn: { 
    flag: "🇮🇳", 
    name: "Kannada", 
    nativeName: "ಕನ್ನಡ", 
    region: "Karnataka, India",
    direction: 'ltr',
    ariaLabel: "Switch to Kannada language (ಕನ್ನಡ)",
    gradient: "from-green-500 to-emerald-600",
    accent: "text-green-600",
    script: "Kannada"
  },
  te: { 
    flag: "🇮🇳", 
    name: "Telugu", 
    nativeName: "తెలుగు", 
    region: "Andhra Pradesh & Telangana",
    direction: 'ltr',
    ariaLabel: "Switch to Telugu language (తెలుగు)",
    gradient: "from-purple-500 to-violet-600",
    accent: "text-purple-600",
    script: "Telugu"
  },
  ta: { 
    flag: "🇮🇳", 
    name: "Tamil", 
    nativeName: "தமிழ்", 
    region: "Tamil Nadu, India",
    direction: 'ltr',
    ariaLabel: "Switch to Tamil language (தமிழ்)",
    gradient: "from-orange-500 to-red-600",
    accent: "text-orange-600",
    script: "Tamil"
  },
  hi: { 
    flag: "🇮🇳", 
    name: "Hindi", 
    nativeName: "हिन्दी", 
    region: "Northern India",
    direction: 'ltr',
    ariaLabel: "Switch to Hindi language (हिन्दी)",
    gradient: "from-red-500 to-pink-600",
    accent: "text-red-600",
    script: "Devanagari"
  },
  sa: { 
    flag: "🕉️", 
    name: "Sanskrit", 
    nativeName: "संस्कृतम्", 
    region: "India (Classical)",
    direction: 'ltr',
    ariaLabel: "Switch to Sanskrit language (संस्कृतम्)",
    gradient: "from-yellow-500 to-amber-600",
    accent: "text-yellow-600",
    script: "Devanagari"
  },
};

export default function LanguageSelector() {
  const { currentLanguage, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const currentLangData = languageData[currentLanguage];
  const triggerRef = useRef<HTMLButtonElement>(null);

  const handleLanguageChange = (language: Language) => {
    const previousLanguage = currentLangData.name;
    const newLanguage = languageData[language].name;
    
    setLanguage(language);
    setIsOpen(false);
    
    // Enhanced announcement with sound effect simulation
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
    <div role="region" aria-label="Language selection" className="relative">
      {/* Ambient glow effect */}
      <div className={`absolute -inset-1 bg-gradient-to-r ${currentLangData.gradient} rounded-lg blur opacity-25 animate-pulse`}></div>
      
      <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
        <DropdownMenuTrigger asChild>
          <Button 
            ref={triggerRef}
            variant="outline" 
            size="sm" 
            className="relative gap-2 bg-white/90 backdrop-blur-sm border-2 hover:bg-white/95 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-all duration-300 hover:scale-105 hover:shadow-lg"
            aria-label={`Current language: ${currentLangData.name} (${currentLangData.nativeName}). Click to change language`}
            aria-haspopup="menu"
            aria-expanded={isOpen}
          >
            {/* Animated flag with glow */}
            <span 
              className="text-lg animate-bounce-subtle drop-shadow-sm" 
              role="img" 
              aria-label={`${currentLangData.region} flag`}
              style={{
                filter: 'drop-shadow(0 0 8px rgba(255, 215, 0, 0.6))',
                animation: 'subtle-glow 2s ease-in-out infinite alternate'
              }}
            >
              {currentLangData.flag}
            </span>
            
            {/* Enhanced text display */}
            <div className="hidden sm:flex flex-col items-start">
              <span className={`font-medium text-sm ${currentLangData.accent}`}>
                {currentLangData.name}
              </span>
              <span className="text-xs text-muted-foreground font-sanskrit">
                {currentLangData.nativeName}
              </span>
            </div>
            
            {/* Animated chevron */}
            <ChevronDown 
              className={`h-3 w-3 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} 
              aria-hidden="true"
            />
            
            {/* Language indicator badge */}
            <Badge 
              variant="secondary" 
              className={`absolute -top-2 -right-2 text-xs px-1 py-0 bg-gradient-to-r ${currentLangData.gradient} text-white border-0 shadow-md`}
            >
              {currentLanguage.toUpperCase()}
            </Badge>
          </Button>
        </DropdownMenuTrigger>
        
        <DropdownMenuContent 
          align="end" 
          className="w-80 p-2 bg-white/95 backdrop-blur-md border-2 shadow-2xl rounded-xl"
          role="menu"
          aria-label="Available languages"
        >
          {/* Enhanced header */}
          <DropdownMenuLabel className="flex items-center gap-3 text-base font-bold py-3 px-2">
            <div className="relative">
              <Globe className="h-5 w-5 text-primary" aria-hidden="true" />
              <Sparkles className="h-3 w-3 text-yellow-500 absolute -top-1 -right-1 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <Languages className="h-4 w-4" />
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Select Language
                </span>
              </div>
              <p className="text-xs text-muted-foreground font-normal mt-1">
                Choose your preferred language for temple content
              </p>
            </div>
          </DropdownMenuLabel>
          
          <DropdownMenuSeparator className="my-2" />
          
          {/* Enhanced language options */}
          <div className="grid gap-1">
            {Object.entries(languageData).map(([key, data]) => {
              const language = key as Language;
              const isSelected = currentLanguage === language;
              
              return (
                <DropdownMenuItem
                  key={language}
                  onClick={() => handleLanguageChange(language)}
                  className={`flex items-center gap-4 p-4 cursor-pointer rounded-lg transition-all duration-300 hover:shadow-md border-2 border-transparent ${
                    isSelected 
                      ? `bg-gradient-to-r ${data.gradient} text-white shadow-lg border-white/30 transform scale-[1.02]` 
                      : 'hover:bg-gray-50 hover:border-gray-200 hover:scale-[1.01]'
                  }`}
                  role="menuitemradio"
                  aria-checked={isSelected}
                  aria-label={data.ariaLabel}
                  tabIndex={0}
                >
                  {/* Flag with enhanced effects */}
                  <div className="relative flex-shrink-0">
                    <span 
                      className="text-2xl block transform transition-transform duration-300 hover:scale-110" 
                      role="img" 
                      aria-label={`${data.region} flag`}
                      style={{
                        filter: isSelected 
                          ? 'drop-shadow(0 0 10px rgba(255, 255, 255, 0.8))' 
                          : 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1))'
                      }}
                    >
                      {data.flag}
                    </span>
                    {isSelected && (
                      <div className="absolute -inset-1 bg-white/30 rounded-full animate-ping"></div>
                    )}
                  </div>
                  
                  {/* Enhanced language information */}
                  <div className="flex-1 min-w-0">
                    {/* Main language name */}
                    <div className="flex items-center gap-2 mb-1">
                      <p className={`font-bold text-base truncate ${isSelected ? 'text-white' : 'text-gray-900'}`}>
                        {data.name}
                      </p>
                      <Badge 
                        variant="outline" 
                        className={`text-xs px-2 py-0 ${
                          isSelected 
                            ? 'border-white/50 text-white bg-white/20' 
                            : 'border-gray-300 text-gray-600'
                        }`}
                      >
                        {data.script}
                      </Badge>
                    </div>
                    
                    {/* Native name with enhanced styling */}
                    <p 
                      className={`text-sm font-medium truncate mb-1 ${
                        isSelected ? 'text-white/90' : 'text-gray-700'
                      }`}
                      dir={data.direction}
                      lang={language}
                      style={{ fontFamily: 'inherit' }}
                    >
                      {data.nativeName}
                    </p>
                    
                    {/* Region with icon */}
                    <div className="flex items-center gap-1">
                      <div className={`w-2 h-2 rounded-full ${isSelected ? 'bg-white/60' : 'bg-gray-400'}`}></div>
                      <p className={`text-xs truncate ${isSelected ? 'text-white/70' : 'text-gray-500'}`}>
                        {data.region}
                      </p>
                    </div>
                  </div>
                  
                  {/* Selection indicator */}
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {isSelected && (
                      <>
                        <Check 
                          className="h-5 w-5 text-white animate-scale-in" 
                          aria-hidden="true"
                          style={{ animation: 'checkmark-appear 0.3s ease-out forwards' }}
                        />
                        <Badge 
                          variant="secondary" 
                          className="text-xs bg-white/20 text-white border-white/30 animate-fade-in"
                        >
                          ✓ Active
                        </Badge>
                      </>
                    )}
                  </div>
                </DropdownMenuItem>
              );
            })}
          </div>
          
          <DropdownMenuSeparator className="my-3" />
          
          {/* Enhanced accessibility info */}
          <div className="px-3 py-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-100">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
              <p className="text-xs font-semibold text-blue-800">
                Quick Navigation
              </p>
            </div>
            <p className="text-xs text-blue-600 leading-relaxed">
              Use ↑↓ arrow keys to navigate • Press Enter to select • ESC to close
            </p>
            <p className="text-xs text-blue-500 mt-1">
              🌟 All temple content will be displayed in your selected language
            </p>
          </div>
        </DropdownMenuContent>
      </DropdownMenu>
      
      {/* Enhanced screen reader status */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        Current language: {currentLangData.name} ({currentLangData.nativeName}) - {currentLangData.region}
      </div>
      
      {/* Custom styles for animations */}
      <style jsx>{`
        @keyframes subtle-glow {
          0% { filter: drop-shadow(0 0 5px rgba(255, 215, 0, 0.4)); }
          100% { filter: drop-shadow(0 0 15px rgba(255, 215, 0, 0.8)); }
        }
        
        @keyframes checkmark-appear {
          0% { transform: scale(0) rotate(-45deg); opacity: 0; }
          50% { transform: scale(1.2) rotate(-45deg); opacity: 1; }
          100% { transform: scale(1) rotate(0); opacity: 1; }
        }
        
        @keyframes fade-in {
          0% { opacity: 0; transform: translateX(10px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        
        .animate-scale-in {
          animation: checkmark-appear 0.3s ease-out forwards;
        }
        
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
        
        .animate-bounce-subtle {
          animation: bounce 2s infinite;
        }
      `}</style>
    </div>
  );
}
