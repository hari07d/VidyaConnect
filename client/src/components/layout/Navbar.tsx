import { Link } from "wouter";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import { useTimeTheme } from "@/hooks/use-time-theme";
import { useSeasonTheme } from "@/hooks/use-season-theme";
import SunAnimation from "@/components/SunAnimation";
import SeasonalSoundControl from "@/components/SeasonalSoundControl";
import { 
  Menu, 
  X, 
  Home, 
  User, 
  LogOut, 
  ChevronDown,
  Gift,
  Sparkles
} from "lucide-react";
import { useState, useEffect } from "react";
import TranslatedText from "@/components/TranslatedText";
import { useLanguage, useTranslation } from "@/hooks/use-language";
import LanguageSelector from "@/components/LanguageSelector";
import DialogNotificationCenter from "@/components/notifications/DialogNotificationCenter";
import CombinedSettings from "@/components/CombinedSettings";
import { NavigationBlocker } from "@/components/utils/NavigationBlocker";

export default function Navbar() {
  const timeTheme = useTimeTheme();
  const seasonTheme = useSeasonTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { currentLanguage } = useLanguage();
  const { t } = useTranslation();

  // Debug translations
  useEffect(() => {
    console.log("Current language:", currentLanguage);
    console.log("Temple name translation:", t("templeMainName"));
    console.log("Temple Sanskrit name translation:", t("templeMainNameSanskrit"));
    console.log("Vidyapeeth name translation:", t("vidyapeethName"));
    console.log("Vidyapeeth Sanskrit name translation:", t("vidyapeethNameSanskrit"));
    console.log("Vidyapeeth tagline translation:", t("vidyapeethTagline"));
  }, [currentLanguage, t]);

  const combinedGradient = `${timeTheme.gradient} ${seasonTheme.gradient}`;

  return (
    <header className="sticky top-0 z-50 w-full shadow-md">
      <div className={`w-full bg-gradient-to-r ${combinedGradient} text-white transition-all duration-1000 relative overflow-hidden`}>
        <div className="flex items-center justify-between py-2 px-2 relative">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="relative group">
              <div className="absolute inset-0 rounded-lg bg-white/15 transition-all duration-500 group-hover:bg-white/25 shadow-lg" />
              <img 
                src="/images/temple-logo.jpeg"
                alt="Temple Logo"
                className="h-16 w-auto sm:h-20 md:h-28 relative z-10 rounded-lg border-3 border-white/80 transition-all duration-500 group-hover:border-white/90 group-hover:scale-105 shadow-xl drop-shadow-lg"
                style={{ filter: 'brightness(1.2) contrast(1.1) saturate(1.1)' }}
              />
            </div>
            <div className="flex flex-col bg-gradient-to-br from-yellow-200 via-orange-200 to-red-200 backdrop-blur-sm rounded-xl px-4 py-3 border-2 border-yellow-400 shadow-2xl transform hover:scale-105 transition-all duration-500 animate-pulse">
              <span 
                className="text-xs sm:text-sm md:text-xl font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-purple-600 to-blue-600 transition-all duration-500 hover:from-blue-600 hover:via-purple-600 hover:to-red-600 cursor-default animate-bounce" 
                style={{ 
                  fontFamily: 'Cinzel, serif', 
                  letterSpacing: '0.05em',
                  fontWeight: '900',
                  filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.3)) drop-shadow(0 0 10px rgba(255,215,0,0.5))',
                  animation: 'glow 2s ease-in-out infinite alternate'
                }}
              >
                <TranslatedText textKey="templeMainName" defaultText="Sri Pejawara Adhokshaja Matha" />
              </span>
              <div className="flex items-center gap-2">
                <SunAnimation />
                <span 
                  className="text-sm sm:text-base md:text-xl font-medium text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 transition-all duration-700 hover:from-pink-500 hover:via-red-500 hover:to-orange-500 cursor-default" 
                  style={{ 
                    fontFamily: 'Noto Sans Devanagari, sans-serif', 
                    letterSpacing: '0.02em',
                    fontWeight: '600',
                    filter: 'drop-shadow(1px 1px 2px rgba(0,0,0,0.4)) drop-shadow(0 0 8px rgba(255,165,0,0.6))',
                    animation: 'shimmer 3s ease-in-out infinite'
                  }}
                >
                  <TranslatedText textKey="templeMainNameSanskrit" defaultText="श्री पेजावर अधोक्षज मठः" />
                </span>
              </div>
            </div>
          </div>

          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center gap-3 z-10">
            {/* Sacred Chakra */}
            <div className="relative group">
              <div className="absolute inset-0 bg-white/15 rounded-full transition-all duration-500 group-hover:bg-white/25 shadow-lg" />
              <img 
                src="/images/balaji-chakra.jpg"
                alt="Sacred Chakra"
                className="h-12 w-auto sm:h-14 md:h-16 lg:h-18 object-contain relative z-10 rounded-full border border-white/40 p-1 bg-white/20 transition-all duration-500 group-hover:scale-110 shadow-xl drop-shadow-lg"
                style={{ filter: 'brightness(1.3) contrast(1.2) saturate(1.2)' }}
              />
            </div>

            {/* Vishnu Tilaka - Centered */}
            <div className="relative group">
              <div className="absolute inset-0 bg-white/15 rounded-lg transition-all duration-500 group-hover:bg-white/25 shadow-lg" />
              <img 
                src="/images/lord-vishnu-tilak-icon-hindu-sanatal-tilaka-free-vector.jpg"
                alt="Vishnu Tilak"
                className="h-16 w-auto sm:h-18 md:h-20 lg:h-22 object-contain relative z-10 rounded-lg border border-white/40 p-2 bg-white/20 transition-all duration-500 group-hover:scale-110 shadow-xl drop-shadow-lg"
                style={{ filter: 'brightness(1.3) contrast(1.2) saturate(1.2)' }}
              />
            </div>

            {/* Shankha (Conch Shell) */}
            <div className="relative group">
              <div className="absolute inset-0 bg-white/15 rounded-lg transition-all duration-500 group-hover:bg-white/25 shadow-lg" />
              <img 
                src="/images/balaji-shankha-1024x1024.jpg"
                alt="Sacred Shankha"
                className="h-12 w-auto sm:h-14 md:h-16 lg:h-18 object-contain relative z-10 rounded-lg border border-white/40 p-1 bg-white/20 transition-all duration-500 group-hover:scale-110 shadow-xl drop-shadow-lg"
                style={{ filter: 'brightness(1.3) contrast(1.2) saturate(1.2)' }}
              />
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden sm:flex flex-col items-end bg-gradient-to-bl from-blue-200 via-purple-200 to-pink-200 backdrop-blur-sm rounded-xl px-4 py-3 border-2 border-blue-400 shadow-2xl transform hover:scale-105 transition-all duration-500 animate-pulse">
              <span 
                className="text-xs sm:text-sm md:text-xl font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-l from-blue-600 via-indigo-600 to-purple-600 transition-all duration-500 hover:from-purple-600 hover:via-indigo-600 hover:to-blue-600 cursor-default animate-bounce"
                style={{ 
                  fontFamily: 'Cinzel, serif', 
                  letterSpacing: '0.05em',
                  fontWeight: '900',
                  filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.3)) drop-shadow(0 0 10px rgba(138,43,226,0.5))',
                  animation: 'glow 2s ease-in-out infinite alternate'
                }}
              >
                <TranslatedText textKey="vidyapeethName" defaultText="Poornaprajna Vidyapeetha" />
              </span>
              <span 
                className="text-sm sm:text-base md:text-xl font-medium text-transparent bg-clip-text bg-gradient-to-l from-violet-500 via-purple-500 to-indigo-500 transition-all duration-700 hover:from-indigo-500 hover:via-purple-500 hover:to-violet-500 cursor-default"
                style={{ 
                  fontFamily: 'Noto Sans Devanagari, sans-serif', 
                  letterSpacing: '0.02em',
                  fontWeight: '600',
                  filter: 'drop-shadow(1px 1px 2px rgba(0,0,0,0.4)) drop-shadow(0 0 8px rgba(147,51,234,0.6))',
                  animation: 'shimmer 3s ease-in-out infinite'
                }}
              >
                <TranslatedText textKey="vidyapeethNameSanskrit" defaultText="पूर्णप्रज्ञ विद्यापीठम्" />
              </span>
            </div>
            <div className="relative group">
              <div className={`absolute inset-0 bg-white/15 rounded-lg transition-all duration-500 group-hover:bg-white/25 shadow-lg`} />
              <img 
                src="/images/krishna.jpg"
                alt="Sri Krishna"
                className="h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24 object-cover border-3 border-white/80 relative z-20 rounded-lg transition-all duration-500 group-hover:scale-105 shadow-xl drop-shadow-lg"
                style={{ filter: 'brightness(1.2) contrast(1.1) saturate(1.1)' }}
              />
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden ml-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-6 w-6 text-white" />
              ) : (
                <Menu className="h-6 w-6 text-white" />
              )}
            </Button>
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
                    <Button variant="ghost" size="sm" className="w-full md:w-auto h-8 px-2 text-sm font-medium text-gray-800 hover:text-gray-900 transition-all duration-300 hover:bg-primary/5">
                      <Home className="h-4 w-4 inline text-gray-800"/>
                    </Button>
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem className="w-full md:w-auto">
                  <Link href="/about">
                    <Button variant="ghost" size="sm" className="w-full md:w-auto h-8 px-2 text-sm font-medium text-gray-800 hover:text-gray-900 transition-all duration-300 hover:bg-primary/5">
                      <TranslatedText textKey="aboutUs" />
                    </Button>
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem className="w-full md:w-auto">
                  <Link href="/online-services">
                    <Button variant="ghost" size="sm" className="w-full md:w-auto h-8 px-2 text-sm font-medium text-gray-800 hover:text-gray-900 transition-all duration-300 hover:bg-primary/5">
                      <TranslatedText textKey="onlineServices" />
                    </Button>
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem className="w-full md:w-auto">
                  <Link href="/live-stream">
                    <Button variant="ghost" size="sm" className="w-full md:w-auto h-8 px-2 text-sm font-medium text-gray-800 hover:text-gray-900 transition-all duration-300 hover:bg-primary/5">
                      <TranslatedText textKey="liveStream" />
                    </Button>
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem className="w-full md:w-auto">
                  <Link href="/temples">
                    <Button variant="ghost" size="sm" className="w-full md:w-auto h-8 px-2 text-sm font-medium text-gray-800 hover:text-gray-900 transition-all duration-300 hover:bg-primary/5">
                      <TranslatedText textKey="temples" />
                    </Button>
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem className="w-full md:w-auto">
                  <Link href="/social-service">
                    <Button variant="ghost" size="sm" className="w-full md:w-auto h-8 px-2 text-sm font-medium text-gray-800 hover:text-gray-900 transition-all duration-300 hover:bg-primary/5">
                      <TranslatedText textKey="socialService" />
                    </Button>
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem className="w-full md:w-auto">
                  <Link href="/seva-history">
                    <Button variant="ghost" size="sm" className="w-full md:w-auto h-8 px-2 text-sm font-medium text-gray-800 hover:text-gray-900 transition-all duration-300 hover:bg-primary/5">
                      <TranslatedText textKey="sevaHistory" />
                    </Button>
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem className="w-full md:w-auto">
                  <Link href="/videos">
                    <Button variant="ghost" size="sm" className="w-full md:w-auto h-8 px-2 text-sm font-medium text-gray-800 hover:text-gray-900 transition-all duration-300 hover:bg-primary/5">
                      <TranslatedText textKey="videos" />
                    </Button>
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem className="w-full md:w-auto">
                  <Link href="/donations">
                    <Button 
                      variant="default" 
                      size="sm" 
                      className="w-full md:w-auto h-8 px-4 text-sm font-medium bg-orange-500 text-white hover:bg-orange-600 transition-all duration-300 shadow-md border border-amber-300 animate-pulse flex items-center gap-1.5"
                    >
                      <Gift className="h-4 w-4" />
                      <TranslatedText textKey="donations" defaultText="Donations" />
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
                      <TranslatedText textKey="registerAsDevotee" defaultText="Register as Devotee" />
                    </Button>
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem className="w-full md:w-auto">
                  <Link href="/devotee/dashboard">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="w-full md:w-auto h-8 px-4 text-sm font-medium bg-orange-500/80 text-white hover:bg-orange-600 transition-all duration-300 shadow-sm flex items-center gap-1.5"
                    >
                      <User className="h-4 w-4" />
                      <TranslatedText textKey="devoteeDashboard" defaultText="Devotee Dashboard" />
                    </Button>
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem className="w-full md:w-auto">
                  <Link href="/spiritual-activity">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="w-full md:w-auto h-8 px-4 text-sm font-medium bg-amber-500/80 text-white hover:bg-amber-600 transition-all duration-300 shadow-sm flex items-center gap-1.5"
                    >
                      <Sparkles className="h-4 w-4" />
                      <TranslatedText textKey="spiritualJourney" defaultText="Spiritual Journey" />
                    </Button>
                  </Link>
                </NavigationMenuItem>
                {/* Translation Test button hidden as requested */}
              </NavigationMenuList>
            </NavigationMenu>

            <div className="flex flex-col md:flex-row items-start md:items-center gap-2 w-full md:w-auto mt-2 md:mt-0">
              <SeasonalSoundControl />
              <Button
                variant="outline"
                size="sm"
                className="w-full md:w-auto h-8 px-2 text-sm font-medium text-gray-800 hover:text-gray-900 transition-all duration-300 hover:bg-primary/5 border-gray-300"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  const contactElement = document.getElementById('contact-section');
                  if (contactElement) {
                    contactElement.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    // If not on homepage, scroll to footer contact section
                    const footerElement = document.querySelector('footer');
                    if (footerElement) {
                      footerElement.scrollIntoView({ behavior: 'smooth' });
                    }
                  }
                }}
              >
                <TranslatedText textKey="contact" />
              </Button>
              <div className="hidden md:block h-4 w-px bg-border/50" />

              {/* Use NavigationBlocker to prevent navigation for dialog components */}
              <NavigationBlocker>
                {/* Use our beautiful dialog-based language selector */}
                <LanguageSelector />
              </NavigationBlocker>

              <div className="hidden md:block h-4 w-px bg-border/50" />

              {/* Use NavigationBlocker to prevent navigation for dialog components */}
              <NavigationBlocker>
                {/* Dialog-based Notification Center with admin controls */}
                <DialogNotificationCenter />
              </NavigationBlocker>

              <div className="hidden md:block h-4 w-px bg-border/50" />

              <Button 
                variant="ghost" 
                size="sm"
                className="text-gray-800 hover:text-gray-900 hover:bg-primary/5 transition-all duration-300 flex gap-1.5 items-center"
              >
                <LogOut className="h-4 w-4 text-gray-800" />
                <span className="hidden md:inline ml-1 text-gray-800"><TranslatedText textKey="logout" /></span>
              </Button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}