import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import Joyride, { Step, CallBackProps, STATUS } from "react-joyride";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { UserOnboarding } from "@shared/schema";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { useLanguage } from "@/hooks/use-language";
import TranslatedText from "@/components/TranslatedText";
import { Flower2, Leaf, Sparkles, Heart, Sun, Info } from "lucide-react";

// Define user onboarding steps
export type OnboardingStep = 
  | "welcome" 
  | "profile" 
  | "interests" 
  | "journey-goals" 
  | "guided-tour"
  | "completed";

interface OnboardingContextType {
  startOnboarding: (userId: string) => void;
  completeOnboarding: () => void;
  goToStep: (step: OnboardingStep) => void;
  currentStep: OnboardingStep;
  isActive: boolean;
  progress: number;
  userId: string | null;
  userData: UserOnboarding | null;
  updatePreferences: (preferences: Record<string, any>) => void;
}

const OnboardingContext = createContext<OnboardingContextType>({
  startOnboarding: () => {},
  completeOnboarding: () => {},
  goToStep: () => {},
  currentStep: "welcome",
  isActive: false,
  progress: 0,
  userId: null,
  userData: null,
  updatePreferences: () => {},
});

export const useOnboarding = () => useContext(OnboardingContext);

interface OnboardingProviderProps {
  children: ReactNode;
}

// Map steps to progress percentages
const stepToProgress: Record<OnboardingStep, number> = {
  "welcome": 0,
  "profile": 25,
  "interests": 50,
  "journey-goals": 75,
  "guided-tour": 90,
  "completed": 100
};

// Map steps to step numbers for display
const stepToNumber: Record<OnboardingStep, number> = {
  "welcome": 1,
  "profile": 2,
  "interests": 3,
  "journey-goals": 4,
  "guided-tour": 5,
  "completed": 6
};

