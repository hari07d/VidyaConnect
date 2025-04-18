import { useState, useEffect } from 'react';
import { useLanguage } from '@/hooks/use-language';
import TranslatedText from '@/components/TranslatedText';
import { Button } from '@/components/ui/button';
import { getTranslatedField, getTranslatedValue } from '@/utils/translation-helpers';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

// Sample data to test translations
const sampleData = {
  title: "Sample Item",
  title_hi: "नमूना आइटम",
  title_kn: "ಮಾದರಿ ಐಟಂ",
  title_ta: "மாதிரி பொருள்",
  title_te: "నమూనా అంశం",
  title_sa: "नमूना आइटम्",
  description: "This is a sample description",
  description_hi: "यह एक नमूना विवरण है",
  description_kn: "ಇದು ಮಾದರಿ ವಿವರಣೆಯಾಗಿದೆ",
  description_ta: "இது ஒரு மாதிரி விளக்கம்",
  description_te: "ఇది ఒక నమూనా వివరణ",
  description_sa: "एतत् नमूना विवरणम् अस्ति"
};

// Sample schedule items to test translation utility
const sampleScheduleItems = [
  "Morning Aarti",
  "Evening Aarti",
  "Vedic Chanting",
  "Daily Rituals"
];

// Sample seva items
const sampleSevaItems = [
  "Flower Offering",
  "Food Distribution",
  "Temple Cleaning"
];

