import { useLanguage, languageLabels, Language } from "@/hooks/use-language";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Globe, Check, Settings } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import TranslatedText from "./TranslatedText";

interface LanguageSwitcherProps {
  className?: string;
  buttonClassName?: string;
  compact?: boolean;
}

export default function LanguageSwitcher({ className = '', buttonClassName = '', compact = false }: LanguageSwitcherProps) {
  const { currentLanguage, setLanguage } = useLanguage();
  
  const getLanguageLabel = (lang: Language): string => {
    return languageLabels[lang];
  };
  
  const getLanguageFlag = (lang: Language): string => {
    switch (lang) {
      case 'en': return '🇺🇸';
      case 'hi': return '🇮🇳';
      case 'kn': return '🇮🇳';
      case 'te': return '🇮🇳';
      case 'ta': return '🇮🇳';
      case 'sa': return '🇮🇳';
      default: return '🌐';
    }
  };

  const getFontClass = (lang: Language): string => {
    switch (lang) {
      case 'kn': return 'font-kannada';
      case 'te': return 'font-telugu';
      case 'ta': return 'font-tamil';
      case 'hi': return 'font-hindi';
      case 'sa': return 'font-sanskrit';
      default: return '';
    }
  };

  const availableLanguages: Language[] = ['en', 'kn', 'te', 'ta', 'hi', 'sa'];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="ghost" 
          size={compact ? "sm" : "default"} 
          className={cn("flex items-center gap-2", buttonClassName)}
        >
          <Globe className={cn("h-4 w-4", compact ? "h-3.5 w-3.5" : "")} />
          {!compact && (
            <span className="hidden md:inline-block">
              <TranslatedText textKey="language" defaultText="Language" />
            </span>
          )}
          <Badge variant="outline" className="ml-1 px-1 py-0 text-xs font-normal">
            {currentLanguage.toUpperCase()}
          </Badge>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuLabel>
          <TranslatedText textKey="selectLanguage" defaultText="Select language" />
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {availableLanguages.map((lang) => (
          <DropdownMenuItem
            key={lang}
            className="flex justify-between cursor-pointer"
            onClick={() => setLanguage(lang)}
          >
            <div className="flex items-center gap-2">
              <span className="text-base">{getLanguageFlag(lang)}</span>
              <span className={getFontClass(lang)}>{getLanguageLabel(lang)}</span>
            </div>
            {currentLanguage === lang && (
              <Check className="h-4 w-4 text-primary" />
            )}
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem 
          className="flex justify-between cursor-pointer"
          onClick={(e) => {
            e.preventDefault();
            // Open LanguageSelector dialog if it exists
            const langButton = document.querySelector('[data-language-selector-trigger]');
            if (langButton) {
              (langButton as HTMLButtonElement).click();
            }
          }}
        >
          <div className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            <TranslatedText textKey="languageSettings" defaultText="Language Settings" />
          </div>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}