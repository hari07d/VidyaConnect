import { useEffect } from "react";
import LanguageSelector from "@/components/LanguageSelector";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import TranslatedText from "@/components/TranslatedText";
import { Globe } from "lucide-react";

export default function LanguagePage() {
  // This is a dedicated page that uses the LanguageSelector component directly
  useEffect(() => {
    // Set page title
    document.title = "Language Settings | Poornaprajna Vidyapeetha";
  }, []);

  return (
    <div className="container mx-auto py-8">
      <div 
        className="max-w-lg mx-auto bg-card rounded-lg shadow-lg overflow-hidden"
        style={{
          backgroundImage: 'url("/images/temple-pattern-bg.svg")',
          backgroundSize: '200px',
          backgroundRepeat: 'repeat',
          opacity: 0.95,
        }}
      >
        <div className="relative p-6 bg-background/95 backdrop-blur-sm">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-orange-500 to-orange-600"></div>
          
          <CardHeader className="p-0 mb-6">
            <div className="flex items-center justify-center mb-4">
              <div className="h-12 w-12 rounded-full bg-orange-100 flex items-center justify-center">
                <Globe className="h-7 w-7 text-orange-600" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold text-center">
              <TranslatedText textKey="language.title" defaultText="Language Settings" />
            </CardTitle>
            <CardDescription className="text-center mt-2">
              <TranslatedText 
                textKey="language.description" 
                defaultText="Choose your preferred language for the best experience"
              />
            </CardDescription>
          </CardHeader>
          
          <CardContent className="p-0">
            <div className="bg-muted/30 rounded-lg p-4">
              <LanguageSelector />
            </div>
          </CardContent>
        </div>
      </div>
    </div>
  );
}