export default function TranslationTestPage() {
  const { currentLanguage, setLanguage } = useLanguage();
  const [dynamicValue, setDynamicValue] = useState(1);

  // Increment the count every 2 seconds to test dynamic value translations
  useEffect(() => {
    const interval = setInterval(() => {
      setDynamicValue(prev => (prev >= 10 ? 1 : prev + 1));
    }, 2000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container mx-auto py-8">
      <div className="mb-8 text-center">
        <TranslatedText 
          textKey="translationTest.title" 
          defaultText="Translation Test Page" 
          as="h1" 
          className="text-3xl font-bold mb-2" 
        />
        <TranslatedText 
          textKey="translationTest.subtitle" 
          defaultText="Test all translations and components in one place" 
          as="p" 
          className="text-lg text-muted-foreground" 
        />
      </div>
      
      <Tabs defaultValue="basic">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="basic">Basic Text</TabsTrigger>
          <TabsTrigger value="dynamic">Dynamic Content</TabsTrigger>
          <TabsTrigger value="backend">Backend Data</TabsTrigger>
        </TabsList>
        
        <TabsContent value="basic" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>
                <TranslatedText 
                  textKey="translationTest.basicComponents" 
                  defaultText="Basic Component Tests" 
                />
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-2">Headings</h3>
                <div className="space-y-2 pl-4">
                  <TranslatedText textKey="translationTest.heading1" defaultText="This is heading 1" as="h1" className="text-2xl" />
                  <TranslatedText textKey="translationTest.heading2" defaultText="This is heading 2" as="h2" className="text-xl" />
                  <TranslatedText textKey="translationTest.heading3" defaultText="This is heading 3" as="h3" className="text-lg" />
                </div>
              </div>
              
              <Separator />
              
              <div>
                <h3 className="text-lg font-semibold mb-2">Buttons</h3>
                <div className="space-x-2">
                  <Button variant="default">
                    <TranslatedText textKey="buttons.submit" defaultText="Submit" />
                  </Button>
                  <Button variant="secondary">
                    <TranslatedText textKey="buttons.cancel" defaultText="Cancel" />
                  </Button>
                  <Button variant="outline">
                    <TranslatedText textKey="buttons.save" defaultText="Save" />
                  </Button>
                </div>
              </div>
              
              <Separator />
              
              <div>
                <h3 className="text-lg font-semibold mb-2">Paragraph Text</h3>
                <TranslatedText 
                  textKey="translationTest.paragraph" 
                  defaultText="This is a paragraph of text that demonstrates how longer content is translated across different languages. Translation systems need to account for text expansion and contraction depending on the language." 
                  as="p"
                  className="text-sm"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="dynamic" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>
                <TranslatedText 
                  textKey="translationTest.dynamicTitle" 
                  defaultText="Dynamic Content Translation" 
                />
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-2">Variable Substitution</h3>
                <TranslatedText 
                  textKey="translationTest.counter" 
                  defaultText="Current count: {count}" 
                  values={{ count: dynamicValue }}
                  className="text-xl font-semibold"
                />
              </div>
              
              <Separator />
              
              <div>
                <h3 className="text-lg font-semibold mb-2">Date and Time</h3>
                <TranslatedText 
                  textKey="translationTest.dateTime" 
                  defaultText="The current date and time is: {datetime}" 
                  values={{ datetime: new Date().toLocaleString(currentLanguage === 'en' ? 'en-US' : currentLanguage) }}
                />
              </div>
              
              <Separator />
              
              <div>
                <h3 className="text-lg font-semibold mb-2">User Information</h3>
                <TranslatedText 
                  textKey="translationTest.welcomeMessage" 
                  defaultText="Welcome, {name}! You have {notifications} new notifications." 
                  values={{ name: 'Rajesh', notifications: 5 }}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="backend" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>
                <TranslatedText 
                  textKey="translationTest.backendTitle" 
                  defaultText="Backend Data Translation" 
                />
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">Field Translation</h3>
                <div className="p-4 border rounded-md">
                  <h4 className="font-medium mb-1">Original Title:</h4>
                  <p className="text-muted-foreground mb-2">{sampleData.title}</p>
                  
                  <h4 className="font-medium mb-1">Translated Title:</h4>
                  <p className="text-primary font-semibold">
                    {getTranslatedField(sampleData, 'title', currentLanguage)}
                  </p>
                  
                  <h4 className="font-medium mt-4 mb-1">Original Description:</h4>
                  <p className="text-muted-foreground mb-2">{sampleData.description}</p>
                  
                  <h4 className="font-medium mb-1">Translated Description:</h4>
                  <p className="text-primary">
                    {getTranslatedField(sampleData, 'description', currentLanguage)}
                  </p>
                </div>
              </div>
              
              <Separator />
              
              <div>
                <h3 className="text-lg font-semibold mb-2">Schedule Items Translation</h3>
                <div className="grid grid-cols-2 gap-2">
                  {sampleScheduleItems.map((item, index) => (
                    <div key={index} className="p-3 border rounded-md">
                      <p className="text-sm text-muted-foreground">Original: {item}</p>
                      <p className="font-medium">
                        Translated: {getTranslatedValue(item, 'schedule', currentLanguage)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              
              <Separator />
              
              <div>
                <h3 className="text-lg font-semibold mb-2">Seva Items Translation</h3>
                <div className="grid grid-cols-2 gap-2">
                  {sampleSevaItems.map((item, index) => (
                    <div key={index} className="p-3 border rounded-md">
                      <p className="text-sm text-muted-foreground">Original: {item}</p>
                      <p className="font-medium">
                        Translated: {getTranslatedValue(item, 'seva', currentLanguage)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      
      <div className="mt-8">
        <Card>
          <CardHeader>
            <CardTitle>
              <TranslatedText 
                textKey="translationTest.languageSelector" 
                defaultText="Language Selection" 
              />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-2">
              <Button 
                variant={currentLanguage === 'en' ? 'default' : 'outline'} 
                onClick={() => setLanguage('en')}
              >
                English
              </Button>
              <Button 
                variant={currentLanguage === 'hi' ? 'default' : 'outline'} 
                onClick={() => setLanguage('hi')}
              >
                हिंदी (Hindi)
              </Button>
              <Button 
                variant={currentLanguage === 'kn' ? 'default' : 'outline'} 
                onClick={() => setLanguage('kn')}
              >
                ಕನ್ನಡ (Kannada)
              </Button>
              <Button 
                variant={currentLanguage === 'ta' ? 'default' : 'outline'} 
                onClick={() => setLanguage('ta')}
              >
                தமிழ் (Tamil)
              </Button>
              <Button 
                variant={currentLanguage === 'te' ? 'default' : 'outline'} 
                onClick={() => setLanguage('te')}
              >
                తెలుగు (Telugu)
              </Button>
              <Button 
                variant={currentLanguage === 'sa' ? 'default' : 'outline'} 
                onClick={() => setLanguage('sa')}
              >
                संस्कृत (Sanskrit)
              </Button>
            </div>
          </CardContent>
          <CardFooter>
            <p className="text-sm text-muted-foreground">
              <TranslatedText 
                textKey="translationTest.currentLanguage" 
                defaultText="Current language: {language}" 
                values={{ language: currentLanguage }}
              />
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}