import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useJourney } from "@/components/JourneyTracker";
import { useToast } from "@/hooks/use-toast";
import {
  Book,
  Clock,
  Users,
  Heart,
  ArrowRight,
  ArrowLeft,
  CheckCircle,
} from "lucide-react";

interface Step {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  choices: string[];
}

const steps: Step[] = [
  {
    id: 1,
    title: "Welcome to Poornaprajna Vidyapeetha",
    description: "What brings you to our spiritual journey?",
    icon: <Heart className="w-6 h-6 text-primary" />,
    choices: [
      "Seeking spiritual guidance",
      "Interest in Vedic education",
      "Community engagement",
      "Temple activities",
    ],
  },
  {
    id: 2,
    title: "Educational Interests",
    description: "Which areas of study interest you the most?",
    icon: <Book className="w-6 h-6 text-primary" />,
    choices: [
      "Vedanta Philosophy",
      "Sanskrit Language",
      "Spiritual Practices",
      "Cultural Studies",
    ],
  },
  {
    id: 3,
    title: "Time Commitment",
    description: "How much time can you dedicate to learning?",
    icon: <Clock className="w-6 h-6 text-primary" />,
    choices: [
      "Few hours a week",
      "Regular daily practice",
      "Intensive study",
      "Flexible schedule",
    ],
  },
  {
    id: 4,
    title: "Community Participation",
    description: "How would you like to engage with our community?",
    icon: <Users className="w-6 h-6 text-primary" />,
    choices: [
      "Attend temple events",
      "Join study groups",
      "Volunteer activities",
      "Online participation",
    ],
  },
];

export default function OnboardingWizard() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selections, setSelections] = useState<Record<number, string>>({});
  const { updatePreferences } = useJourney();
  const { toast } = useToast();

  const handleSelection = (stepId: number, choice: string) => {
    setSelections((prev) => ({ ...prev, [stepId]: choice }));
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      completeOnboarding();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const completeOnboarding = async () => {
    try {
      // Transform selections into preferences
      const preferences = {
        interests: selections[1],
        studyArea: selections[2],
        timeCommitment: selections[3],
        communityEngagement: selections[4],
      };

      await updatePreferences(preferences);

      toast({
        title: "Welcome aboard! 🎉",
        description: "Your personalized journey has been created.",
      });

      // Additional success feedback
      toast({
        title: "Personalized Recommendations Ready",
        description: "We've curated content based on your preferences.",
        duration: 5000,
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Oops!",
        description: "There was an error saving your preferences.",
      });
    }
  };

  const step = steps[currentStep];

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-2xl p-6 space-y-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={step.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-4">
              {step.icon}
              <div>
                <h2 className="text-2xl font-bold">{step.title}</h2>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {step.choices.map((choice) => (
                <Button
                  key={choice}
                  variant={selections[step.id] === choice ? "default" : "outline"}
                  className="h-auto py-4 px-6 flex items-center justify-between"
                  onClick={() => handleSelection(step.id, choice)}
                >
                  <span>{choice}</span>
                  {selections[step.id] === choice && (
                    <CheckCircle className="w-4 h-4 ml-2" />
                  )}
                </Button>
              ))}
            </div>

            <div className="flex justify-between pt-4">
              <Button
                variant="outline"
                onClick={handleBack}
                disabled={currentStep === 0}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <Button
                onClick={handleNext}
                disabled={!selections[step.id]}
              >
                {currentStep === steps.length - 1 ? "Complete" : "Next"}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>

            <div className="flex justify-center gap-2 pt-4">
              {steps.map((s, index) => (
                <div
                  key={s.id}
                  className={`h-2 w-2 rounded-full ${
                    index === currentStep
                      ? "bg-primary"
                      : index < currentStep
                      ? "bg-primary/50"
                      : "bg-muted"
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </Card>
    </div>
  );
}