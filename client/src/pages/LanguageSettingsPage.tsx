import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { InfoIcon } from "lucide-react";
import LanguageSwitcher from '@/components/LanguageSwitcher';
import LanguageIndicator from '@/components/LanguageIndicator';
import TranslatedText from '@/components/TranslatedText';
import { useLanguage, languageLabels, type Language } from '@/hooks/use-language';

// Sample temple-specific terms in different languages
const templateTerms: Record<Language, Record<string, string>> = {
  en: {
    temple: "Temple",
    deity: "Deity",
    prayer: "Prayer",
    offering: "Offering",
    ritual: "Ritual",
    blessing: "Blessing",
  },
  kn: {
    temple: "ದೇವಾಲಯ",
    deity: "ದೇವರು",
    prayer: "ಪ್ರಾರ್ಥನೆ",
    offering: "ನೈವೇದ್ಯ",
    ritual: "ಪೂಜಾ ವಿಧಿ",
    blessing: "ಆಶೀರ್ವಾದ",
  },
  te: {
    temple: "దేవాలయం",
    deity: "దేవుడు",
    prayer: "ప్రార్థన",
    offering: "నైవేద్యం",
    ritual: "పూజా విధానం",
    blessing: "ఆశీర్వాదం",
  },
  ta: {
    temple: "கோயில்",
    deity: "கடவுள்",
    prayer: "பிரார்த்தனை",
    offering: "நைவேத்தியம்",
    ritual: "பூஜை முறை",
    blessing: "ஆசிர்வாதம்",
  },
  hi: {
    temple: "मंदिर",
    deity: "देवता",
    prayer: "प्रार्थना",
    offering: "नैवेद्य",
    ritual: "पूजा विधि",
    blessing: "आशीर्वाद",
  },
  sa: {
    temple: "देवालयः",
    deity: "देवः",
    prayer: "प्रार्थना",
    offering: "नैवेद्यम्",
    ritual: "पूजाविधिः",
    blessing: "आशीर्वादः",
  }
};

export default function LanguageSettingsPage() {
  const { currentLanguage } = useLanguage();
  
  return (
    <div className="container mx-auto py-8 px-4 md:px-6">
      <Card className="bg-gradient-to-br from-orange-50 to-amber-50 border-orange-100">
        <CardHeader className="pb-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
            <div>
              <CardTitle className="text-2xl md:text-3xl font-bold text-orange-800">
                <TranslatedText textKey="languageSettings" as="h1" />
              </CardTitle>
              <CardDescription className="text-orange-700/80 mt-1">
                <TranslatedText textKey="languageSettingsDesc" />
              </CardDescription>
            </div>
            <LanguageIndicator size="lg" className="self-start" />
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="selection" className="w-full">
            <TabsList className="w-full mb-6">
              <TabsTrigger value="selection" className="flex-1"><TranslatedText textKey="languageSelection" /></TabsTrigger>
              <TabsTrigger value="preview" className="flex-1"><TranslatedText textKey="textPreview" /></TabsTrigger>
            </TabsList>
            
            <TabsContent value="selection" className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-3 text-orange-800">
                  <TranslatedText textKey="selectYourLanguage" />
                </h3>
                <LanguageSwitcher />
              </div>
              
              <Alert className="bg-blue-50 border-blue-200 text-blue-800">
                <InfoIcon className="h-5 w-5 text-blue-500" />
                <AlertTitle className="text-blue-700 font-medium">
                  <TranslatedText textKey="languageNoteTitle" />
                </AlertTitle>
                <AlertDescription className="text-blue-600">
                  <TranslatedText textKey="languageNoteDesc" />
                </AlertDescription>
              </Alert>
            </TabsContent>
            
            <TabsContent value="preview" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {Object.entries(templateTerms[currentLanguage]).map(([key, term]) => (
                  <Card key={key} className="overflow-hidden">
                    <CardHeader className="bg-orange-100 py-2 px-4">
                      <CardTitle className="text-sm text-orange-800 font-medium capitalize">{key}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4">
                      <p className={`text-lg ${currentLanguage !== 'en' ? `font-${currentLanguage}` : ''}`}>{term}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              <div className="mt-6 p-4 rounded-lg bg-muted">
                <h3 className="font-semibold mb-2"><TranslatedText textKey="sampleText" /></h3>
                <p className="mb-4">
                  <TranslatedText textKey="templeDescription" />
                </p>
                <h4 className="font-medium mb-1"><TranslatedText textKey="dailySchedule" /></h4>
                <ul className="list-disc pl-5 space-y-1">
                  <li><TranslatedText textKey="morningAarti" /></li>
                  <li><TranslatedText textKey="noonPrayer" /></li>
                  <li><TranslatedText textKey="eveningCeremony" /></li>
                </ul>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
        <CardFooter className="bg-orange-50 border-t border-orange-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <p className="text-sm text-orange-700">
            <TranslatedText textKey="languagePreferenceStored" />
          </p>
          <div className="flex flex-wrap gap-1">
            {(Object.keys(languageLabels) as Language[]).map((lang) => (
              <LanguageIndicator key={lang} className="!bg-white" />
            ))}
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}