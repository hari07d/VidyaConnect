import { useState, useEffect, createContext, useContext, useMemo, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import { useLanguage } from "@/hooks/use-language";
import TranslatedText from "@/components/TranslatedText";
import { Flower2, Map, Sparkles, Award } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useOnboarding } from "@/components/onboarding";

// This is a helper component that uses the OnboardingProvider context
function JourneyTrackerInner() {
  const { startOnboarding, userId, isActive, userData, progress } = useOnboarding();
  const { toast } = useToast();
  const [localUserId, setLocalUserId] = useState<string | null>(null);
  const { currentLanguage } = useLanguage();

  // Check for user ID in local storage on component mount
  useEffect(() => {
    const storedUserId = localStorage.getItem("templeUserId");
    if (storedUserId) {
      setLocalUserId(storedUserId);
    } else {
      // Generate a new user ID if none exists
      const newUserId = generateUserId();
      localStorage.setItem("templeUserId", newUserId);
      setLocalUserId(newUserId);
    }
  }, []);

  // Start onboarding if we have a user ID and onboarding isn't already active
  useEffect(() => {
    if (localUserId && !isActive && !userData) {
      startOnboarding(localUserId);
    }
  }, [localUserId, isActive, userData, startOnboarding]);

  // Helper function to generate a unique user ID
  const generateUserId = (): string => {
    return Math.random().toString(36).substring(2, 9);
  };

  // Fetch journey tracking data
  const { data: journeyData } = useQuery({
    queryKey: ['/api/journey', localUserId],
    queryFn: async () => {
      if (!localUserId) return null;
      try {
        const res = await apiRequest('GET', `/api/journey/${localUserId}/track`);
        return await res.json();
      } catch (error) {
        console.error("Error fetching journey data:", error);
        return null;
      }
    },
    enabled: !!localUserId,
  });

  // Start or resume the onboarding experience
  const handleStartJourney = () => {
    if (localUserId) {
      startOnboarding(localUserId);
    } else {
      toast({
        title: "Error",
        description: "Could not start your journey. Please try again.",
        variant: "destructive",
      });
    }
  };

  // Calculate overall progress based on completed milestones
  const calculateOverallProgress = (): number => {
    if (!userData) return 0;
    
    // Calculate based on onboarding completion and other journey metrics
    const completedStepsArray = Array.isArray(userData.completedSteps) ? userData.completedSteps : [];
    const completedSteps = completedStepsArray.length || 0;
    const totalSteps = 5; // Total onboarding steps
    
    // If onboarding is completed, show at least 20% progress
    if (userData.isCompleted) {
      return Math.max(20, (completedSteps / totalSteps) * 20);
    }
    
    // During onboarding, progress is from 0-20%
    return Math.min(20, (completedSteps / totalSteps) * 20);
  };

  const overallProgress = calculateOverallProgress();

  // Display different content based on user's journey progress
  return (
    <Card className="w-full shadow-md">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl flex items-center gap-2">
          <Map className="h-5 w-5 text-primary" />
          <TranslatedText
            en="Your Spiritual Journey"
            hi="आपकी आध्यात्मिक यात्रा"
            kn="ನಿಮ್ಮ ಆಧ್ಯಾತ್ಮಿಕ ಪ್ರಯಾಣ"
            ta="உங்கள் ஆன்மீக பயணம்"
            te="మీ ఆధ్యాత్మిక ప్రయాణం"
            sa="तव आध्यात्मिकयात्रा"
          />
        </CardTitle>
        <CardDescription>
          <TranslatedText
            en="Track your progress and set spiritual goals"
            hi="अपनी प्रगति को ट्रैक करें और आध्यात्मिक लक्ष्य निर्धारित करें"
            kn="ನಿಮ್ಮ ಪ್ರಗತಿಯನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ ಮತ್ತು ಆಧ್ಯಾತ್ಮಿಕ ಗುರಿಗಳನ್ನು ಹೊಂದಿಸಿ"
            ta="உங்கள் முன்னேற்றத்தைக் கண்காணித்து ஆன்மீக இலக்குகளை அமைக்கவும்"
            te="మీ పురోగతిని ట్రాక్ చేయండి మరియు ఆధ్యాత్మిక లక్ష్యాలను నిర్దేశించండి"
            sa="तव प्रगतिम् अनुसर आध्यात्मिकलक्ष्याणि च स्थापय"
          />
        </CardDescription>
      </CardHeader>
      <CardContent>
        {userData ? (
          <>
            <div className="mb-4">
              <div className="flex justify-between mb-2 text-sm">
                <span>
                  <TranslatedText
                    en="Journey Progress"
                    hi="यात्रा प्रगति"
                    kn="ಪ್ರಯಾಣದ ಪ್ರಗತಿ"
                    ta="பயண முன்னேற்றம்"
                    te="ప్రయాణ పురోగతి"
                    sa="यात्राप्रगतिः"
                  />
                </span>
                <span>{Math.round(overallProgress)}%</span>
              </div>
              <Progress value={overallProgress} className="h-2" />
            </div>

            {userData.isCompleted ? (
              <div className="flex items-center gap-3 border p-3 rounded-md bg-muted/50 mb-4">
                <Award className="h-6 w-6 text-primary flex-shrink-0" />
                <div>
                  <h4 className="font-medium">
                    <TranslatedText
                      en="Onboarding Complete!"
                      hi="ऑनबोर्डिंग पूर्ण!"
                      kn="ಆನ್‌ಬೋರ್ಡಿಂಗ್ ಪೂರ್ಣಗೊಂಡಿದೆ!"
                      ta="அறிமுகம் நிறைவடைந்தது!"
                      te="ఆన్‌బోర్డింగ్ పూర్తయింది!"
                      sa="परिचयनं पूर्णम्!"
                    />
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    <TranslatedText
                      en="Continue your journey with the personalized content"
                      hi="व्यक्तिगत सामग्री के साथ अपनी यात्रा जारी रखें"
                      kn="ವೈಯಕ್ತಿಕೃತ ವಿಷಯದೊಂದಿಗೆ ನಿಮ್ಮ ಪ್ರಯಾಣವನ್ನು ಮುಂದುವರಿಸಿ"
                      ta="தனிப்பயனாக்கப்பட்ட உள்ளடக்கத்துடன் உங்கள் பயணத்தைத் தொடரவும்"
                      te="వ్యక్తిగతీకరించిన కంటెంట్‌తో మీ ప్రయాణాన్ని కొనసాగించండి"
                      sa="वैयक्तिकविषयेण सह तव यात्रां चालय"
                    />
                  </p>
                </div>
              </div>
            ) : (
              <Button
                onClick={handleStartJourney}
                className="w-full mb-4"
                variant="default"
              >
                <Sparkles className="mr-2 h-4 w-4" />
                <TranslatedText
                  en="Continue Your Journey"
                  hi="अपनी यात्रा जारी रखें"
                  kn="ನಿಮ್ಮ ಪ್ರಯಾಣವನ್ನು ಮುಂದುವರಿಸಿ"
                  ta="உங்கள் பயணத்தைத் தொடரவும்"
                  te="మీ ప్రయాణాన్ని కొనసాగించండి"
                  sa="तव यात्रां चालय"
                />
              </Button>
            )}

            {/* Next recommended steps based on preferences */}
            <div className="space-y-2">
              <h4 className="text-sm font-medium mb-2">
                <TranslatedText
                  en="Recommended for You"
                  hi="आपके लिए अनुशंसित"
                  kn="ನಿಮಗಾಗಿ ಶಿಫಾರಸು ಮಾಡಲಾಗಿದೆ"
                  ta="உங்களுக்காக பரிந்துரைக்கப்பட்டது"
                  te="మీ కోసం సిఫార్సు చేయబడింది"
                  sa="तुभ्यं अनुशंसितम्"
                />
              </h4>
              
              {(() => {
                const preferences = userData?.preferences as any;
                const interests = Array.isArray(preferences?.interests) ? preferences.interests as string[] : [];
                return interests.length > 0 ? (
                  <ul className="space-y-2">
                    {/* Show recommendations based on user interests */}
                    {interests.includes("vedic-studies") && (
                      <li className="text-sm flex items-center gap-2">
                        <Flower2 className="h-3 w-3 text-primary" />
                        <TranslatedText
                          en="Join our next Vedic Studies session"
                          hi="हमारे अगले वैदिक अध्ययन सत्र में शामिल हों"
                          kn="ನಮ್ಮ ಮುಂದಿನ ವೈದಿಕ ಅಧ್ಯಯನ ಅಧಿವೇಶನದಲ್ಲಿ ಭಾಗವಹಿಸಿ"
                          ta="எங்கள் அடுத்த வேத ஆய்வு அமர்வில் சேரவும்"
                          te="మా తదుపరి వేద అధ్యయన సెషన్‌లో చేరండి"
                          sa="अस्माकं अग्रिमे वैदिकाध्ययन सत्रे सम्मिलत"
                        />
                      </li>
                    )}
                    {interests.includes("yoga") && (
                      <li className="text-sm flex items-center gap-2">
                        <Flower2 className="h-3 w-3 text-primary" />
                        <TranslatedText
                          en="Daily morning meditation practice"
                          hi="दैनिक सुबह का ध्यान अभ्यास"
                          kn="ದೈನಂದಿನ ಬೆಳಗಿನ ಧ್ಯಾನ ಅಭ್ಯಾಸ"
                          ta="தினசரி காலை தியான பயிற்சி"
                          te="రోజువారీ ఉదయం ధ్యాన అభ్యాసం"
                          sa="दैनिकं प्रातःकाले ध्यानाभ्यासः"
                        />
                      </li>
                    )}
                    {interests.includes("seva") && (
                      <li className="text-sm flex items-center gap-2">
                        <Flower2 className="h-3 w-3 text-primary" />
                        <TranslatedText
                          en="Volunteer for upcoming temple events"
                          hi="आगामी मंदिर कार्यक्रमों के लिए स्वयंसेवा करें"
                          kn="ಮುಂಬರುವ ದೇವಾಲಯದ ಕಾರ್ಯಕ್ರಮಗಳಿಗೆ ಸ್ವಯಂಸೇವಕರಾಗಿ"
                          ta="வரவிருக்கும் கோயில் நிகழ்வுகளுக்கு தன்னார்வலராக இருங்கள்"
                          te="రాబోయే ఆలయ కార్యక్రమాలకు స్వచ్ఛందంగా వచ్చండి"
                          sa="आगामिदेवालयकार्यक्रमेषु स्वयंसेवा कुरु"
                        />
                      </li>
                    )}
                  </ul>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    <TranslatedText
                      en="Complete your profile to get personalized recommendations"
                      hi="व्यक्तिगत अनुशंसाएँ प्राप्त करने के लिए अपनी प्रोफ़ाइल पूरी करें"
                      kn="ವೈಯಕ್ತಿಕೃತ ಶಿಫಾರಸುಗಳನ್ನು ಪಡೆಯಲು ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಅನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ"
                      ta="தனிப்பயனாக்கப்பட்ட பரிந்துரைகளைப் பெற உங்கள் சுயவிவரத்தை நிறைவு செய்யுங்கள்"
                      te="వ్యక్తిగతీకరించిన సిఫార్సులను పొందడానికి మీ ప్రొఫైల్‌ను పూర్తి చేయండి"
                      sa="वैयक्तिकान् अनुशंसान् प्राप्तुं तव प्रोफाइल् पूरय"
                    />
                  </p>
                );
              })()}
            </div>
          </>
        ) : (
          // User hasn't started onboarding yet
          <div className="text-center py-4">
            <Flower2 className="h-12 w-12 text-primary mx-auto mb-4 opacity-80" />
            <h3 className="text-lg font-medium mb-2">
              <TranslatedText
                en="Begin Your Spiritual Journey"
                hi="अपनी आध्यात्मिक यात्रा शुरू करें"
                kn="ನಿಮ್ಮ ಆಧ್ಯಾತ್ಮಿಕ ಪ್ರಯಾಣವನ್ನು ಪ್ರಾರಂಭಿಸಿ"
                ta="உங்கள் ஆன்மீக பயணத்தைத் தொடங்குங்கள்"
                te="మీ ఆధ్యాత్మిక ప్రయాణాన్ని ప్రారంభించండి"
                sa="तव आध्यात्मिकं यात्रां प्रारभ्य"
              />
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              <TranslatedText
                en="Complete a quick onboarding process to personalize your temple experience"
                hi="अपने मंदिर के अनुभव को व्यक्तिगत बनाने के लिए एक त्वरित ऑनबोर्डिंग प्रक्रिया पूरी करें"
                kn="ನಿಮ್ಮ ದೇವಾಲಯದ ಅನುಭವವನ್ನು ವೈಯಕ್ತಿಕಗೊಳಿಸಲು ತ್ವರಿತ ಆನ್‌ಬೋರ್ಡಿಂಗ್ ಪ್ರಕ್ರಿಯೆಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ"
                ta="உங்கள் கோயில் அனுபவத்தை தனிப்பயனாக்க விரைவான அறிமுக செயல்முறையை நிறைவு செய்யுங்கள்"
                te="మీ దేవాలయ అనుభవాన్ని వ్యక్తిగతీకరించడానికి త్వరిత ఆన్‌బోర్డింగ్ ప్రక్రియను పూర్తి చేయండి"
                sa="तव देवालयानुभवस्य वैयक्तिकीकरणाय शीघ्रपरिचयप्रक्रियां समापय"
              />
            </p>
            <Button onClick={handleStartJourney} className="w-full">
              <Sparkles className="mr-2 h-4 w-4" />
              <TranslatedText
                en="Start Your Journey"
                hi="अपनी यात्रा शुरू करें"
                kn="ನಿಮ್ಮ ಪ್ರಯಾಣವನ್ನು ಪ್ರಾರಂಭಿಸಿ"
                ta="உங்கள் பயணத்தைத் தொடங்குங்கள்"
                te="మీ ప్రయాణాన్ని ప్రారంభించండి"
                sa="तव यात्रां प्रारभ्य"
              />
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// Create JourneyProvider context
interface JourneyContextType {
  userId: string;
  startJourney: () => void;
  userData: any;
  progress: number;
  isActive: boolean;
}

interface JourneyProviderProps {
  userId: string;
  children: React.ReactNode;
}

// Create a context with default values
const JourneyContext = createContext<JourneyContextType>({
  userId: '',
  startJourney: () => {},
  userData: null,
  progress: 0,
  isActive: false
});

// JourneyProvider component to wrap the application
export function JourneyProvider({ userId: providedUserId, children }: JourneyProviderProps) {
  const [localUserId, setLocalUserId] = useState<string>(providedUserId);
  
  // When component mounts, check for existing user ID
  useEffect(() => {
    const storedUserId = localStorage.getItem("templeUserId");
    if (storedUserId) {
      setLocalUserId(storedUserId);
    } else {
      // Use the provided ID or generate a new one
      localStorage.setItem("templeUserId", localUserId);
    }
  }, [localUserId]);

  // Initialize with OnboardingWizard from the index module
  const { startOnboarding, userData, progress, isActive } = useOnboarding();
  
  // Start the journey - used when user clicks to begin
  const startJourney = useCallback(() => {
    if (localUserId) {
      startOnboarding(localUserId);
    }
  }, [localUserId, startOnboarding]);

  // Context value to be provided
  const contextValue = useMemo(() => ({
    userId: localUserId,
    startJourney,
    userData,
    progress,
    isActive
  }), [localUserId, startJourney, userData, progress, isActive]);

  return (
    <JourneyContext.Provider value={contextValue}>
      {children}
    </JourneyContext.Provider>
  );
}

// Custom hook for accessing journey functionality
export function useJourney() {
  const context = useContext(JourneyContext);
  if (!context) {
    throw new Error("useJourney must be used within a JourneyProvider");
  }
  return context;
}

// Main export component that wraps the inner component
export default function JourneyTracker() {
  return <JourneyTrackerInner />;
}