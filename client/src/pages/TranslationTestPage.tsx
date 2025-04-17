import { useTranslation } from "@/hooks/use-language";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage, languageLabels, Language } from "@/hooks/use-language";
import { Link } from "wouter";

export default function TranslationTestPage() {
  const { t } = useTranslation();
  const { currentLanguage, setLanguage } = useLanguage();
  
  // The keys we've fixed for duplication issues
  const keysToDemonstrate = [
    { name: "NavBar Online Services", key: "navOnlineServices" },
    { name: "Quick Links Online Services", key: "quickLinksOnlineServices" },
    { name: "Schedule Morning Aarti", key: "scheduleAarti" },
    { name: "Morning Aarti", key: "morningAarti" }
  ];

  return (
    <div className="container mx-auto p-6">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight">Translation Test Page</h1>
        <p className="text-muted-foreground mt-2">
          Testing fixed translation keys across all languages
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8 md:grid-cols-3 lg:grid-cols-6">
        {Object.entries(languageLabels).map(([code, label]) => (
          <Button
            key={code}
            variant={currentLanguage === code ? "default" : "outline"}
            onClick={() => setLanguage(code as Language)}
            className="w-full"
          >
            {label}
          </Button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Current Language: {languageLabels[currentLanguage]}</CardTitle>
            <CardDescription>
              Testing fixed keys that had duplicate issues
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {keysToDemonstrate.map((item) => (
                <div key={item.key} className="p-3 bg-muted rounded-md">
                  <div className="font-medium">{item.name}</div>
                  <div className="text-muted-foreground text-sm mb-1">Key: {item.key}</div>
                  <div className="p-2 bg-card border rounded-md">
                    {t(item.key)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Temple Names</CardTitle>
            <CardDescription>
              Temple name translations from all languages
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-3 bg-muted rounded-md">
                <div className="font-medium">Temple Main Name</div>
                <div className="text-muted-foreground text-sm mb-1">Key: templeMainName</div>
                <div className="p-2 bg-card border rounded-md">
                  {t('templeMainName')}
                </div>
              </div>
              
              <div className="p-3 bg-muted rounded-md">
                <div className="font-medium">Vidyapeeth Name</div>
                <div className="text-muted-foreground text-sm mb-1">Key: vidyapeethName</div>
                <div className="p-2 bg-card border rounded-md">
                  {t('vidyapeethName')}
                </div>
              </div>
              
              <div className="p-3 bg-muted rounded-md">
                <div className="font-medium">Vidyapeeth Tagline</div>
                <div className="text-muted-foreground text-sm mb-1">Key: vidyapeethTagline</div>
                <div className="p-2 bg-card border rounded-md">
                  {t('vidyapeethTagline')}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 text-center">
        <Link href="/">
          <Button variant="outline">Return to Home</Button>
        </Link>
      </div>
    </div>
  );
}