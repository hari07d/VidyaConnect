import { useState } from "react";
import { useLanguage, Language, languageLabels, translations } from "@/hooks/use-language";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from "@/components/ui/tabs";
import { 
  Check, 
  Globe,
  Languages
} from "lucide-react";
import { useTranslation } from "@/hooks/use-language";
import TranslatedText from "@/components/TranslatedText";

// Component for displaying language flags with selection functionality
const LanguageOption = ({ 
  language, 
  isSelected, 
  onSelect 
}: { 
  language: Language; 
  isSelected: boolean; 
  onSelect: () => void 
}) => {
  const getFlag = (lang: Language) => {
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

  const getRegion = (lang: Language) => {
    switch (lang) {
      case 'en': return 'English';
      case 'hi': return 'Hindi - India';
      case 'kn': return 'Kannada - Karnataka';
      case 'te': return 'Telugu - Andhra Pradesh & Telangana';
      case 'ta': return 'Tamil - Tamil Nadu';
      case 'sa': return 'Sanskrit - Classical';
      default: return '';
    }
  };

  const getFontClass = (lang: Language) => {
    switch (lang) {
      case 'hi': return 'font-hindi';
      case 'kn': return 'font-kannada';
      case 'te': return 'font-telugu';
      case 'ta': return 'font-tamil';
      case 'sa': return 'font-sanskrit';
      default: return '';
    }
  };

  return (
    <div 
      className={`p-4 border rounded-lg flex items-center gap-3 cursor-pointer transition-all duration-300 ${
        isSelected ? 'bg-primary/10 border-primary/30' : 'hover:bg-muted/50'
      }`}
      onClick={onSelect}
    >
      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-muted/30 text-2xl">
        {getFlag(language)}
      </div>
      <div className="flex-1">
        <div className="font-medium">{languageLabels[language]}</div>
        <div className="text-sm text-muted-foreground">{getRegion(language)}</div>
      </div>
      {isSelected && <Check className="h-5 w-5 text-primary" />}
    </div>
  );
}

// Sample text preview component
const LanguagePreview = ({ language }: { language: Language }) => {
  // Get text samples for the selected language
  const getFontClass = (lang: Language) => {
    switch (lang) {
      case 'hi': return 'font-hindi';
      case 'kn': return 'font-kannada';
      case 'te': return 'font-telugu';
      case 'ta': return 'font-tamil';
      case 'sa': return 'font-sanskrit';
      default: return '';
    }
  };

  const getTextDirection = (lang: Language) => {
    // Most Indian languages are LTR, but keeping this for future RTL language support
    return 'ltr';
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className={getFontClass(language)}>
            {translations[language].sampleText || translations['en'].sampleText}
          </CardTitle>
        </CardHeader>
        <CardContent className={`${getFontClass(language)}`} dir={getTextDirection(language)}>
          <p className="text-lg mb-4">
            {translations[language].templeDescription || translations['en'].templeDescription}
          </p>
          <div className="space-y-2">
            <h3 className="font-medium">
              {translations[language].dailySchedule || translations['en'].dailySchedule}
            </h3>
            <ul className="list-disc list-inside space-y-1">
              <li>{translations[language].morningAarti || translations['en'].morningAarti}</li>
              <li>{translations[language].noonPrayer || translations['en'].noonPrayer}</li>
              <li>{translations[language].eveningCeremony || translations['en'].eveningCeremony}</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function LanguageSettingsPage() {
  const { t } = useTranslation();
  const { currentLanguage, setLanguage } = useLanguage();
  const [selectedLanguage, setSelectedLanguage] = useState<Language>(currentLanguage);
  
  const handleLanguageChange = (language: Language) => {
    setSelectedLanguage(language);
    setLanguage(language);
  };

  const availableLanguages: Language[] = ['en', 'hi', 'kn', 'te', 'ta', 'sa'];

  return (
    <div className="container py-10 max-w-6xl">
      <div className="flex items-center gap-3 mb-6">
        <Languages className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            <TranslatedText textKey="languageSettings" />
          </h1>
          <p className="text-muted-foreground">
            <TranslatedText textKey="languageSettingsDesc" />
          </p>
        </div>
      </div>

      <Tabs defaultValue="selection" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="selection">
            <TranslatedText textKey="languageSelection" />
          </TabsTrigger>
          <TabsTrigger value="preview">
            <TranslatedText textKey="textPreview" />
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="selection" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {availableLanguages.map((language) => (
              <LanguageOption
                key={language}
                language={language}
                isSelected={selectedLanguage === language}
                onSelect={() => handleLanguageChange(language)}
              />
            ))}
          </div>
          
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>
                <div className="flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  <TranslatedText textKey="languageNoteTitle" />
                </div>
              </CardTitle>
              <CardDescription>
                <TranslatedText textKey="languageNoteDesc" />
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                <TranslatedText textKey="languagePreferenceStored" />
              </p>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="preview" className="mt-6">
          <LanguagePreview language={selectedLanguage} />
        </TabsContent>
      </Tabs>
    </div>
  );
}