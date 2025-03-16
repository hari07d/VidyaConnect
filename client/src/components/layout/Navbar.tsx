import { Link } from "wouter";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import LanguageToggle from "@/components/LanguageToggle";
import { useTimeTheme } from "@/hooks/use-time-theme";
import SunAnimation from "@/components/SunAnimation";

export default function Navbar() {
  const theme = useTimeTheme();

  return (
    <header className="sticky top-0 z-50 w-full shadow-md">
      <div className={`w-full bg-gradient-to-r ${theme.gradient} text-white transition-all duration-1000 relative overflow-hidden`}>
        {/* Cloud-like background animation */}
        <div className="absolute inset-0 opacity-10">
          <div className="clouds-fast" />
          <div className="clouds-slow" />
          <div className="clouds-medium" />
        </div>

        <style jsx>{`
          .clouds-fast, .clouds-slow, .clouds-medium {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: 
              radial-gradient(circle at 60% 50%, rgba(255,255,255,0.2) 0%, transparent 40%),
              radial-gradient(circle at 30% 50%, rgba(255,255,255,0.2) 0%, transparent 35%);
            background-size: 200% 100%;
            animation: moveBackground var(--speed) linear infinite;
          }
          .clouds-fast { --speed: 30s; opacity: 0.3; }
          .clouds-medium { --speed: 45s; opacity: 0.2; }
          .clouds-slow { --speed: 60s; opacity: 0.1; }
          @keyframes moveBackground {
            0% { background-position: 0% 50%; }
            100% { background-position: 200% 50%; }
          }
        `}</style>

        <div className="container mx-auto flex items-center justify-between py-2 relative min-h-[80px]">
          <div className="flex items-center gap-4">
            <div className="relative -ml-3 -my-1 group">
              <div className={`absolute inset-0 bg-white/5 rounded-lg transition-all duration-500 group-hover:bg-white/10`} />
              <img 
                src="/images/temple-logo.jpeg"
                alt="Temple Logo"
                className="h-12 w-12 object-cover border-2 border-white/90 relative z-10 rounded-lg transition-all duration-500 group-hover:scale-102 group-hover:shadow-glow"
              />
            </div>
            <div className="flex flex-col">
              <span 
                className="text-sm font-bold tracking-wide text-white/95 transition-all duration-300 hover:text-white cursor-default" 
                style={{ fontFamily: 'Cinzel, serif', letterSpacing: '0.05em' }}
              >
                Sri Pejawara Adhokshaja Matha
              </span>
              <div className="flex items-center gap-2">
                <SunAnimation />
                <span 
                  className="text-base font-medium text-white/85 transition-all duration-300 hover:text-white cursor-default" 
                  style={{ fontFamily: 'Noto Sans Devanagari, sans-serif', letterSpacing: '0.02em' }}
                >
                  श्री पेजावर अधोक्षज मठः
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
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