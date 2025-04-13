import { createContext, useContext, ReactNode, useState, useEffect } from 'react';
import { useLanguage, Language, languageLabels } from '@/hooks/use-language';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, Check, Globe } from 'lucide-react';

type TransitionStyle = 'classic' | 'minimal' | 'elegant' | 'none';

type LanguageTransitionContextType = {
  isTransitioning: boolean;
  transitionStyle: TransitionStyle;
  setTransitionStyle: (style: TransitionStyle) => void;
  previousLanguage: Language | null;
  currentLanguage: Language;
  triggerManualTransition: () => void;
};

const LanguageTransitionContext = createContext<LanguageTransitionContextType | null>(null);

export function useLanguageTransition() {
  const context = useContext(LanguageTransitionContext);
  if (!context) {
    throw new Error('useLanguageTransition must be used within a LanguageTransitionProvider');
  }
  return context;
}

type LanguageTransitionProviderProps = {
  children: ReactNode;
  defaultStyle?: TransitionStyle;
};

export function LanguageTransitionProvider({
  children,
  defaultStyle = 'classic',
}: LanguageTransitionProviderProps) {
  const { currentLanguage } = useLanguage();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionStyle, setTransitionStyle] = useState<TransitionStyle>(defaultStyle);
  const [previousLanguage, setPreviousLanguage] = useState<Language | null>(null);
  const [lastLanguage, setLastLanguage] = useState<Language>(currentLanguage);
  
  // Trigger animation when language changes
  useEffect(() => {
    if (currentLanguage !== lastLanguage) {
      // Store the previous language before changing
      setPreviousLanguage(lastLanguage);
      setLastLanguage(currentLanguage);
      
      if (transitionStyle !== 'none') {
        setIsTransitioning(true);
        
        // End the transition after animation completes
        const timer = setTimeout(() => {
          setIsTransitioning(false);
        }, 1200);
        
        return () => clearTimeout(timer);
      }
    }
  }, [currentLanguage, lastLanguage, transitionStyle]);
  
  // Function to manually trigger the transition animation
  const triggerManualTransition = () => {
    if (transitionStyle !== 'none' && !isTransitioning) {
      setPreviousLanguage(currentLanguage);
      setIsTransitioning(true);
      
      // End the transition after animation completes
      setTimeout(() => {
        setIsTransitioning(false);
      }, 1200);
    }
  };
  
  return (
    <LanguageTransitionContext.Provider
      value={{
        isTransitioning,
        transitionStyle,
        setTransitionStyle,
        previousLanguage,
        currentLanguage,
        triggerManualTransition,
      }}
    >
      {children}
      
      {/* Classic Transition Animation */}
      {transitionStyle === 'classic' && (
        <AnimatePresence>
          {isTransitioning && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.9 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center"
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 1.2, opacity: 0 }}
                transition={{ 
                  type: "spring",
                  stiffness: 300,
                  damping: 25
                }}
                className="bg-primary/10 rounded-full p-10 flex items-center justify-center"
              >
                <motion.div
                  initial={{ rotate: 0 }}
                  animate={{ rotate: 360 }}
                  transition={{ 
                    duration: 1.5,
                    ease: "easeInOut" 
                  }}
                >
                  <Globe className="w-16 h-16 text-primary" />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="absolute font-bold text-2xl mt-1 text-primary"
                >
                  {languageLabels[currentLanguage]}
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
      
      {/* Minimal Transition Animation */}
      {transitionStyle === 'minimal' && (
        <AnimatePresence>
          {isTransitioning && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed top-4 right-4 z-50 bg-background/90 shadow-lg rounded-md px-4 py-2 flex items-center gap-2"
            >
              <Check className="w-4 h-4 text-green-500" />
              <span>
                Language changed to <span className="font-semibold">{languageLabels[currentLanguage]}</span>
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      )}
      
      {/* Elegant Transition Animation */}
      {transitionStyle === 'elegant' && (
        <AnimatePresence>
          {isTransitioning && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 pointer-events-none"
            >
              <div className="absolute inset-0 overflow-hidden">
                {/* Left sliding panel */}
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '-100%' }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-y-0 left-0 w-1/2 bg-primary/10 backdrop-blur-sm"
                />
                
                {/* Right sliding panel */}
                <motion.div
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-y-0 right-0 w-1/2 bg-primary/10 backdrop-blur-sm"
                />
                
                {/* Center content */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div className="bg-background rounded-lg shadow-xl p-6 text-center">
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.5 }}
                    >
                      <h2 className="text-2xl font-bold text-primary">
                        {languageLabels[currentLanguage]}
                      </h2>
                      <p className="text-muted-foreground mt-2">
                        Language changed successfully
                      </p>
                    </motion.div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </LanguageTransitionContext.Provider>
  );
}