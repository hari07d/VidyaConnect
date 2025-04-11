import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Home, 
  Info, 
  Globe, 
  Video, 
  Play,
  Church, 
  Heart, 
  BookOpen, 
  Gift, 
  Users, 
  Phone, 
  ChevronRight, 
  Moon, 
  Sun,
  X,
  Eye,
  Settings,
  Volume2,
  Languages
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useClickAway } from "@/hooks/use-click-away";
import TranslatedText from "@/components/TranslatedText";
import AccessibilityPanel from "@/components/AccessibilityPanel";
import LanguageToggle from "@/components/LanguageToggle";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import SeasonalSoundControl from "@/components/SeasonalSoundControl";

interface NavItem {
  icon: React.ElementType;
  label: string;
  href: string;
  highlight?: boolean;
  textKey: string;
}

export default function AnimatedSidebar({
  isOpen,
  setIsOpen,
}: {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}) {
  const [location] = useLocation();
  const sidebarRef = useRef<HTMLDivElement>(null);
  const [activeHover, setActiveHover] = useState<string | null>(null);
  
  // Close sidebar when clicking outside
  useClickAway(sidebarRef, () => {
    if (isOpen) setIsOpen(false);
  });

  // Close sidebar when pressing Escape key
  useEffect(() => {
    const handleEscKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscKey);
    return () => window.removeEventListener("keydown", handleEscKey);
  }, [isOpen, setIsOpen]);

  // Prevent body scroll when sidebar is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const navItems: NavItem[] = [
    { icon: Home, label: "Home", href: "/", textKey: "home" },
    { icon: Info, label: "About Us", href: "/about", textKey: "aboutUs" },
    { icon: Globe, label: "Online Services", href: "/online-services", textKey: "onlineServices" },
    { icon: Play, label: "Live Stream", href: "/live-stream", textKey: "liveStream" },
    { icon: Church, label: "Temples", href: "/temples", textKey: "temples" },
    { icon: Heart, label: "Social Service", href: "/social-service", textKey: "socialService" },
    { icon: BookOpen, label: "Seva History", href: "/seva-history", textKey: "sevaHistory" },
    { icon: Video, label: "Videos", href: "/videos", textKey: "videos" },
    { 
      icon: Users, 
      label: "Register as Devotee", 
      href: "/devotee/register", 
      highlight: true,
      textKey: "registerAsDevotee"
    },
    { icon: Phone, label: "Contact", href: "/contact", textKey: "contact" },
  ];

  // Animation variants
  const sidebarVariants = {
    open: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30,
      },
    },
    closed: {
      x: "-100%",
      opacity: 0.8,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30,
      },
    },
  };

  const overlayVariants = {
    open: {
      opacity: 1,
      transition: {
        duration: 0.3,
      },
    },
    closed: {
      opacity: 0,
      transition: {
        duration: 0.3,
      },
    },
  };

  const itemVariants = {
    open: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.4,
        ease: "easeOut",
      },
    }),
    closed: {
      opacity: 0,
      y: 20,
      transition: {
        duration: 0.2,
      },
    },
  };

  const iconVariants = {
    rest: { scale: 1 },
    hover: { scale: 1.2, rotate: 5, transition: { duration: 0.2 } },
    tap: { scale: 0.9, rotate: 0, transition: { duration: 0.1 } },
  };

  // Animation variants for decorative elements
  const decorationVariants = {
    init: { opacity: 0, scale: 0.8 },
    animate: { 
      opacity: [0, 1, 0.8, 1],
      scale: [0.8, 1.1, 0.95, 1],
    }
  };
  
  const decorationTransition = {
    duration: 2,
    repeat: Infinity,
    repeatType: "reverse" as const
  };

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            initial="closed"
            animate="open"
            exit="closed"
            variants={overlayVariants}
          />

          {/* Sidebar */}
          <motion.div
            ref={sidebarRef}
            className="fixed top-0 left-0 h-full w-80 bg-gradient-to-b from-[#FBF5E6] to-amber-50 z-50 overflow-y-auto shadow-2xl"
            initial="closed"
            animate="open"
            exit="closed"
            variants={sidebarVariants}
          >
            {/* Decorative Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <motion.div 
                className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-orange-200 opacity-20"
                initial="init"
                animate="animate"
                variants={decorationVariants}
                transition={decorationTransition}
              />
              <motion.div 
                className="absolute top-1/4 -left-10 w-20 h-20 rounded-full bg-orange-300 opacity-20"
                initial="init"
                animate="animate"
                variants={{
                  ...decorationVariants,
                  animate: {
                    ...decorationVariants.animate,
                    transition: {
                      delay: 0.5,
                      duration: 3,
                      repeat: Infinity,
                      repeatType: "reverse"
                    }
                  }
                }}
              />
              <motion.div 
                className="absolute bottom-1/3 -right-10 w-30 h-30 rounded-full bg-amber-200 opacity-20"
                initial="init"
                animate="animate"
                variants={{
                  ...decorationVariants,
                  animate: {
                    ...decorationVariants.animate,
                    transition: {
                      delay: 1,
                      duration: 4,
                      repeat: Infinity,
                      repeatType: "reverse"
                    }
                  }
                }}
              />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-orange-200">
              <div className="flex items-center space-x-3">
                <motion.img 
                  src="/images/temple-logo.jpeg"
                  alt="Temple Logo"
                  className="h-12 w-12 rounded-lg border-2 border-orange-300"
                  whileHover={{ scale: 1.05, rotate: 3 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                />
                <div>
                  <h3 className="font-bold text-orange-800 text-sm">
                    Sri Pejawara Matha
                  </h3>
                  <p className="text-orange-600 text-xs">
                    पूर्णप्रज्ञ विद्यापीठम्
                  </p>
                </div>
              </div>
              <motion.button
                className="p-1 rounded-full hover:bg-orange-100 text-orange-800"
                onClick={() => setIsOpen(false)}
                whileHover={{ rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.2 }}
              >
                <X size={20} />
              </motion.button>
            </div>

            {/* Navigation Links */}
            <nav className="pt-4 pb-6 px-2 space-y-1">
              {navItems.map((item, i) => {
                const Icon = item.icon;
                const isActive = location === item.href;
                
                return (
                  <motion.div
                    key={item.href}
                    custom={i}
                    initial="closed"
                    animate="open"
                    exit="closed"
                    variants={itemVariants}
                    onHoverStart={() => setActiveHover(item.href)}
                    onHoverEnd={() => setActiveHover(null)}
                  >
                    <Link href={item.href}>
                      <a
                        onClick={() => setIsOpen(false)}
                        className={cn(
                          "flex items-center px-4 py-3 rounded-lg text-orange-900 group relative overflow-hidden",
                          isActive
                            ? "bg-orange-200/70 font-medium shadow-sm"
                            : "hover:bg-orange-100 transition-colors",
                          item.highlight && "mt-4 mb-4 bg-gradient-to-r from-orange-500 to-orange-400 text-white hover:from-orange-600 hover:to-orange-500"
                        )}
                      >
                        {/* Hover background effect */}
                        <AnimatePresence>
                          {activeHover === item.href && !isActive && !item.highlight && (
                            <motion.div
                              className="absolute inset-0 bg-orange-100"
                              initial={{ opacity: 0, x: "-100%" }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: "100%" }}
                              transition={{ duration: 0.3 }}
                            />
                          )}
                        </AnimatePresence>

                        <motion.div
                          className="relative z-10 flex items-center gap-3"
                          variants={{}}
                        >
                          <motion.div
                            variants={iconVariants}
                            initial="rest"
                            whileHover="hover"
                            whileTap="tap"
                            className={cn(
                              "flex-shrink-0",
                              item.highlight ? "text-white" : "text-orange-600"
                            )}
                          >
                            <Icon size={18} />
                          </motion.div>

                          <span className="text-sm relative">
                            <TranslatedText textKey={item.textKey} />
                          </span>

                          {isActive && (
                            <motion.div
                              className={cn(
                                "ml-auto", 
                                item.highlight ? "text-white" : "text-orange-500"
                              )}
                              initial={{ x: -5, opacity: 0 }}
                              animate={{ x: 0, opacity: 1 }}
                              transition={{ duration: 0.2 }}
                            >
                              <ChevronRight size={16} />
                            </motion.div>
                          )}
                        </motion.div>
                      </a>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            {/* Footer Tools */}
            <div className="border-t border-orange-200 p-4 space-y-4">
              <div className="grid grid-cols-4 gap-2">
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex justify-center"
                >
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-full bg-orange-100 hover:bg-orange-200 text-orange-800"
                    aria-label="Accessibility settings"
                    onClick={() => {
                      // Create a fake click on the accessibility panel trigger
                      const button = document.querySelector('[aria-label="Accessibility settings"]');
                      if (button) {
                        (button as HTMLButtonElement).click();
                      }
                    }}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                </motion.div>
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex justify-center"
                >
                  <ThemeSwitcher />
                </motion.div>
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex justify-center"
                >
                  <SeasonalSoundControl />
                </motion.div>
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex justify-center"
                >
                  <LanguageToggle />
                </motion.div>
              </div>

              <div className="flex justify-center">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full"
                >
                  <Button 
                    variant="outline"
                    className="w-full bg-orange-100 hover:bg-orange-200 text-orange-800 border-orange-300"
                  >
                    <TranslatedText textKey="logout" />
                  </Button>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}