import { OnboardingProvider, useOnboarding } from './OnboardingWizard';

export default function OnboardingWizard() {
  return (
    <OnboardingProvider>
      {/* OnboardingDialog is rendered automatically by OnboardingProvider when needed */}
      <></>
    </OnboardingProvider>
  );
}

// Re-export components and hooks from the module
export { useOnboarding };