import { OnboardingProvider, useOnboarding } from './OnboardingWizard';
import { OnboardingStep, UserOnboarding, OnboardingContextType, OnboardingProviderProps, OnboardingDialogProps } from './types';

export default function OnboardingWizard() {
  return (
    <OnboardingProvider>
      {/* OnboardingDialog is rendered automatically by OnboardingProvider when needed */}
      <></>
    </OnboardingProvider>
  );
}

// Re-export components, hooks, and types from the module
export { useOnboarding };
export type { 
  OnboardingStep, 
  UserOnboarding, 
  OnboardingContextType, 
  OnboardingProviderProps, 
  OnboardingDialogProps 
};