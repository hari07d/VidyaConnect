import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Languages } from "lucide-react";

export type Language = "en" | "sa";

interface LanguageToggleProps {
  onLanguageChange?: (lang: Language) => void;
}

export default function LanguageToggle({ onLanguageChange }: LanguageToggleProps) {
  const [language, setLanguage] = useState<Language>("en");

  const toggleLanguage = () => {
    const newLang = language === "en" ? "sa" : "en";
    setLanguage(newLang);
    onLanguageChange?.(newLang);
  };

  return (
    <Button
      variant="ghost"
      className="relative overflow-hidden group"
      onClick={toggleLanguage}
    >
      <motion.div
        className="flex items-center gap-2"
        initial={false}
        animate={{
          y: language === "en" ? 0 : -30,
          opacity: language === "en" ? 1 : 0,
        }}
        transition={{ duration: 0.3 }}
      >
        <Languages className="w-4 h-4" />
        <span className="text-base">English</span>
      </motion.div>
      <motion.div
        className="flex items-center gap-2 absolute inset-0"
        initial={false}
        animate={{
          y: language === "sa" ? 0 : 30,
          opacity: language === "sa" ? 1 : 0,
        }}
        transition={{ duration: 0.3 }}
      >
        <Languages className="w-4 h-4" />
        <span className="text-base">संस्कृत</span>
      </motion.div>
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary"
        initial={false}
        animate={{
          scaleX: 1,
          opacity: 1,
        }}
        transition={{ duration: 0.3 }}
      />
    </Button>
  );
}