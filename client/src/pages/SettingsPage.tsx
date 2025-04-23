import { useEffect } from "react";
import CombinedSettings from "@/components/CombinedSettings";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import TranslatedText from "@/components/TranslatedText";
import { Settings } from "lucide-react";

export default function SettingsPage() {
  // This is a dedicated page that uses the CombinedSettings component directly
  useEffect(() => {
    // Set page title
    document.title = "Settings | Poornaprajna Vidyapeetha";
  }, []);

  return (
    <div className="container mx-auto py-8">
      <div 
        className="max-w-2xl mx-auto bg-card rounded-lg shadow-lg overflow-hidden"
        style={{
          backgroundImage: 'url("/images/temple-pattern-bg.svg")',
          backgroundSize: '300px',
          backgroundRepeat: 'repeat',
          opacity: 0.95,
        }}
      >
        <div className="relative p-6 bg-background/95 backdrop-blur-sm">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-orange-500 to-orange-600"></div>
          
          <CardHeader className="p-0 mb-6">
            <div className="flex items-center justify-center mb-4">
              <div className="h-12 w-12 rounded-full bg-orange-100 flex items-center justify-center">
                <Settings className="h-7 w-7 text-orange-600" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold text-center">
              <TranslatedText textKey="settings.title" defaultText="Settings" />
            </CardTitle>
            <CardDescription className="text-center mt-2">
              <TranslatedText 
                textKey="settings.description" 
                defaultText="Customize your experience and manage preferences"
              />
            </CardDescription>
          </CardHeader>
          
          <CardContent className="p-0">
            <div className="bg-muted/30 rounded-lg p-4">
              <CombinedSettings />
            </div>
          </CardContent>
        </div>
      </div>
    </div>
  );
}