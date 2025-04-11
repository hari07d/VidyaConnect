import { Link } from "wouter";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import LanguageToggle from "@/components/LanguageToggle";
import { useTimeTheme } from "@/hooks/use-time-theme";
import { useSeasonTheme } from "@/hooks/use-season-theme";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import SunAnimation from "@/components/SunAnimation";
import SeasonalSoundControl from "@/components/SeasonalSoundControl";
import AccessibilityPanel from "@/components/AccessibilityPanel";
import { Menu, X, Home } from "lucide-react";
import { useState, useEffect } from "react";
import TranslatedText from "@/components/TranslatedText";
import AnimatedSidebar from "./AnimatedSidebar";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const timeTheme = useTimeTheme();
  const seasonTheme = useSeasonTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  const combinedGradient = `${timeTheme.gradient} ${seasonTheme.gradient}`;

  // Handle scroll events for header animation
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setHasScrolled(scrollPosition > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handler for the menu button
  const toggleMenu = () => {
    if (window.innerWidth < 768) {
      // On small screens, use the sidebar
      setIsSidebarOpen(!isSidebarOpen);
    } else {
      // On large screens, use the dropdown menu
      setIsMenuOpen(!isMenuOpen);
    }
  };

  return (
    <>
      <AnimatedSidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
      
      <header className={`sticky top-0 z-40 w-full shadow-md transition-all duration-300 ${hasScrolled ? 'shadow-lg' : 'shadow-md'}`}>
        <div className={`w-full bg-gradient-to-r ${combinedGradient} text-white transition-all duration-1000 relative overflow-hidden`}>
          <div className="flex items-center justify-between py-2 px-2 relative">
            <div className="flex items-center gap-2 sm:gap-3">
              <motion.div 
                className="relative group"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <div className={`absolute inset-0 bg-white/5 rounded-lg transition-all duration-500 group-hover:bg-white/10`} />
                <img 
                  src="/images/temple-logo.jpeg"
                  alt="Temple Logo"
                  className="h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24 object-cover border-2 border-white/90 relative z-20 rounded-lg transition-all duration-500 group-hover:shadow-glow"
                />
              </motion.div>
              <div className="flex flex-col">
                <motion.span 
                  className="text-xs sm:text-sm md:text-xl font-bold tracking-wide text-white/95 transition-all duration-300 hover:text-white cursor-default" 
                  style={{ fontFamily: 'Cinzel, serif', letterSpacing: '0.05em' }}
                  initial={{ opacity: 0.9 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  Sri Pejawara Adhokshaja Matha
                </motion.span>
                <div className="flex items-center gap-2">
                  <SunAnimation />
                  <motion.span 
                    className="text-sm sm:text-base md:text-xl font-medium text-white/85 transition-all duration-300 hover:text-white cursor-default" 
                    style={{ fontFamily: 'Noto Sans Devanagari, sans-serif', letterSpacing: '0.02em' }}
                    initial={{ opacity: 0.8 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    श्री पेजावर अधोक्षज मठः
                  </motion.span>
                </div>
              </div>
            </div>

            <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center gap-4 sm:gap-6 md:gap-8 z-10">
              <motion.img 
                src="/images/balaji-shankha-1024x1024.jpg"
                alt="Sacred Shankha"
                className="h-12 w-auto sm:h-14 md:h-16 object-contain opacity-90 hover:opacity-100 transition-all duration-300 shadow-glow"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
              />
              <motion.img 
                src="/images/lord-vishnu-tilak-icon-hindu-sanatal-tilaka-free-vector.jpg"
                alt="Vishnu Tilak"
                className="h-16 w-auto sm:h-18 md:h-20 object-contain opacity-90 hover:opacity-100 transition-all duration-300 shadow-glow"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              />
              <motion.img 
                src="/images/balaji-chakra.jpg"
                alt="Sacred Chakra"
                className="h-12 w-auto sm:h-14 md:h-16 object-contain opacity-90 hover:opacity-100 transition-all duration-300 shadow-glow"
                whileHover={{ scale: 1.1, rotate: -5 }}
                whileTap={{ scale: 0.95 }}
              />
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <div className="hidden sm:flex flex-col items-end">
                <motion.span 
                  className="text-xs sm:text-sm md:text-xl font-bold tracking-wide text-white/95 transition-all duration-300 hover:text-white cursor-default"
                  style={{ fontFamily: 'Cinzel, serif', letterSpacing: '0.05em' }}
                  initial={{ opacity: 0.9 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  Poornaprajna Vidyapeetha
                </motion.span>
                <motion.span 
                  className="text-sm sm:text-base md:text-xl font-medium text-white/85 transition-all duration-300 hover:text-white cursor-default"
                  style={{ fontFamily: 'Noto Sans Devanagari, sans-serif', letterSpacing: '0.02em' }}
                  initial={{ opacity: 0.8 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  पूर्णप्रज्ञ विद्यापीठम्
                </motion.span>
              </div>
              <motion.div 
                className="relative group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="absolute inset-0 rounded-lg bg-white/10 blur transition-all duration-500 group-hover:bg-white/20" />
                <img 
                  src="/images/krishna.jpg"
                  alt="Sri Krishna"
                  className="h-16 w-auto sm:h-20 md:h-28 relative z-10 rounded-lg border-2 border-white/30 transition-all duration-500 group-hover:border-white/50 group-hover:shadow-glow"
                />
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Button
                  variant="ghost"
                  size="icon"
                  className="ml-2"
                  onClick={toggleMenu}
                  aria-label="Toggle navigation menu"
                >
                  <AnimatePresence mode="wait">
                    {isSidebarOpen ? (
                      <motion.div
                        key="close"
                        initial={{ opacity: 0, rotate: -90 }}
                        animate={{ opacity: 1, rotate: 0 }}
                        exit={{ opacity: 0, rotate: 90 }}
                        transition={{ duration: 0.2 }}
                      >
                        <X className="h-6 w-6 text-white" />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="menu"
                        initial={{ opacity: 0, rotate: 90 }}
                        animate={{ opacity: 1, rotate: 0 }}
                        exit={{ opacity: 0, rotate: -90 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Menu className="h-6 w-6 text-white" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Button>
              </motion.div>
            </div>
          </div>
        </div>

        <div className={`border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 ${isMenuOpen ? 'block' : 'hidden md:block'}`}>
          <div className="mx-auto">
            <nav className="flex flex-col md:flex-row items-start md:items-center justify-between px-2 py-2 md:py-0 md:h-10">
              <NavigationMenu className="w-full md:w-auto">
                <NavigationMenuList className="flex flex-col md:flex-row gap-1">
                  <NavigationMenuItem className="w-full md:w-auto">
                    <Link href="/">
                      <Button variant="ghost" size="sm" className="w-full md:w-auto h-8 px-2 text-sm font-medium transition-all duration-300 hover:bg-primary/5">
                        <Home className="h-4 w-4 inline"/>
                      </Button>
                    </Link>
                  </NavigationMenuItem>
                  <NavigationMenuItem className="w-full md:w-auto">
                    <Link href="/about">
                      <Button variant="ghost" size="sm" className="w-full md:w-auto h-8 px-2 text-sm font-medium transition-all duration-300 hover:bg-primary/5">
                        <TranslatedText textKey="aboutUs" />
                      </Button>
                    </Link>
                  </NavigationMenuItem>
                  <NavigationMenuItem className="w-full md:w-auto">
                    <Link href="/online-services">
                      <Button variant="ghost" size="sm" className="w-full md:w-auto h-8 px-2 text-sm font-medium transition-all duration-300 hover:bg-primary/5">
                        <TranslatedText textKey="onlineServices" />
                      </Button>
                    </Link>
                  </NavigationMenuItem>
                  <NavigationMenuItem className="w-full md:w-auto">
                    <Link href="/live-stream">
                      <Button variant="ghost" size="sm" className="w-full md:w-auto h-8 px-2 text-sm font-medium transition-all duration-300 hover:bg-primary/5">
                        <TranslatedText textKey="liveStream" />
                      </Button>
                    </Link>
                  </NavigationMenuItem>
                  <NavigationMenuItem className="w-full md:w-auto">
                    <Link href="/temples">
                      <Button variant="ghost" size="sm" className="w-full md:w-auto h-8 px-2 text-sm font-medium transition-all duration-300 hover:bg-primary/5">
                        <TranslatedText textKey="temples" />
                      </Button>
                    </Link>
                  </NavigationMenuItem>
                  <NavigationMenuItem className="w-full md:w-auto">
                    <Link href="/social-service">
                      <Button variant="ghost" size="sm" className="w-full md:w-auto h-8 px-2 text-sm font-medium transition-all duration-300 hover:bg-primary/5">
                        <TranslatedText textKey="socialService" />
                      </Button>
                    </Link>
                  </NavigationMenuItem>
                  <NavigationMenuItem className="w-full md:w-auto">
                    <Link href="/seva-history">
                      <Button variant="ghost" size="sm" className="w-full md:w-auto h-8 px-2 text-sm font-medium transition-all duration-300 hover:bg-primary/5">
                        <TranslatedText textKey="sevaHistory" />
                      </Button>
                    </Link>
                  </NavigationMenuItem>
                  <NavigationMenuItem className="w-full md:w-auto">
                    <Link href="/videos">
                      <Button variant="ghost" size="sm" className="w-full md:w-auto h-8 px-2 text-sm font-medium transition-all duration-300 hover:bg-primary/5">
                        <TranslatedText textKey="videos" />
                      </Button>
                    </Link>
                  </NavigationMenuItem>
                  <NavigationMenuItem className="w-full md:w-auto">
                    <Link href="/devotee/register">
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="w-full md:w-auto h-8 px-4 text-sm font-medium bg-orange-500 text-white hover:bg-orange-600 transition-all duration-300 shadow-sm"
                      >
                        Register as Devotee
                      </Button>
                    </Link>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>

              <div className="flex flex-col md:flex-row items-start md:items-center gap-2 w-full md:w-auto mt-2 md:mt-0">
                <SeasonalSoundControl />
                <ThemeSwitcher />
                <AccessibilityPanel />
                <Link href="/contact" className="w-full md:w-auto">
                  <Button variant="outline" size="sm" className="w-full md:w-auto h-8 px-2 text-sm font-medium transition-all duration-300 hover:bg-primary/5">
                    <TranslatedText textKey="contact" />
                  </Button>
                </Link>
                <div className="hidden md:block h-4 w-px bg-border/50" />
                <LanguageToggle />
                <Button 
                  variant="ghost" 
                  size="sm"
                  className="w-full md:w-auto text-primary hover:text-primary/90 hover:bg-primary/5 transition-all duration-300"
                >
                  <TranslatedText textKey="logout" />
                </Button>
              </div>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}