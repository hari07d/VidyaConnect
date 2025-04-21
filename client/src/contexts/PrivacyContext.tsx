import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface PrivacySettings {
  // Data Sharing
  shareProfileInfo: boolean;
  includeInDirectory: boolean;
  anonymousDonations: boolean;
  
  // Cookies & Tracking
  analyticsCookies: boolean;
  rememberPreferences: boolean;
}

interface PrivacyContextType {
  // Current state
  settings: PrivacySettings;
  
  // Individual setters
  setShareProfileInfo: (value: boolean) => void;
  setIncludeInDirectory: (value: boolean) => void;
  setAnonymousDonations: (value: boolean) => void;
  setAnalyticsCookies: (value: boolean) => void;
  setRememberPreferences: (value: boolean) => void;
  
  // Batch operations
  resetToDefaults: () => void;
  exportSettings: () => string;
  importSettings: (jsonSettings: string) => boolean;
}

const defaultSettings: PrivacySettings = {
  // Data Sharing
  shareProfileInfo: true,
  includeInDirectory: true,
  anonymousDonations: false,
  
  // Cookies & Tracking
  analyticsCookies: true,
  rememberPreferences: true,
};

const PrivacyContext = createContext<PrivacyContextType | null>(null);

export const usePrivacy = () => {
  const context = useContext(PrivacyContext);
  if (!context) {
    throw new Error("usePrivacy must be used within a PrivacyProvider");
  }
  return context;
};

interface PrivacyProviderProps {
  children: ReactNode;
}

export const PrivacyProvider = ({ children }: PrivacyProviderProps) => {
  // Load saved settings from localStorage if available
  const [settings, setSettings] = useState<PrivacySettings>(() => {
    try {
      const savedSettings = localStorage.getItem("privacySettings");
      return savedSettings ? JSON.parse(savedSettings) : defaultSettings;
    } catch (error) {
      console.error("Error loading privacy settings:", error);
      return defaultSettings;
    }
  });

  // Save settings to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem("privacySettings", JSON.stringify(settings));
    } catch (error) {
      console.error("Error saving privacy settings:", error);
    }
  }, [settings]);

  // Individual setters
  const setShareProfileInfo = (value: boolean) => {
    setSettings(prev => ({ ...prev, shareProfileInfo: value }));
  };

  const setIncludeInDirectory = (value: boolean) => {
    setSettings(prev => ({ ...prev, includeInDirectory: value }));
  };

  const setAnonymousDonations = (value: boolean) => {
    setSettings(prev => ({ ...prev, anonymousDonations: value }));
  };

  const setAnalyticsCookies = (value: boolean) => {
    setSettings(prev => ({ ...prev, analyticsCookies: value }));
  };

  const setRememberPreferences = (value: boolean) => {
    setSettings(prev => ({ ...prev, rememberPreferences: value }));
  };

  // Reset to defaults
  const resetToDefaults = () => {
    setSettings(defaultSettings);
  };

  // Export settings as JSON string
  const exportSettings = () => {
    return JSON.stringify(settings);
  };

  // Import settings from JSON string
  const importSettings = (jsonSettings: string) => {
    try {
      const parsedSettings = JSON.parse(jsonSettings);
      // Validate the parsed settings to ensure they match our structure
      const isValid = 
        typeof parsedSettings.shareProfileInfo === 'boolean' &&
        typeof parsedSettings.includeInDirectory === 'boolean' &&
        typeof parsedSettings.anonymousDonations === 'boolean' &&
        typeof parsedSettings.analyticsCookies === 'boolean' &&
        typeof parsedSettings.rememberPreferences === 'boolean';

      if (isValid) {
        setSettings(parsedSettings);
        return true;
      }
      return false;
    } catch (error) {
      console.error("Error importing privacy settings:", error);
      return false;
    }
  };

  const value = {
    settings,
    setShareProfileInfo,
    setIncludeInDirectory,
    setAnonymousDonations,
    setAnalyticsCookies,
    setRememberPreferences,
    resetToDefaults,
    exportSettings,
    importSettings,
  };

  return (
    <PrivacyContext.Provider value={value}>
      {children}
    </PrivacyContext.Provider>
  );
};