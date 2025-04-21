import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface AccessibilityContextType {
  // High contrast
  highContrast: boolean;
  setHighContrast: (value: boolean) => void;
  toggleHighContrast: () => void;
  
  // Screen reader optimization
  screenReaderOptimized: boolean;
  setScreenReaderOptimized: (value: boolean) => void;
  toggleScreenReaderOptimized: () => void;
  
  // Font size
  fontSize: string;
  setFontSize: (size: string) => void;
  
  // Reduced motion
  reducedMotion: boolean;
  setReducedMotion: (value: boolean) => void;
  
  // Keyboard navigation enhancement
  keyboardMode: boolean;
  setKeyboardMode: (value: boolean) => void;
}

const defaultContext: AccessibilityContextType = {
  highContrast: false,
  setHighContrast: () => {},
  toggleHighContrast: () => {},
  
  screenReaderOptimized: false,
  setScreenReaderOptimized: () => {},
  toggleScreenReaderOptimized: () => {},
  
  fontSize: "base",
  setFontSize: () => {},
  
  reducedMotion: false,
  setReducedMotion: () => {},
  
  keyboardMode: false,
  setKeyboardMode: () => {},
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

  const [fontSize, setFontSize] = useState<string>(() => {
    const saved = localStorage.getItem("fontSize");
    return saved || "base";
  });
  
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    const saved = localStorage.getItem("reducedMotion");
    return saved ? JSON.parse(saved) : false;
  });
  
  const [keyboardMode, setKeyboardMode] = useState<boolean>(() => {
    const saved = localStorage.getItem("keyboardMode");
    return saved ? JSON.parse(saved) : false;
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
    // Remove all font size classes first
    document.documentElement.classList.remove("font-size-sm", "font-size-base", "font-size-lg", "font-size-xl");
    // Apply new font size class
    document.documentElement.classList.add(`font-size-${fontSize}`);
  }, [fontSize]);
  
  useEffect(() => {
    localStorage.setItem("reducedMotion", JSON.stringify(reducedMotion));
    // Apply reduced motion preference
    document.documentElement.classList.toggle("reduced-motion", reducedMotion);
  }, [reducedMotion]);
  
  useEffect(() => {
    localStorage.setItem("keyboardMode", JSON.stringify(keyboardMode));
    // Apply keyboard navigation enhancements
    document.documentElement.classList.toggle("keyboard-mode", keyboardMode);
  }, [keyboardMode]);

  const toggleHighContrast = () => {
    setHighContrast(prev => !prev);
  };

  const toggleScreenReaderOptimized = () => {
    setScreenReaderOptimized(prev => !prev);
  };

  const value: AccessibilityContextType = {
    highContrast,
    setHighContrast,
    toggleHighContrast,
    
    screenReaderOptimized,
    setScreenReaderOptimized,
    toggleScreenReaderOptimized,
    
    fontSize,
    setFontSize,
    
    reducedMotion,
    setReducedMotion,
    
    keyboardMode,
    setKeyboardMode,
  };

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
    </AccessibilityContext.Provider>
  );
};