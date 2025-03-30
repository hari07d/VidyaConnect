import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface AccessibilityContextType {
  highContrast: boolean;
  screenReaderOptimized: boolean;
  toggleHighContrast: () => void;
  toggleScreenReaderOptimized: () => void;
  fontSize: "default" | "large" | "x-large";
  setFontSize: (size: "default" | "large" | "x-large") => void;
}

const defaultContext: AccessibilityContextType = {
  highContrast: false,
  screenReaderOptimized: false,
  toggleHighContrast: () => {},
  toggleScreenReaderOptimized: () => {},
  fontSize: "default",
  setFontSize: () => {},
};

const AccessibilityContext = createContext<AccessibilityContextType>(defaultContext);

export const useAccessibility = () => useContext(AccessibilityContext);

interface AccessibilityProviderProps {
  children: ReactNode;
}

export const AccessibilityProvider = ({ children }: AccessibilityProviderProps) => {
  // Load saved preferences from localStorage if available
  const [highContrast, setHighContrast] = useState<boolean>(() => {
    const saved = localStorage.getItem("highContrast");
    return saved ? JSON.parse(saved) : false;
  });

  const [screenReaderOptimized, setScreenReaderOptimized] = useState<boolean>(() => {
    const saved = localStorage.getItem("screenReaderOptimized");
    return saved ? JSON.parse(saved) : false;
  });

  const [fontSize, setFontSize] = useState<"default" | "large" | "x-large">(() => {
    const saved = localStorage.getItem("fontSize");
    return saved ? (saved as "default" | "large" | "x-large") : "default";
  });

  // Update localStorage when preferences change
  useEffect(() => {
    localStorage.setItem("highContrast", JSON.stringify(highContrast));
    // Apply high contrast mode to the document
    document.documentElement.classList.toggle("high-contrast", highContrast);
  }, [highContrast]);

  useEffect(() => {
    localStorage.setItem("screenReaderOptimized", JSON.stringify(screenReaderOptimized));
    // Apply screen reader optimized mode to the document
    document.documentElement.classList.toggle("screen-reader-optimized", screenReaderOptimized);
  }, [screenReaderOptimized]);

  useEffect(() => {
    localStorage.setItem("fontSize", fontSize);
    document.documentElement.classList.remove("font-size-default", "font-size-large", "font-size-x-large");
    document.documentElement.classList.add(`font-size-${fontSize}`);
  }, [fontSize]);

  const toggleHighContrast = () => {
    setHighContrast(prev => !prev);
  };

  const toggleScreenReaderOptimized = () => {
    setScreenReaderOptimized(prev => !prev);
  };

  const value = {
    highContrast,
    screenReaderOptimized,
    toggleHighContrast,
    toggleScreenReaderOptimized,
    fontSize,
    setFontSize,
  };

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
    </AccessibilityContext.Provider>
  );
};