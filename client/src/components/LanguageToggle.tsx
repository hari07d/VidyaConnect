import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Languages, Globe } from "lucide-react";
import { useLanguage, type Language, languageLabels } from "@/hooks/use-language";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

export default function LanguageToggle() {
  const { currentLanguage, setLanguage } = useLanguage();
  const [showAnimation, setShowAnimation] = useState(false);
  const [lastChangedLanguage, setLastChangedLanguage] = useState<Language | null>(null);
  const { toast } = useToast();

  // Function to handle language selection with animation
  const handleLanguageChange = (lang: Language) => {
    if (lang === currentLanguage) return;
    
    // Store the last changed language for our animation
    setLastChangedLanguage(lang);
    
    // Trigger the global animation effect
    setShowAnimation(true);
    
    // Notify user about language change
    toast({
      title: "Language Changed",
      description: `Switching to ${languageLabels[lang]}`,
      duration: 2000,
    });
    
    // Set the language (this will update all text elements)
    setLanguage(lang);
    
    // Hide the animation after a delay
    setTimeout(() => {
      setShowAnimation(false);
    }, 1500);
  };

  // Language indicator with the current flag/symbol
  const LanguageIndicator = () => {
    // Get the first letter of the current language
    const firstLetter = currentLanguage.charAt(0).toUpperCase();
    
    return (
      <div className="relative">
        <Languages className="h-4 w-4" />
        <div className="absolute -top-1 -right-1 text-[0.6rem] font-bold">
          {firstLetter}
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Global animation overlay for language change */}
      <AnimatePresence>
        {showAnimation && lastChangedLanguage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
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
                {languageLabels[lastChangedLanguage]}
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button 
            variant="ghost" 
            size="sm" 
            className="relative h-8 w-8 px-0 transition-all duration-300 hover:bg-primary/10 hover:text-primary"
          >
            <LanguageIndicator />
            <span className="sr-only">Toggle language</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-40">
          {(Object.keys(languageLabels) as Language[]).map((lang) => (
            <DropdownMenuItem
              key={lang}
              onClick={() => handleLanguageChange(lang)}
              className={`flex items-center gap-2 ${
                currentLanguage === lang 
                  ? "bg-primary/10 text-primary font-medium" 
                  : "hover:bg-primary/5 hover:text-primary transition-colors duration-200"
              }`}
            >
              <div className="w-5 text-right opacity-70 text-sm">
                {lang.toUpperCase()}
              </div>
              <div className="flex-1">
                {languageLabels[lang]}
              </div>
              {currentLanguage === lang && (
                <motion.div 
                  layoutId="activeLanguageIndicator"
                  className="w-1.5 h-1.5 rounded-full bg-primary mr-1"
                />
              )}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}