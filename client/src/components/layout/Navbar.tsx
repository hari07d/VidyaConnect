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
import SunAnimation from "@/components/SunAnimation";
import SeasonalSoundControl from "@/components/SeasonalSoundControl";

export default function Navbar() {
  const timeTheme = useTimeTheme();
  const seasonTheme = useSeasonTheme();

  // Combine time and season gradients
  const combinedGradient = `${timeTheme.gradient} ${seasonTheme.gradient}`;

  return (
    <header className="sticky top-0 z-50 w-full shadow-md">
      <div className={`w-full bg-gradient-to-r ${combinedGradient} text-white transition-all duration-1000 relative overflow-hidden`}>
        {/* Background symbols */}
        <div className="absolute inset-0">
          {/* Shankh */}
          <svg 
            className="absolute right-4 top-1/2 -translate-y-1/2 h-16 w-16 text-white/20" 
            viewBox="0 0 100 100"
            fill="currentColor"
          >
            <path d="M50 20C35 20 20 35 20 50s15 30 30 30 30-15 30-30-15-30-30-30zm0 55c-13.8 0-25-11.2-25-25s11.2-25 25-25 25 11.2 25 25-11.2 25-25 25z"/>
            <path d="M65 45c0-8.3-6.7-15-15-15s-15 6.7-15 15c0 4.1 1.7 7.8 4.4 10.5l10.6 10.6 10.6-10.6c2.7-2.7 4.4-6.4 4.4-10.5z"/>
          </svg>

          {/* Chakra */}
          <svg 
            className="absolute left-4 top-1/2 -translate-y-1/2 h-16 w-16 text-white/20" 
            viewBox="0 0 100 100"
            fill="currentColor"
          >
            <path d="M50 15l8.5 26.2h27.6l-22.3 16.2 8.5 26.2L50 67.4 27.7 83.6l8.5-26.2L13.9 41.2h27.6z"/>
          </svg>

          {/* Lord Krishna */}
          <svg 
            className="absolute right-24 top-1/2 -translate-y-1/2 h-20 w-20 text-white/20" 
            viewBox="0 0 100 100"
            fill="currentColor"
          >
            {/* Krishna's Crown */}
            <path d="M50 10c-2 0-4 15-4 15h8s-2-15-4-15z"/>
            <path d="M50 25c-8 0-15 2-15 5 0 2 7 5 15 5s15-3 15-5c0-3-7-5-15-5"/>
            {/* Krishna's Face */}
            <path d="M50 35c-8 0-15 8-15 18 0 9 7 17 15 17s15-8 15-17c0-10-7-18-15-18zm0 30c-6 0-11-5-11-12s5-12 11-12 11 5 11 12-5 12-11 12z"/>
            {/* Flute */}
            <path d="M35 45h30v2H35z"/>
            {/* Peacock Feather */}
            <path d="M45 15c0 0-5-10 0-10 5 0 0 10 0 10z"/>
          </svg>
        </div>

        <div className="container mx-auto flex items-center justify-between py-2 relative min-h-[80px]">
          <div className="flex items-center gap-4">
            <div className="relative -ml-3 -my-1 group">
              <div className={`absolute inset-0 bg-white/5 rounded-lg transition-all duration-500 group-hover:bg-white/10`} />
              <img 
                src="/images/temple-logo.jpeg"
                alt="Temple Logo"
                className="h-16 w-16 object-cover border-2 border-white/90 relative z-20 rounded-lg transition-all duration-500 group-hover:scale-102 group-hover:shadow-glow"
              />
            </div>
            <div className="flex flex-col">
              <span 
                className="text-base font-bold tracking-wide text-white/95 transition-all duration-300 hover:text-white cursor-default" 
                style={{ fontFamily: 'Cinzel, serif', letterSpacing: '0.05em' }}
              >
                Sri Pejawara Adhokshaja Matha
              </span>
              <div className="flex items-center gap-2">
                <SunAnimation />
                <span 
                  className="text-lg font-medium text-white/85 transition-all duration-300 hover:text-white cursor-default" 
                  style={{ fontFamily: 'Noto Sans Devanagari, sans-serif', letterSpacing: '0.02em' }}
                >
                  श्री पेजावर अधोक्षज मठः
                </span>
              </div>
            </div>
          </div>

          {/* Center Sacred Symbols */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-8 z-20">
            <img 
              src="/images/balaji-shankha-1024x1024.jpg"
              alt="Sacred Shankha"
              className="h-12 w-auto object-contain opacity-90 hover:opacity-100 transition-all duration-300 hover:scale-110 shadow-glow"
            />
            <img 
              src="/images/lord-vishnu-tilak-icon-hindu-sanatal-tilaka-free-vector.jpg"
              alt="Vishnu Tilak"
              className="h-16 w-auto object-contain opacity-90 hover:opacity-100 transition-all duration-300 hover:scale-110 shadow-glow"
            />
            <img 
              src="/images/balaji-chakra.jpg"
              alt="Sacred Chakra"
              className="h-12 w-auto object-contain opacity-90 hover:opacity-100 transition-all duration-300 hover:scale-110 shadow-glow"
            />
          </div>

          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end">
              <span 
                className="text-base font-bold tracking-wide text-white/95 transition-all duration-300 hover:text-white cursor-default"
                style={{ fontFamily: 'Cinzel, serif', letterSpacing: '0.05em' }}
              >
                Poornaprajna Vidyapeetha
              </span>
              <span 
                className="text-lg font-medium text-white/85 transition-all duration-300 hover:text-white cursor-default"
                style={{ fontFamily: 'Noto Sans Devanagari, sans-serif', letterSpacing: '0.02em' }}
              >
                पूर्णप्रज्ञ विद्यापीठम्
              </span>
            </div>
            <LanguageToggle />
            <Button 
              variant="ghost" 
              size="sm"
              className="text-white hover:text-white/90 hover:bg-white/10 transition-all duration-300"
            >
              Log Out
            </Button>
          </div>
        </div>
      </div>
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto">
          <nav className="flex items-center justify-between h-10">
            <NavigationMenu>
              <NavigationMenuList className="gap-1">
                <NavigationMenuItem>
                  <Link href="/">
                    <Button variant="ghost" size="sm" className="h-8 px-3 font-medium transition-all duration-300 hover:bg-primary/5">Home</Button>
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <Link href="/temple">
                    <Button variant="ghost" size="sm" className="h-8 px-3 font-medium transition-all duration-300 hover:bg-primary/5">Temple</Button>
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <Link href="/education">
                    <Button variant="ghost" size="sm" className="h-8 px-3 font-medium transition-all duration-300 hover:bg-primary/5">Education</Button>
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <Link href="/activities">
                    <Button variant="ghost" size="sm" className="h-8 px-3 font-medium transition-all duration-300 hover:bg-primary/5">Activities</Button>
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <Link href="/fitness">
                    <Button variant="ghost" size="sm" className="h-8 px-3 font-medium transition-all duration-300 hover:bg-primary/5">Fitness</Button>
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <Link href="/wellness">
                    <Button variant="ghost" size="sm" className="h-8 px-3 font-medium transition-all duration-300 hover:bg-primary/5">Wellness</Button>
                  </Link>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            <div className="flex items-center gap-4">
              <SeasonalSoundControl />
              <Link href="/contact">
                <Button variant="outline" size="sm" className="h-8 px-3 font-medium transition-all duration-300 hover:bg-primary/5">Contact</Button>
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}