import { useEffect, createContext, useContext, ReactNode } from 'react';
import { useLocation } from 'wouter';
import { useQuery, useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import type { UserPreference, PersonalizedContent } from '@shared/schema';

interface JourneyContextType {
  preferences: UserPreference | null;
  personalizedContent: PersonalizedContent[];
  updatePreferences: (prefs: Record<string, any>) => void;
  trackInteraction: (type: string, data: Record<string, any>) => void;
}

const JourneyContext = createContext<JourneyContextType | null>(null);

export function useJourney() {
  const context = useContext(JourneyContext);
  if (!context) {
    throw new Error('useJourney must be used within a JourneyProvider');
  }
  return context;
}

interface JourneyProviderProps {
  children: ReactNode;
  userId: string;
}

export function JourneyProvider({ children, userId }: JourneyProviderProps) {
  const [location] = useLocation();

  // Fetch user preferences
  const { data: preferences } = useQuery({
    queryKey: ['/api/preferences', userId],
    queryFn: async () => {
      const res = await apiRequest('GET', `/api/preferences/${userId}`);
      return res.json();
    },
  });

  // Fetch personalized content
  const { data: personalizedContent = [] } = useQuery({
    queryKey: ['/api/personalized-content', userId],
    queryFn: async () => {
      const res = await apiRequest('GET', `/api/personalized-content/${userId}`);
      return res.json();
    },
  });

  // Track page visits
  useEffect(() => {
    const startTime = Date.now();

    return () => {
      const timeSpent = Date.now() - startTime;
      trackInteraction('page_visit', {
        page: location,
        timeSpent,
      });
    };
  }, [location]);

  // Update preferences mutation
  const preferencesMutation = useMutation({
    mutationFn: async (prefs: Record<string, any>) => {
      const res = await apiRequest('POST', `/api/preferences/${userId}`, prefs);
      return res.json();
    },
  });

  // Track interaction mutation
  const interactionMutation = useMutation({
    mutationFn: async (data: { type: string; data: Record<string, any> }) => {
      const res = await apiRequest('POST', `/api/journey/${userId}/track`, data);
      return res.json();
    },
  });

  const updatePreferences = (prefs: Record<string, any>) => {
    preferencesMutation.mutate(prefs);
  };

  const trackInteraction = (type: string, data: Record<string, any>) => {
    interactionMutation.mutate({ type, data });
  };

  return (
    <JourneyContext.Provider
      value={{
        preferences,
        personalizedContent,
        updatePreferences,
        trackInteraction,
      }}
    >
      {children}
    </JourneyContext.Provider>
  );
}
