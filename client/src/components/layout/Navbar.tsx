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
        {/* Shankh and Chakra Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Shankh (Conch Shell) */}
          <svg 
            className="absolute right-0 top-0 h-24 w-24 text-white/20 transform rotate-12" 
            viewBox="0 0 512 512" 
            fill="currentColor"
          >
            <path d="M472.4 180.5c-21.4-33.1-48.3-58.9-80.9-77.3-31.8-18-67.8-27.1-107.3-27.1-39.5 0-75.5 9.1-107.3 27.1-32.6 18.4-59.5 44.2-80.9 77.3-21.4 33.1-32.1 70.5-32.1 111.7 0 41.2 10.7 78.6 32.1 111.7 21.4 33.1 48.3 58.9 80.9 77.3 31.8 18 67.8 27.1 107.3 27.1 39.5 0 75.5-9.1 107.3-27.1 32.6-18.4 59.5-44.2 80.9-77.3 21.4-33.1 32.1-70.5 32.1-111.7 0-41.2-10.7-78.6-32.1-111.7zM284.2 400.6c-27.3 0-52.3-5.1-75-15.2s-42.7-24.8-59.7-44c-17-19.2-30.3-41.7-39.9-67.4-9.6-25.7-14.4-53.1-14.4-82.1 0-29 4.8-56.4 14.4-82.1 9.6-25.7 22.9-48.2 39.9-67.4 17-19.2 37-34 59.7-44s47.7-15.2 75-15.2c27.3 0 52.3 5.1 75 15.2s42.7 24.8 59.7 44c17 19.2 30.3 41.7 39.9 67.4 9.6 25.7 14.4 53.1 14.4 82.1 0 29-4.8 56.4-14.4 82.1-9.6 25.7-22.9 48.2-39.9 67.4-17 19.2-37 34-59.7 44s-47.7 15.2-75 15.2z"/>
          </svg>
          {/* Chakra */}
          <svg 
            className="absolute left-0 top-0 h-24 w-24 text-white/20 transform -rotate-12" 
            viewBox="0 0 512 512" 
            fill="currentColor"
          >
            <path d="M256 16C123.452 16 16 123.452 16 256s107.452 240 240 240 240-107.452 240-240S388.548 16 256 16zm0 60c99.411 0 180 80.589 180 180s-80.589 180-180 180S76 355.411 76 256 156.589 76 256 76zm0 30c-82.843 0-150 67.157-150 150s67.157 150 150 150 150-67.157 150-150S338.843 106 256 106zm0 30c66.274 0 120 53.726 120 120s-53.726 120-120 120-120-53.726-120-120 53.726-120 120-120zm0 30c-49.706 0-90 40.294-90 90s40.294 90 90 90 90-40.294 90-90-40.294-90-90-90z"/>
          </svg>
        </div>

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