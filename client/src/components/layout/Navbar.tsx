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
              <div className="absolute inset-0 bg-white/5 rounded-lg transition-all duration-500 group-hover:bg-white/10" />
              <img 
                src="/images/temple-logo.jpeg"
                alt="Temple Logo"
                className="h-24 w-24 object-cover border-2 border-white/90 relative z-20 rounded-lg transition-all duration-500 group-hover:scale-102 group-hover:shadow-glow"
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
            <div className="relative group">
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute inset-0 bg-rays-light animate-rays-slow"></div>
              </div>
              <img 
                src="/images/balaji-shankha-1024x1024.jpg"
                alt="Sacred Shankha"
                className="h-12 w-auto object-contain opacity-90 transition-all duration-300 group-hover:opacity-100 group-hover:animate-icon-hover group-hover:shadow-icon-glow [filter:drop-shadow(0_0_8px_rgba(255,223,0,0.6))]"
              />
            </div>
            <div className="relative group">
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute inset-0 bg-rays-light animate-rays-slow"></div>
              </div>
              <img 
                src="/images/lord-vishnu-tilak-icon-hindu-sanatal-tilaka-free-vector.jpg"
                alt="Vishnu Tilak"
                className="h-16 w-auto object-contain opacity-90 transition-all duration-300 group-hover:opacity-100 group-hover:animate-icon-hover group-hover:shadow-icon-glow [filter:drop-shadow(0_0_8px_rgba(255,165,0,0.6))]"
              />
            </div>
            <div className="relative group">
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute inset-0 bg-rays-light animate-rays-slow"></div>
              </div>
              <img 
                src="/images/balaji-chakra.jpg"
                alt="Sacred Chakra"
                className="h-12 w-auto object-contain opacity-90 transition-all duration-300 group-hover:opacity-100 group-hover:animate-icon-hover group-hover:shadow-icon-glow [filter:drop-shadow(0_0_8px_rgba(255,223,0,0.6))]"
              />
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
            <div className="flex items-center gap-4">
              <SeasonalSoundControl />
              <div className="relative -mr-3 -my-1 group">
                <div className="absolute inset-0 rounded-lg bg-white/10 blur transition-all duration-500 group-hover:bg-white/20" />
                <img 
                  src="/images/SK4__23.12.17.jpg"
                  alt="Sri Krishna"
                  className="h-16 w-16 object-cover relative z-10 rounded-lg border-2 border-white/30 transition-all duration-500 group-hover:border-white/50 group-hover:scale-105 group-hover:shadow-glow"
                  onError={(e) => {
                    console.error('Error loading Krishna image');
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
              <LanguageToggle />
              <Button 
                variant="ghost" 
                size="sm"
                className="text-primary hover:text-primary/90 hover:bg-primary/5 transition-all duration-300"
              >
                Log Out
              </Button>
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