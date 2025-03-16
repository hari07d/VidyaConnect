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
            {/* Shankha SVG */}
            <div className="relative group">
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute inset-0 bg-rays-light animate-rays-slow"></div>
              </div>
              <svg 
                className="h-12 w-auto opacity-90 transition-all duration-300 group-hover:opacity-100 group-hover:animate-icon-hover group-hover:shadow-icon-glow"
                viewBox="0 0 100 100"
                fill="currentColor"
              >
                <path d="M35 65c0 0 5-15 15-15s15 15 15 15c0 0-5 15-15 15s-15-15-15-15zm30 0c0 0 5-5 5-15s-5-15-5-15c0 0 15 5 15 15s-15 15-15 15zm-30 0c0 0-5-5-5-15s5-15 5-15c0 0-15 5-15 15s15 15 15 15z" />
              </svg>
            </div>

            {/* Vishnu Tilak SVG */}
            <div className="relative group">
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute inset-0 bg-rays-light animate-rays-slow"></div>
              </div>
              <svg 
                className="h-16 w-auto opacity-90 transition-all duration-300 group-hover:opacity-100 group-hover:animate-icon-hover group-hover:shadow-icon-glow"
                viewBox="0 0 100 100"
                fill="currentColor"
              >
                <path d="M50 10L65 40H35L50 10zM35 45h30v10H35zM50 90c8.284 0 15-6.716 15-15 0-8.284-6.716-15-15-15-8.284 0-15 6.716-15 15 0 8.284 6.716 15 15 15z" />
              </svg>
            </div>

            {/* Chakra SVG */}
            <div className="relative group">
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute inset-0 bg-rays-light animate-rays-slow"></div>
              </div>
              <svg 
                className="h-12 w-auto opacity-90 transition-all duration-300 group-hover:opacity-100 group-hover:animate-icon-hover group-hover:shadow-icon-glow"
                viewBox="0 0 100 100"
                fill="currentColor"
              >
                <path d="M50 5l10 30h30L65 55l10 30-25-20-25 20 10-30-25-20h30z" />
              </svg>
            </div>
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
            {/* Krishna Image */}
            <div className="relative group">
              <div className="absolute inset-0 rounded-lg bg-white/10 blur transition-all duration-500 group-hover:bg-white/20" />
              <img 
                src="/images/SK4__23.12.17.jpg"
                alt="Sri Krishna"
                className="h-20 w-auto relative z-10 rounded-lg border-2 border-white/30 transition-all duration-500 group-hover:border-white/50 group-hover:scale-105 group-hover:shadow-glow"
              />
            </div>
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
              <div className="h-4 w-px bg-border/50" /> {/* Separator */}
              <LanguageToggle />
              <Button 
                variant="ghost" 
                size="sm"
                className="text-primary hover:text-primary/90 hover:bg-primary/5 transition-all duration-300"
              >
                Log Out
              </Button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}