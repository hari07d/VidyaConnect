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
  Plus,
  Settings,
  LogIn,
  UserPlus,
  Smartphone
} from "lucide-react";
import { useState, useEffect } from "react";
import TranslatedText from "@/components/TranslatedText";
import { useLanguage, useTranslation } from "@/hooks/use-language";
import LanguageSelector from "@/components/LanguageSelector";
import DialogNotificationCenter from "@/components/notifications/DialogNotificationCenter";
import CombinedSettings from "@/components/CombinedSettings";
import { NavigationBlocker } from "@/components/utils/NavigationBlocker";
import { useUserAuth } from "@/hooks/useUserAuth";

export default function Navbar() {
  const timeTheme = useTimeTheme();
  const seasonTheme = useSeasonTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { currentLanguage } = useLanguage();
  const { t } = useTranslation();
  const { user, isAuthenticated, logout } = useUserAuth();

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
        <div className="flex items-center justify-between py-1.5 px-2 sm:py-3 sm:px-4 relative">
          <div className="flex items-center gap-1.5 sm:gap-4 lg:gap-6">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
              <div className="relative bg-white rounded-full p-0.5 w-10 h-10 sm:w-14 sm:h-14 md:w-20 md:h-20 lg:w-28 lg:h-28 flex items-center justify-center">
                <img 
                  src="/images/temple-logo.jpeg"
                  alt="Temple Logo"
                  className="w-full h-full object-cover rounded-full border-2 border-orange-300 transition-all duration-500 group-hover:scale-110 shadow-2xl"
                  style={{ filter: 'brightness(1.1) contrast(1.1) saturate(1.2)' }}
                />
              </div>
            </div>
            <div className="bg-white/95 backdrop-blur-md rounded-lg sm:rounded-xl px-1.5 py-1 sm:px-4 sm:py-3 lg:px-6 lg:py-4 border border-orange-200 shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-1 max-w-[140px] sm:max-w-sm lg:max-w-none">
              <span 
                className="block text-[10px] sm:text-sm md:text-lg lg:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 transition-all duration-500 leading-tight truncate" 
                style={{ 
                  fontFamily: 'Cinzel, serif', 
                  letterSpacing: '0.05em',
                  fontWeight: '900'
                }}
              >
                <TranslatedText textKey="templeMainName" defaultText="Sri Pejawara Adhokshaja Matha" />
              </span>
              <div className="flex items-center gap-0.5 sm:gap-2 lg:gap-3 mt-0.5 sm:mt-1">
                <SunAnimation />
                <span 
                  className="text-[9px] sm:text-xs md:text-sm lg:text-lg font-semibold text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600 leading-tight truncate" 
                  style={{ 
                    fontFamily: 'Noto Sans Devanagari, sans-serif', 
                    letterSpacing: '0.02em',
                    fontWeight: '700'
                  }}
                >
                  <TranslatedText textKey="templeMainNameSanskrit" defaultText="श्री पेजावर अधोक्षज मठः" />
                </span>
              </div>
            </div>
          </div>

          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center gap-3 z-10">
            {/* Sacred Chakra with Tilak */}
            <div className="relative group">
              <div className="absolute inset-0 bg-white/15 rounded-full transition-all duration-500 group-hover:bg-white/25 shadow-lg" />
              <img 
                src="/images/balaji-chakra.jpg"
                alt="Sacred Chakra"
                className="h-12 w-auto sm:h-14 md:h-16 lg:h-18 object-contain relative z-10 rounded-full border border-white/40 p-1 bg-white/20 transition-all duration-500 group-hover:scale-110 shadow-xl drop-shadow-lg"
                style={{ filter: 'brightness(1.3) contrast(1.2) saturate(1.2)' }}
              />
              {/* Tilak overlay with background */}
              <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                <div className="bg-white/90 rounded-lg p-1 shadow-lg backdrop-blur-sm">
                  <svg viewBox="0 0 100 140" className="w-6 h-9 md:w-8 md:h-12 lg:w-10 lg:h-14" preserveAspectRatio="xMidYMid meet">
                    <path
                      d="M 30 25 L 30 95 Q 30 110, 50 110 Q 70 110, 70 95 L 70 25"
                      stroke="#D4AF37"
                      strokeWidth="6"
                      fill="none"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 50 30 Q 45 35, 45 55 Q 45 75, 50 85 Q 55 75, 55 55 Q 55 35, 50 30 Z"
                      fill="#0A3B2C"
                    />
                    <circle cx="50" cy="105" r="7" fill="#8B0000"/>
                  </svg>
                </div>
              </div>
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

            {/* Shankha (Conch Shell) with Tilak */}
            <div className="relative group">
              <div className="absolute inset-0 bg-white/15 rounded-lg transition-all duration-500 group-hover:bg-white/25 shadow-lg" />
              <img 
                src="/images/balaji-shankha-1024x1024.jpg"
                alt="Sacred Shankha"
                className="h-12 w-auto sm:h-14 md:h-16 lg:h-18 object-contain relative z-10 rounded-lg border border-white/40 p-1 bg-white/20 transition-all duration-500 group-hover:scale-110 shadow-xl drop-shadow-lg"
                style={{ filter: 'brightness(1.3) contrast(1.2) saturate(1.2)' }}
              />
              {/* Tilak overlay with background */}
              <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                <div className="bg-white/90 rounded-lg p-1 shadow-lg backdrop-blur-sm">
                  <svg viewBox="0 0 100 140" className="w-6 h-9 md:w-8 md:h-12 lg:w-10 lg:h-14" preserveAspectRatio="xMidYMid meet">
                    <path
                      d="M 30 25 L 30 95 Q 30 110, 50 110 Q 70 110, 70 95 L 70 25"
                      stroke="#D4AF37"
                      strokeWidth="6"
                      fill="none"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 50 30 Q 45 35, 45 55 Q 45 75, 50 85 Q 55 75, 55 55 Q 55 35, 50 30 Z"
                      fill="#0A3B2C"
                    />
                    <circle cx="50" cy="105" r="7" fill="#8B0000"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-4 lg:gap-6">
            <div className="flex flex-col items-end bg-white/95 backdrop-blur-md rounded-lg sm:rounded-xl px-1.5 py-1 sm:px-4 sm:py-3 lg:px-6 lg:py-4 border border-blue-200 shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-1 max-w-[120px] sm:max-w-xs lg:max-w-none">
              <span 
                className="block text-[10px] sm:text-sm md:text-lg lg:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-l from-blue-600 via-indigo-600 to-purple-600 transition-all duration-500 leading-tight truncate"
                style={{ 
                  fontFamily: 'Cinzel, serif', 
                  letterSpacing: '0.05em',
                  fontWeight: '900'
                }}
              >
                <TranslatedText textKey="vidyapeethName" defaultText="Poornaprajna Vidyapeetha" />
              </span>
              <span 
                className="text-[9px] sm:text-xs md:text-sm lg:text-lg font-semibold text-transparent bg-clip-text bg-gradient-to-l from-indigo-600 to-blue-600 mt-0.5 sm:mt-1 leading-tight truncate"
                style={{ 
                  fontFamily: 'Noto Sans Devanagari, sans-serif', 
                  letterSpacing: '0.02em',
                  fontWeight: '700'
                }}
              >
                <TranslatedText textKey="vidyapeethNameSanskrit" defaultText="पूर्णप्रज्ञ विद्यापीठम्" />
              </span>
            </div>
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 via-purple-500 to-indigo-500 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
              <div className="relative bg-white rounded-full p-0.5 w-10 h-10 sm:w-14 sm:h-14 md:w-20 md:h-20 lg:w-28 lg:h-28 flex items-center justify-center">
                <img 
                  src="/images/krishna.jpg"
                  alt="Sri Krishna"
                  className="w-full h-full object-cover rounded-full border-2 border-blue-300 transition-all duration-500 group-hover:scale-110 shadow-2xl"
                  style={{ filter: 'brightness(1.1) contrast(1.1) saturate(1.2)' }}
                />
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden ml-1"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-5 w-5 text-white" />
              ) : (
                <Menu className="h-5 w-5 text-white" />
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
                {/* Version indicator for debugging - REMOVE AFTER TESTING */}
                <div className="hidden md:flex items-center px-2 text-xs bg-green-500 text-white rounded">
                  v2.0-fresh
                </div>
                <NavigationMenuItem className="w-full md:w-auto">
                  <Link href="/">
                    <Button variant="ghost" size="sm" className="w-full md:w-auto h-8 px-2 text-sm font-medium text-gray-800 hover:text-gray-900 transition-all duration-300 hover:bg-primary/5">
                      <Home className="h-4 w-4 inline mr-1 text-gray-800"/>
                      <TranslatedText textKey="home" defaultText="Home" />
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
                      <TranslatedText textKey="navOnlineServices" />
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
                  <Link href="/gallery">
                    <Button variant="ghost" size="sm" className="w-full md:w-auto h-8 px-2 text-sm font-medium text-gray-800 hover:text-gray-900 transition-all duration-300 hover:bg-primary/5">
                      <TranslatedText textKey="Gallery" defaultText="Gallery" />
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

              {/* My Profile Link */}
              <NavigationMenuItem className="w-full md:w-auto">
                <Link href="/my-profile">
                  <Button variant="ghost" size="sm" className="w-full md:w-auto h-8 px-2 text-sm font-medium text-gray-800 hover:text-gray-900 transition-all duration-300 hover:bg-primary/5">
                    <User className="h-4 w-4 inline text-gray-800 mr-1"/>
                    <TranslatedText textKey="myProfile" defaultText="My Profile" />
                  </Button>
                </Link>
              </NavigationMenuItem>

              <div className="hidden md:block h-4 w-px bg-border/50" />

              {/* User Authentication Section */}
              {isAuthenticated ? (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-700 hidden md:inline">
                    Welcome, {user?.name}
                  </span>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => logout()}
                    className="text-gray-800 hover:text-gray-900 hover:bg-primary/5 transition-all duration-300 flex gap-1.5 items-center"
                  >
                    <LogOut className="h-4 w-4 text-gray-800" />
                    <span className="hidden md:inline ml-1 text-gray-800"><TranslatedText textKey="logout" /></span>
                  </Button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Link href="/users/login">
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className="text-gray-800 hover:text-gray-900 hover:bg-green-50 hover:border-green-200 transition-all duration-300 flex gap-1.5 items-center border border-transparent"
                    >
                      <LogIn className="h-4 w-4 text-green-600" />
                      <span className="hidden md:inline ml-1 text-green-600">Sign In</span>
                    </Button>
                  </Link>
                  <Link href="/users/register">
                    <Button 
                      variant="default" 
                      size="sm"
                      className="bg-orange-500 hover:bg-orange-600 text-white transition-all duration-300 flex gap-1.5 items-center shadow-md"
                    >
                      <UserPlus className="h-4 w-4" />
                      <span className="hidden md:inline ml-1">Register</span>
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}