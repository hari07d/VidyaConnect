import { ReactNode } from "react";
import { UserOnboarding } from "@shared/schema";

export type OnboardingStep = 
  | "welcome" 
  | "profile" 
  | "interests" 
  | "journey-goals" 
  | "guided-tour"
  | "completed";

export interface OnboardingContextType {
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

export interface OnboardingProviderProps {
  children: ReactNode;
}

export interface OnboardingDialogProps {
  currentStep: OnboardingStep;
  onNext: (nextStep: OnboardingStep) => void;
  onComplete: () => void;
  progress: number;
  updatePreferences: (preferences: Record<string, any>) => void;
  userData: UserOnboarding | null;
  stepNumber: number;
}