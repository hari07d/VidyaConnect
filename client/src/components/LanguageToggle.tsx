import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Check, Globe, Languages } from "lucide-react";
import { useLanguage, type Language, languageLabels, useTranslation } from "@/hooks/use-language";
import { cn } from "@/lib/utils";
import TranslatedText from "@/components/TranslatedText";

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

export default function LanguageToggle() {
  const { currentLanguage, setLanguage } = useLanguage();
  const { t } = useTranslation();

  console.log("LanguageToggle rendered, current language:", currentLanguage);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="ghost" 
          size="sm" 
          className="relative h-8 px-3 text-sm font-medium flex items-center gap-2 hover:bg-primary/5 transition-all duration-300"
        >
          <Globe className="h-4 w-4" />
          <span className="hidden md:inline-block">{languageLabels[currentLanguage]}</span>
          <span className="md:hidden">{languageFlags[currentLanguage]}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[240px] p-2">
        <div className="mb-2 px-2 py-1.5 text-sm font-semibold text-muted-foreground">
          {t('selectLanguage')}
        </div>
        <DropdownMenuSeparator />
        {(Object.keys(languageLabels) as Language[]).map((lang) => (
          <DropdownMenuItem
            key={lang}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              console.log("Language selected:", lang);
              setLanguage(lang);
            }}
            className={cn(
              "flex items-center gap-2.5 px-3 py-1.5 cursor-pointer rounded-md",
              currentLanguage === lang ? "bg-orange-50 text-orange-700" : ""
            )}
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-md border bg-background text-lg">
              {languageFlags[lang]}
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-medium">{languageLabels[lang]}</span>
              <span className="text-xs text-muted-foreground">{regionNames[lang]}</span>
            </div>
            {currentLanguage === lang && (
              <Check className="ml-auto h-4 w-4 text-orange-600" />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}