import { createContext, useContext, useState, ReactNode } from "react";
import Joyride, { Step, CallBackProps, STATUS } from "react-joyride";
import { useLocation } from "wouter";

interface TourContextType {
  startTour: () => void;
  endTour: () => void;
  isActive: boolean;
}

const TourContext = createContext<TourContextType>({
  startTour: () => {},
  endTour: () => {},
  isActive: false,
});

export const useTour = () => useContext(TourContext);

interface TourProviderProps {
  children: ReactNode;
}

export function TourProvider({ children }: TourProviderProps) {
  const [isActive, setIsActive] = useState(false);
  const [location, setLocation] = useLocation();

  const steps: Step[] = [
    {
      target: "body",
      content: "Welcome to the Admin Dashboard! Let's take a quick tour of the main features.",
      placement: "center",
      disableBeacon: true,
    },
    {
      target: "[data-tour='dashboard-overview']",
      content: "This is your main dashboard where you can see an overview of all temple activities.",
      placement: "bottom",
    },
    {
      target: "[data-tour='devotees-section']",
      content: "Manage devotee profiles, including their personal details and preferences.",
      placement: "right",
    },
    {
      target: "[data-tour='seva-categories']",
      content: "Create and manage different types of seva offerings and their details.",
      placement: "right",
    },
    {
      target: "[data-tour='seva-bookings']",
      content: "Handle seva bookings, including scheduling and payment processing.",
      placement: "right",
    },
    {
      target: "[data-tour='donations']",
      content: "Track and manage all donations received by the temple.",
      placement: "right",
    },
    {
      target: "[data-tour='projects']",
      content: "Keep track of ongoing and upcoming temple projects.",
      placement: "right",
    },
    {
      target: "[data-tour='gallery']",
      content: "Manage the temple's photo gallery and media content.",
      placement: "right",
    },
    {
      target: "[data-tour='events']",
      content: "Schedule and manage temple events and celebrations.",
      placement: "right",
    },
    {
      target: "[data-tour='notifications']",
      content: "Send important announcements and updates to devotees.",
      placement: "right",
    },
    {
      target: "[data-tour='calendar']",
      content: "Manage special dates and blocked calendar slots.",
      placement: "right",
    },
    {
      target: "[data-tour='youtube']",
      content: "Organize and share temple's YouTube content.",
      placement: "right",
    },
    {
      target: "[data-tour='reports']",
      content: "Generate and view various temple activity reports.",
      placement: "right",
    },
  ];

  const handleJoyrideCallback = (data: CallBackProps) => {
    const { status, type } = data;
    const finishedStatuses: string[] = [STATUS.FINISHED, STATUS.SKIPPED];

    if (finishedStatuses.includes(status)) {
      setIsActive(false);
    }
  };

  const startTour = () => {
    setLocation("/admin");
    setIsActive(true);
  };

  const endTour = () => {
    setIsActive(false);
  };

  return (
    <TourContext.Provider value={{ startTour, endTour, isActive }}>
      <Joyride
        steps={steps}
        run={isActive}
        continuous
        showSkipButton
        showProgress
        styles={{
          options: {
            primaryColor: "var(--primary)",
            textColor: "var(--foreground)",
            backgroundColor: "var(--background)",
          },
        }}
        callback={handleJoyrideCallback}
      />
      {children}
    </TourContext.Provider>
  );
}