export function OnboardingProvider({ children }: OnboardingProviderProps) {
  const [userId, setUserId] = useState<string | null>(null);
  const [isActive, setIsActive] = useState(false);
  const [currentStep, setCurrentStep] = useState<OnboardingStep>("welcome");
  const [location, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { currentLanguage } = useLanguage();

  // Fetch user onboarding data
  const { data: userData, isLoading } = useQuery<UserOnboarding | null>({
    queryKey: ['/api/onboarding', userId],
    queryFn: async () => {
      if (!userId) return null;
      try {
        const res = await apiRequest('GET', `/api/onboarding/${userId}`);
        return await res.json();
      } catch (error) {
        console.error("Error fetching onboarding data:", error);
        return null;
      }
    },
    enabled: !!userId,
  });

  // Create onboarding data for user
  const createOnboardingMutation = useMutation({
    mutationFn: async (newUserData: { userId: string, currentStep: OnboardingStep }) => {
      const res = await apiRequest('POST', `/api/onboarding/${newUserData.userId}`, {
        currentStep: newUserData.currentStep,
        completedSteps: [],
        isCompleted: false,
        preferences: {}
      });
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/onboarding', userId] });
    },
    onError: (error) => {
      console.error("Error creating onboarding data:", error);
      toast({
        title: "Error",
        description: "Failed to set up onboarding experience",
        variant: "destructive",
      });
    }
  });

  // Update onboarding data
  const updateOnboardingMutation = useMutation({
    mutationFn: async (updateData: { userId: string, data: Partial<UserOnboarding> }) => {
      const res = await apiRequest('PUT', `/api/onboarding/${updateData.userId}`, updateData.data);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/onboarding', userId] });
    },
    onError: (error) => {
      console.error("Error updating onboarding data:", error);
      toast({
        title: "Error",
        description: "Failed to update onboarding progress",
        variant: "destructive",
      });
    }
  });

  // Complete onboarding
  const completeOnboardingMutation = useMutation({
    mutationFn: async (userId: string) => {
      const res = await apiRequest('POST', `/api/onboarding/${userId}/complete`, {});
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/onboarding', userId] });
      setIsActive(false);
      toast({
        title: "Onboarding Completed",
        description: "Welcome to your personalized temple experience!",
      });
    },
    onError: (error) => {
      console.error("Error completing onboarding:", error);
      toast({
        title: "Error",
        description: "Failed to complete onboarding",
        variant: "destructive",
      });
    }
  });

  // Update user's preferences
  const updatePreferences = (preferences: Record<string, any>) => {
    if (!userId || !userData) return;
    
    const currentPreferences = (userData.preferences || {}) as Record<string, any>;
    const updatedPreferences = {
      ...currentPreferences,
      ...preferences
    };
    
    updateOnboardingMutation.mutate({
      userId,
      data: {
        preferences: updatedPreferences
      }
    });
  };

  // Start the onboarding process for a user
  const startOnboarding = (newUserId: string) => {
    setUserId(newUserId);
    
    // If user has existing onboarding data, use it
    if (userData) {
      setCurrentStep(userData.currentStep as OnboardingStep || "welcome");
      setIsActive(true);
      return;
    }
    
    // Otherwise, create new onboarding data
    createOnboardingMutation.mutate({
      userId: newUserId,
      currentStep: "welcome"
    });
    
    setCurrentStep("welcome");
    setIsActive(true);
  };

  // Move to a specific step
  const goToStep = (step: OnboardingStep) => {
    setCurrentStep(step);
    
    if (userId) {
      // Update the current step and add it to completed steps if not already there
      const completedSteps = (userData?.completedSteps || []) as string[];
      const previousStep = currentStep;
      
      if (previousStep && !completedSteps.includes(previousStep)) {
        completedSteps.push(previousStep);
      }
      
      updateOnboardingMutation.mutate({
        userId,
        data: {
          currentStep: step,
          completedSteps
        }
      });
    }
  };

  // Complete the onboarding process
  const completeOnboarding = () => {
    if (!userId) return;
    completeOnboardingMutation.mutate(userId);
  };

  // Calculate progress based on current step
  const progress = currentStep ? stepToProgress[currentStep] : 0;

  return (
    <OnboardingContext.Provider
      value={{
        startOnboarding,
        completeOnboarding,
        goToStep,
        currentStep,
        isActive,
        progress,
        userId,
        userData: userData || null,
        updatePreferences,
      }}
    >
      {children}
      {isActive && userId && (
        <OnboardingDialog
          currentStep={currentStep}
          onNext={(nextStep) => goToStep(nextStep)}
          onComplete={completeOnboarding}
          progress={progress}
          updatePreferences={updatePreferences}
          userData={userData || null}
          stepNumber={currentStep ? stepToNumber[currentStep] : 1}
        />
      )}
    </OnboardingContext.Provider>
  );
}

interface OnboardingDialogProps {
  currentStep: OnboardingStep;
  onNext: (nextStep: OnboardingStep) => void;
  onComplete: () => void;
  progress: number;
  updatePreferences: (preferences: Record<string, any>) => void;
  userData: UserOnboarding | null;
  stepNumber: number;
}

function OnboardingDialog({
  currentStep,
  onNext,
  onComplete,
  progress,
  updatePreferences,
  userData,
  stepNumber
}: OnboardingDialogProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const { currentLanguage } = useLanguage();

  // Load data from user preferences if available
  useEffect(() => {
    if (userData?.preferences) {
      const prefs = userData.preferences as Record<string, any>;
      if (prefs.name) setName(prefs.name);
      if (prefs.email) setEmail(prefs.email);
      if (prefs.interests) setSelectedInterests(prefs.interests);
      if (prefs.goals) setSelectedGoals(prefs.goals);
    }
  }, [userData]);

  // Handle next button click for each step
  const handleNext = () => {
    // Save data for the current step
    switch (currentStep) {
      case "welcome":
        onNext("profile");
        break;
      case "profile":
        updatePreferences({ name, email });
        onNext("interests");
        break;
      case "interests":
        updatePreferences({ interests: selectedInterests });
        onNext("journey-goals");
        break;
      case "journey-goals":
        updatePreferences({ goals: selectedGoals });
        onNext("guided-tour");
        break;
      case "guided-tour":
        onNext("completed");
        break;
      case "completed":
        onComplete();
        break;
    }
  };

  // Handle interest selection
  const toggleInterest = (interest: string) => {
    setSelectedInterests(prev => 
      prev.includes(interest) 
        ? prev.filter(i => i !== interest) 
        : [...prev, interest]
    );
  };

  // Handle goal selection
  const toggleGoal = (goal: string) => {
    setSelectedGoals(prev => 
      prev.includes(goal) 
        ? prev.filter(g => g !== goal) 
        : [...prev, goal]
    );
  };

  // Interests options with translations
  const interests = [
    { id: "vedic-studies", label: {
      en: "Vedic Studies",
      hi: "वैदिक अध्ययन",
      kn: "ವೈದಿಕ ಅಧ್ಯಯನ",
      ta: "வேத ஆய்வுகள்",
      te: "వేద అధ్యయనాలు",
      sa: "वैदिकाध्ययनम्"
    }, icon: <Flower2 className="h-4 w-4 mr-2" /> },
    { id: "yoga", label: {
      en: "Yoga & Meditation",
      hi: "योग और ध्यान",
      kn: "ಯೋಗ ಮತ್ತು ಧ್ಯಾನ",
      ta: "யோகா & தியானம்",
      te: "యోగా & ధ్యానం",
      sa: "योगः ध्यानं च"
    }, icon: <Sun className="h-4 w-4 mr-2" /> },
    { id: "seva", label: {
      en: "Seva & Community Service",
      hi: "सेवा और सामुदायिक सेवा",
      kn: "ಸೇವಾ ಮತ್ತು ಸಮುದಾಯ ಸೇವೆ",
      ta: "சேவா & சமூக சேவை",
      te: "సేవ & సమాజ సేవ",
      sa: "सेवा समाजसेवा च"
    }, icon: <Heart className="h-4 w-4 mr-2" /> },
    { id: "philosophy", label: {
      en: "Philosophy & Spirituality",
      hi: "दर्शन और आध्यात्मिकता",
      kn: "ತತ್ವಶಾಸ್ತ್ರ ಮತ್ತು ಆಧ್ಯಾತ್ಮಿಕತೆ",
      ta: "தத்துவம் & ஆன்மீகம்",
      te: "తత్వశాస్త్రం & ఆధ్యాత్మికత",
      sa: "दर्शनं आध्यात्मिकता च"
    }, icon: <Sparkles className="h-4 w-4 mr-2" /> },
    { id: "ayurveda", label: {
      hi: "आयुर्वेद और स्वास्थ्य",
      kn: "ಆಯುರ್ವೇದ ಮತ್ತು ಆರೋಗ್ಯ",
      ta: "ஆயுர்வேதம் & நலவாழ்வு",
      te: "ఆయుర్వేదం & సౌఖ్యం",
      sa: "आयुर्वेदः स्वास्थ्यं च"
    }, icon: <Leaf className="h-4 w-4 mr-2" /> },
  ];

  // Spiritual goals with translations
  const goals = [
    { id: "knowledge", label: {
      en: "Deeper Spiritual Knowledge",
      hi: "गहरा आध्यात्मिक ज्ञान",
      kn: "ಆಳವಾದ ಆಧ್ಯಾತ್ಮಿಕ ಜ್ಞಾನ",
      ta: "ஆழ்ந்த ஆன்மீக அறிவு",
      te: "లోతైన ఆధ్యాత్మిక జ్ఞానం",
      sa: "गहनं आध्यात्मिकं ज्ञानम्"
    }},
    { id: "peace", label: {
      en: "Inner Peace & Harmony",
      hi: "आंतरिक शांति और सामंजस्य",
      kn: "ಆಂತರಿಕ ಶಾಂತಿ ಮತ್ತು ಸಾಮರಸ್ಯ",
      ta: "உள் அமைதி & நல்லிணக்கம்",
      te: "అంతర్గత శాంతి & సామరస్యం",
      sa: "आन्तरिकः शान्तिः सामञ्जस्यं च"
    }},
    { id: "discipline", label: {
      en: "Spiritual Discipline & Practice",
      hi: "आध्यात्मिक अनुशासन और अभ्यास",
      kn: "ಆಧ್ಯಾತ್ಮಿಕ ಶಿಸ್ತು ಮತ್ತು ಅಭ್ಯಾಸ",
      ta: "ஆன்மீக ஒழுக்கமும் பயிற்சியும்",
      te: "ఆధ్యాత్మిక క్రమశిక్షణ & సాధన",
      sa: "आध्यात्मिकं अनुशासनं अभ्यासश्च"
    }},
    { id: "community", label: {
      en: "Community Connection",
      hi: "सामुदायिक संबंध",
      kn: "ಸಮುದಾಯ ಸಂಬಂಧ",
      ta: "சமூக இணைப்பு",
      te: "సమాజ సంబంధం",
      sa: "सामुदायिकः सम्बन्धः"
    }},
    { id: "service", label: {
      en: "Selfless Service",
      hi: "निःस्वार्थ सेवा",
      kn: "ನಿಸ್ವಾರ್ಥ ಸೇವೆ",
      ta: "சுயநலமற்ற சேவை",
      te: "నిస్వార్థ సేవ",
      sa: "निस्वार्थसेवा"
    }}
  ];

  // Render different content based on current step
  const renderStepContent = () => {
    switch (currentStep) {
      case "welcome":
        return (
          <CardContent className="space-y-4 pt-6">
            <div className="text-center mb-6">
              <Flower2 className="mx-auto h-12 w-12 text-primary mb-4" />
              <CardTitle className="text-2xl mb-2">
                <TranslatedText
                  en="Welcome to Poornaprajna Vidyapeetha"
                  hi="पूर्णप्रज्ञ विद्यापीठ में आपका स्वागत है"
                  kn="ಪೂರ್ಣಪ್ರಜ್ಞ ವಿದ್ಯಾಪೀಠಕ್ಕೆ ಸುಸ್ವಾಗತ"
                  ta="பூர்ணப்ரஜ்ஞ வித்யாபீடத்திற்கு வரவேற்கிறோம்"
                  te="పూర్ణప్రజ్ఞ విద్యాపీఠకు స్వాగతం"
                  sa="पूर्णप्रज्ञ विद्यापीठं स्वागतम्"
                />
              </CardTitle>
              <CardDescription className="text-lg">
                <TranslatedText
                  en="Let's personalize your spiritual journey"
                  hi="आइए आपकी आध्यात्मिक यात्रा को व्यक्तिगत बनाएं"
                  kn="ನಿಮ್ಮ ಆಧ್ಯಾತ್ಮಿಕ ಪ್ರಯಾಣವನ್ನು ವೈಯಕ್ತಿಕಗೊಳಿಸೋಣ"
                  ta="உங்கள் ஆன்மீக பயணத்தை தனிப்பயனாக்குவோம்"
                  te="మీ ఆధ్యాత్మిక ప్రయాణాన్ని వ్యక్తిగతీకరిద్దాం"
                  sa="तव आध्यात्मिकं यात्रां वैयक्तिकं कुर्मः"
                />
              </CardDescription>
            </div>
            <div className="space-y-4">
              <p>
                <TranslatedText
                  en="Complete this short onboarding to customize your temple experience. We'll guide you through a few simple steps to understand your interests and spiritual goals."
                  hi="अपने मंदिर के अनुभव को अनुकूलित करने के लिए इस छोटे ऑनबोर्डिंग को पूरा करें। हम आपकी रुचियों और आध्यात्मिक लक्ष्यों को समझने के लिए आपको कुछ सरल चरणों के माध्यम से मार्गदर्शन करेंगे।"
                  kn="ನಿಮ್ಮ ದೇವಾಲಯದ ಅನುಭವವನ್ನು ಕಸ್ಟಮೈಸ್ ಮಾಡಲು ಈ ಸಣ್ಣ ಆನ್‌ಬೋರ್ಡಿಂಗ್ ಅನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ. ನಿಮ್ಮ ಆಸಕ್ತಿಗಳು ಮತ್ತು ಆಧ್ಯಾತ್ಮಿಕ ಗುರಿಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ನಾವು ನಿಮ್ಮನ್ನು ಕೆಲವು ಸರಳ ಹಂತಗಳ ಮೂಲಕ ಮಾರ್ಗದರ್ಶನ ಮಾಡುತ್ತೇವೆ."
                  ta="உங்கள் கோயில் அனுபவத்தை தனிப்பயனாக்க இந்த சிறிய அறிமுகத்தை நிறைவு செய்யுங்கள். உங்கள் ஆர்வங்கள் மற்றும் ஆன்மீக இலக்குகளைப் புரிந்துகொள்ள சில எளிய படிகளில் உங்களை வழிநடத்துவோம்."
                  te="మీ దేవాలయ అనుభవాన్ని అనుకూలీకరించడానికి ఈ చిన్న ఆన్‌బోర్డింగ్‌ను పూర్తి చేయండి. మీ ఆసక్తులు మరియు ఆధ్యాత్మిక లక్ష్యాలను అర్థం చేసుకోవడానికి మేము మిమ్మల్ని కొన్ని సులభమైన దశల ద్వారా మార్గనిర్దేశం చేస్తాము."
                  sa="तव देवालयानुभवं अनुकूलयितुं एतां लघुपरिचयनं समापय। तव रुचीः आध्यात्मिकलक्ष्याणि च ज्ञातुं सरलपदानि अनुसृत्य मार्गदर्शनं करिष्यामः।"
                />
              </p>
            </div>
          </CardContent>
        );
      case "profile":
        return (
          <CardContent className="space-y-4 pt-6">
            <CardTitle className="text-xl mb-4">
              <TranslatedText
                en="Tell us about yourself"
                hi="हमें अपने बारे में बताएं"
                kn="ನಿಮ್ಮ ಬಗ್ಗೆ ನಮಗೆ ತಿಳಿಸಿ"
                ta="உங்களைப் பற்றி எங்களிடம் சொல்லுங்கள்"
                te="మీ గురించి మాకు చెప్పండి"
                sa="स्वविषये वद"
              />
            </CardTitle>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">
                  <TranslatedText
                    en="Your Name"
                    hi="आपका नाम"
                    kn="ನಿಮ್ಮ ಹೆಸರು"
                    ta="உங்கள் பெயர்"
                    te="మీ పేరు"
                    sa="तव नाम"
                  />
                </Label>
                <Input 
                  id="name" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                  placeholder={
                    currentLanguage === "en" ? "Enter your name" :
                    currentLanguage === "hi" ? "अपना नाम दर्ज करें" :
                    currentLanguage === "kn" ? "ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ" :
                    currentLanguage === "ta" ? "உங்கள் பெயரை உள்ளிடவும்" :
                    currentLanguage === "te" ? "మీ పేరు నమోదు చేయండి" :
                    currentLanguage === "sa" ? "तव नाम लिख" : "Enter your name"
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">
                  <TranslatedText
                    en="Email (optional)"
                    hi="ईमेल (वैकल्पिक)"
                    kn="ಇಮೇಲ್ (ಐಚ್ಛಿಕ)"
                    ta="மின்னஞ்சல் (விருப்பம்)"
                    te="ఇమెయిల్ (ఐచ్ఛికం)"
                    sa="ईमेल् (वैकल्पिकम्)"
                  />
                </Label>
                <Input 
                  id="email" 
                  type="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  placeholder={
                    currentLanguage === "en" ? "your@email.com" :
                    currentLanguage === "hi" ? "आपका@ईमेल.com" :
                    currentLanguage === "kn" ? "ನಿಮ್ಮ@ಇಮೇಲ್.com" :
                    currentLanguage === "ta" ? "உங்கள்@மின்னஞ்சல்.com" :
                    currentLanguage === "te" ? "మీ@ఇమెయిల్.com" :
                    currentLanguage === "sa" ? "तव@ईमेल्.com" : "your@email.com"
                  }
                />
              </div>
              <p className="text-sm text-muted-foreground">
                <Info className="h-4 w-4 inline mr-1" />
                <TranslatedText
                  en="This information helps us provide a personalized experience"
                  hi="यह जानकारी हमें एक वैयक्तिकृत अनुभव प्रदान करने में मदद करती है"
                  kn="ಈ ಮಾಹಿತಿಯು ವೈಯಕ್ತಿಕೃತ ಅನುಭವವನ್ನು ಒದಗಿಸಲು ನಮಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ"
                  ta="இந்த தகவல் தனிப்பயனாக்கப்பட்ட அனுபவத்தை வழங்க உதவுகிறது"
                  te="ఈ సమాచారం వ్యక్తిగతీకరించిన అనుభవాన్ని అందించడానికి మాకు సహాయపడుతుంది"
                  sa="एषा सूचना वैयक्तिकम् अनुभवं प्रदातुं सहायं करोति"
                />
              </p>
            </div>
          </CardContent>
        );
      case "interests":
        return (
          <CardContent className="space-y-4 pt-6">
            <CardTitle className="text-xl mb-4">
              <TranslatedText
                en="Select your interests"
                hi="अपनी रुचियों का चयन करें"
                kn="ನಿಮ್ಮ ಆಸಕ್ತಿಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ"
                ta="உங்கள் ஆர்வங்களைத் தேர்ந்தெடுக்கவும்"
                te="మీ ఆసక్తులను ఎంచుకోండి"
                sa="स्वरुचीः चिनु"
              />
            </CardTitle>
            <div className="space-y-2">
              {interests.map((interest) => (
                <div key={interest.id} className="flex items-center space-x-2">
                  <Checkbox 
                    id={interest.id} 
                    checked={selectedInterests.includes(interest.id)}
                    onCheckedChange={() => toggleInterest(interest.id)}
                  />
                  <Label 
                    htmlFor={interest.id} 
                    className="flex items-center cursor-pointer"
                  >
                    {interest.icon}
                    {interest.label[currentLanguage as keyof typeof interest.label] || interest.label.en}
                  </Label>
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              <TranslatedText
                en="Select topics that interest you to receive personalized content"
                hi="व्यक्तिगत सामग्री प्राप्त करने के लिए उन विषयों का चयन करें जिनमें आपकी रुचि है"
                kn="ವೈಯಕ್ತಿಕೃತ ವಿಷಯವನ್ನು ಸ್ವೀಕರಿಸಲು ನಿಮ್ಮನ್ನು ಆಸಕ್ತಿಗೊಳಿಸುವ ವಿಷಯಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ"
                ta="தனிப்பயனாக்கப்பட்ட உள்ளடக்கத்தைப் பெற உங்களுக்கு ஆர்வமுள்ள தலைப்புகளைத் தேர்ந்தெடுக்கவும்"
                te="వ్యక్తిగతీకరించిన కంటెంట్‌ను స్వీకరించడానికి మీకు ఆసక్తి ఉన్న అంశాలను ఎంచుకోండి"
                sa="तव अभिरुचिविषयान् चिनु यत् वैयक्तिकं विषयं प्राप्तुं शक्नोषि"
              />
            </p>
          </CardContent>
        );
      case "journey-goals":
        return (
          <CardContent className="space-y-4 pt-6">
            <CardTitle className="text-xl mb-4">
              <TranslatedText
                en="Set your spiritual goals"
                hi="अपने आध्यात्मिक लक्ष्यों को निर्धारित करें"
                kn="ನಿಮ್ಮ ಆಧ್ಯಾತ್ಮಿಕ ಗುರಿಗಳನ್ನು ಹೊಂದಿಸಿ"
                ta="உங்கள் ஆன்மீக இலக்குகளை அமைக்கவும்"
                te="మీ ఆధ్యాత్మిక లక్ష్యాలను నిర్దేశించండి"
                sa="आत्मिकलक्ष्याणि स्थापय"
              />
            </CardTitle>
            <div className="space-y-2">
              {goals.map((goal) => (
                <div key={goal.id} className="flex items-center space-x-2">
                  <Checkbox 
                    id={goal.id} 
                    checked={selectedGoals.includes(goal.id)}
                    onCheckedChange={() => toggleGoal(goal.id)}
                  />
                  <Label htmlFor={goal.id} className="cursor-pointer">
                    {goal.label[currentLanguage as keyof typeof goal.label] || goal.label.en}
                  </Label>
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              <TranslatedText
                en="We'll help you track progress toward these goals"
                hi="हम आपको इन लक्ष्यों की ओर प्रगति को ट्रैक करने में मदद करेंगे"
                kn="ಈ ಗುರಿಗಳತ್ತ ಪ್ರಗತಿಯನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಲು ನಾವು ನಿಮಗೆ ಸಹಾಯ ಮಾಡುತ್ತೇವೆ"
                ta="இந்த இலக்குகளை நோக்கிய முன்னேற்றத்தைக் கண்காணிக்க உதவுவோம்"
                te="ఈ లక్ష్యాల వైపు పురోగతిని ట్రాక్ చేయడానికి మేము మీకు సహాయం చేస్తాము"
                sa="एतेषां लक्ष्याणां प्रगतिं अनुसर्तुं वयं सहायं करिष्यामः"
              />
            </p>
          </CardContent>
        );
      case "guided-tour":
        return (
          <CardContent className="space-y-4 pt-6">
            <div className="text-center mb-6">
              <Sparkles className="mx-auto h-12 w-12 text-primary mb-4" />
              <CardTitle className="text-xl mb-2">
                <TranslatedText
                  en="Discover Key Features"
                  hi="मुख्य विशेषताओं का पता लगाएं"
                  kn="ಪ್ರಮುಖ ವೈಶಿಷ್ಟ್ಯಗಳನ್ನು ಅನ್ವೇಷಿಸಿ"
                  ta="முக்கிய அம்சங்களைக் கண்டறியுங்கள்"
                  te="ముఖ్య ఫీచర్‌లను కనుగొనండి"
                  sa="मुख्यविशेषताः अन्वेषय"
                />
              </CardTitle>
            </div>
            <div className="space-y-4">
              <p>
                <TranslatedText
                  en="Take a guided tour to explore everything our platform offers. We'll show you:"
                  hi="हमारा प्लेटफॉर्म जो कुछ भी प्रदान करता है, उसका पता लगाने के लिए एक गाइडेड टूर लें। हम आपको दिखाएंगे:"
                  kn="ನಮ್ಮ ವೇದಿಕೆಯು ನೀಡುವ ಎಲ್ಲವನ್ನೂ ಅನ್ವೇಷಿಸಲು ಮಾರ್ಗದರ್ಶಿತ ಪ್ರವಾಸವನ್ನು ತೆಗೆದುಕೊಳ್ಳಿ. ನಾವು ನಿಮಗೆ ತೋರಿಸುತ್ತೇವೆ:"
                  ta="எங்கள் தளம் வழங்கும் அனைத்தையும் ஆராய வழிகாட்டப்பட்ட சுற்றுப்பயணத்தை மேற்கொள்ளுங்கள். நாங்கள் உங்களுக்குக் காட்டுவோம்:"
                  te="మా ప్లాట్‌ఫారమ్ అందించే ప్రతిదాన్ని అన్వేషించడానికి గైడెడ్ టూర్‌ను తీసుకోండి. మేము మీకు చూపిస్తాము:"
                  sa="अस्माकं मञ्चः यत् किमपि प्रददाति, तत् अन्वेषणार्थं मार्गदर्शकप्रवासं स्वीकुरु। वयं तुभ्यं दर्शयिष्यामः:"
                />
              </p>
              <ul className="space-y-2 ml-6 list-disc">
                <li>
                  <TranslatedText
                    en="How to navigate the temple services"
                    hi="मंदिर सेवाओं को नेविगेट कैसे करें"
                    kn="ದೇವಾಲಯದ ಸೇವೆಗಳನ್ನು ನ್ಯಾವಿಗೇಟ್ ಮಾಡುವುದು ಹೇಗೆ"
                    ta="கோயில் சேவைகளை எவ்வாறு வழிநடத்துவது"
                    te="దేవాలయ సేవలను ఎలా నావిగేట్ చేయాలి"
                    sa="देवालयसेवानां मार्गदर्शनं कथम्"
                  />
                </li>
                <li>
                  <TranslatedText
                    en="Booking sevas and making donations"
                    hi="सेवाओं की बुकिंग और दान करना"
                    kn="ಸೇವೆಗಳನ್ನು ಬುಕ್ ಮಾಡುವುದು ಮತ್ತು ದಾನ ಮಾಡುವುದು"
                    ta="சேவைகளைப் பதிவு செய்தல் மற்றும் நன்கொடைகள் வழங்குதல்"
                    te="సేవలు బుక్ చేయడం మరియు విరాళాలు ఇవ్వడం"
                    sa="सेवानां बुकिंग् दानं च"
                  />
                </li>
                <li>
                  <TranslatedText
                    en="Accessing educational resources"
                    hi="शैक्षिक संसाधनों तक पहुंचना"
                    kn="ಶೈಕ್ಷಣಿಕ ಸಂಪನ್ಮೂಲಗಳನ್ನು ಪ್ರವೇಶಿಸುವುದು"
                    ta="கல்வி வளங்களை அணுகுதல்"
                    te="విద్యా వనరులను యాక్సెస్ చేయడం"
                    sa="शैक्षिकसंसाधनानां प्रवेशः"
                  />
                </li>
                <li>
                  <TranslatedText
                    en="Tracking your spiritual journey"
                    hi="अपनी आध्यात्मिक यात्रा को ट्रैक करना"
                    kn="ನಿಮ್ಮ ಆಧ್ಯಾತ್ಮಿಕ ಪಯಣವನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡುವುದು"
                    ta="உங்கள் ஆன்மீக பயணத்தைக் கண்காணித்தல்"
                    te="మీ ఆధ్యాత్మిక ప్రయాణాన్ని ట్రాక్ చేయడం"
                    sa="तव आध्यात्मिकयात्रायाः अनुगमनम्"
                  />
                </li>
              </ul>
            </div>
          </CardContent>
        );
      case "completed":
        return (
          <CardContent className="space-y-4 pt-6">
            <div className="text-center mb-6">
              <Sun className="mx-auto h-16 w-16 text-primary mb-4" />
              <CardTitle className="text-2xl mb-2">
                <TranslatedText
                  en="Setup Complete!"
                  hi="सेटअप पूरा हुआ!"
                  kn="ಸೆಟಪ್ ಪೂರ್ಣಗೊಂಡಿದೆ!"
                  ta="அமைப்பு நிறைவடைந்தது!"
                  te="సెటప్ పూర్తయింది!"
                  sa="सेटअप् पूर्णम्!"
                />
              </CardTitle>
              <CardDescription className="text-lg">
                <TranslatedText
                  en="Your personalized experience awaits"
                  hi="आपका वैयक्तिकृत अनुभव आपका इंतज़ार कर रहा है"
                  kn="ನಿಮ್ಮ ವೈಯಕ್ತಿಕೃತ ಅನುಭವ ನಿಮಗಾಗಿ ಕಾಯುತ್ತಿದೆ"
                  ta="உங்கள் தனிப்பயனாக்கப்பட்ட அனுபவம் காத்திருக்கிறது"
                  te="మీ వ్యక్తిగతీకరించిన అనుభవం వేచి ఉంది"
                  sa="तव वैयक्तिकम् अनुभवं प्रतीक्षते"
                />
              </CardDescription>
            </div>
            <div className="text-center">
              <p className="mb-4">
                <TranslatedText
                  en="Thank you for sharing your preferences. We've set up your personalized experience based on your selections."
                  hi="अपनी प्राथमिकताएँ साझा करने के लिए धन्यवाद। हमने आपके चयनों के आधार पर आपका वैयक्तिकृत अनुभव सेट किया है।"
                  kn="ನಿಮ್ಮ ಆದ್ಯತೆಗಳನ್ನು ಹಂಚಿಕೊಂಡಿದ್ದಕ್ಕೆ ಧನ್ಯವಾದಗಳು. ನಿಮ್ಮ ಆಯ್ಕೆಗಳ ಆಧಾರದ ಮೇಲೆ ನಾವು ನಿಮ್ಮ ವೈಯಕ್ತಿಕೃತ ಅನುಭವವನ್ನು ಹೊಂದಿಸಿದ್ದೇವೆ."
                  ta="உங்கள் விருப்பங்களைப் பகிர்ந்தமைக்கு நன்றி. உங்கள் தேர்வுகளின் அடிப்படையில் உங்கள் தனிப்பயனாக்கப்பட்ட அனுபவத்தை நாங்கள் அமைத்துள்ளோம்."
                  te="మీ ప్రాధాన్యతలను పంచుకున్నందుకు ధన్యవాదాలు. మీ ఎంపికల ఆధారంగా మేము మీ వ్యక్తిగతీకరించిన అనుభవాన్ని సెటప్ చేసాము."
                  sa="तव वरीयतानां विभाजनाय धन्यवादाः। तव चयनानां आधारेण वयं तव वैयक्तिकम् अनुभवं स्थापितवन्तः।"
                />
              </p>
            </div>
          </CardContent>
        );
      default:
        return null;
    }
  };

  return (
    <Dialog open={true} onOpenChange={() => {}}>
      <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden">
        <div className="relative">
          {/* Progress bar */}
          <div className="absolute top-0 left-0 right-0 h-1.5">
            <Progress value={progress} className="rounded-none h-full" />
          </div>
          
          <div className="pt-6">
            {/* Step indicator */}
            <div className="flex items-center justify-between px-6 mb-2">
              <p className="text-sm font-medium">
                <TranslatedText
                  en={`Step ${stepNumber} of 5`}
                  hi={`स्टेप ${stepNumber} / 5`}
                  kn={`ಹಂತ ${stepNumber} / 5`}
                  ta={`படி ${stepNumber} / 5`}
                  te={`దశ ${stepNumber} / 5`}
                  sa={`पदम् ${stepNumber} / 5`}
                />
              </p>
            </div>
            
            {/* Step content */}
            {renderStepContent()}
            
            {/* Navigation buttons */}
            <DialogFooter className="bg-muted p-6">
              {currentStep === "completed" ? (
                <Button 
                  className="w-full" 
                  size="lg" 
                  onClick={onComplete}
                >
                  <TranslatedText
                    en="Get Started"
                    hi="शुरू करें"
                    kn="ಪ್ರಾರಂಭಿಸಿ"
                    ta="தொடங்குங்கள்"
                    te="ప్రారంభించండి"
                    sa="आरभ्यताम्"
                  />
                </Button>
              ) : (
                <Button 
                  className="w-full" 
                  size="lg" 
                  onClick={handleNext}
                  disabled={currentStep === "profile" && !name.trim()}
                >
                  <TranslatedText
                    en="Continue"
                    hi="जारी रखें"
                    kn="ಮುಂದುವರಿಸಿ"
                    ta="தொடரவும்"
                    te="కొనసాగించండి"
                    sa="अग्रे गच्छ"
                  />
                </Button>
              )}
            </DialogFooter>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}