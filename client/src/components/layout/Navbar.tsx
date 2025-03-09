import { Link } from "wouter";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useAccessibility } from "@/lib/accessibility-context";
import { 
  Menu, 
  Home,
  BookOpen,
  FileText,
  Bell,
  Users,
  Settings,
  LogOut,
  User,
  Moon,
  Sun,
  Eye,
  Type
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { GuidedTooltip } from "@/components/ui/tooltip-guide";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { 
    highContrastMode, 
    toggleHighContrast,
    largeText,
    toggleLargeText
  } = useAccessibility();

  const menuItems = [
    { href: "/about", label: "About Matha", icon: <Home className="h-4 w-4" /> },
    { href: "/services", label: "Online Services", icon: <FileText className="h-4 w-4" /> },
    { href: "/ebooks", label: "eBooks", icon: <BookOpen className="h-4 w-4" /> },
    { href: "/news", label: "News", icon: <Bell className="h-4 w-4" /> },
    { href: "/seva", label: "Seva", icon: <Users className="h-4 w-4" /> },
  ];

  const imageUrl = "/images/WhatsApp%20Image%202025-03-08%20at%208.35.52%20PM.jpeg";

  return (
    <>
      {/* Banner Section */}
      <div className="w-full bg-gradient-to-r from-[#5f2599] via-[#7b2f99] to-[#5f2599] text-white py-4">
        <div className="container flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="relative h-20 w-20">
              <img 
                src={imageUrl}
                alt="Sri Pejawara Adhokshaja Matha Logo" 
                className="h-full w-full object-cover rounded-full border-2 border-white/50"
                onError={(e) => console.error("Image failed to load:", e)}
              />
            </div>
            <div className="flex flex-col">
              <h1 className="text-2xl font-semibold">श्री पेजावर अधोक्षज मठ</h1>
              <p className="text-lg">Sri Pejawara Adhokshaja Matha</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <img src="/images/om-symbol.jpeg" alt="Om Symbol" className="h-12" />
            <div className="flex flex-col items-end">
              <h2 className="text-xl">॥ श्री कृष्णाय नमः ॥</h2>
              <p>Sri Krishnaya Namaha</p>
            </div>
          </div>
        </div>
      </div>

      {/* Top Bar */}
      <div className="w-full bg-white border-b py-2">
        <div className="container flex justify-between items-center">
          <div className="flex items-center gap-2">
            <img 
              src={imageUrl}
              alt="Logo" 
              className="h-8 w-8 rounded-full"
              onError={(e) => console.error("Image failed to load:", e)} 
            />
            <span className="text-lg font-semibold">Namaskaram Bhakta</span>
          </div>
          <div className="flex items-center gap-2">
            <GuidedTooltip
              id="accessibility-contrast"
              content="Toggle high contrast mode for better visibility"
              side="bottom"
            >
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleHighContrast}
                aria-label={highContrastMode ? "Disable high contrast" : "Enable high contrast"}
                title="Toggle high contrast mode"
              >
                <Eye className="h-5 w-5" />
              </Button>
            </GuidedTooltip>

            <GuidedTooltip
              id="accessibility-text"
              content="Adjust text size for easier reading"
              side="bottom"
            >
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleLargeText}
                aria-label={largeText ? "Normal text size" : "Large text size"}
                title="Toggle large text mode"
              >
                <Type className="h-5 w-5" />
              </Button>
            </GuidedTooltip>
            <Button variant="ghost" size="icon">
              <User className="h-5 w-5" />
            </Button>
            <Button variant="ghost">Log Out</Button>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header className="sticky top-0 z-50 w-full bg-[#5e2599] text-white" role="banner">
        <nav className="container flex h-14 items-center" role="navigation">
          {/* Desktop Navigation */}
          <NavigationMenu className="hidden md:flex">
            <NavigationMenuList className="gap-1">
              {menuItems.map((item) => (
                <NavigationMenuItem key={item.href}>
                  <GuidedTooltip
                    id={`nav-${item.href}`}
                    content={`Explore ${item.label} section`}
                    side="bottom"
                  >
                    <Link href={item.href}>
                      <NavigationMenuLink 
                        className={navigationMenuTriggerStyle() + " text-white hover:text-white hover:bg-[#4a1d7a] focus-ring"}
                        role="menuitem"
                      >
                        {item.icon && (
                          <span className="mr-2" aria-hidden="true">
                            {item.icon}
                          </span>
                        )}
                        {item.label}
                      </NavigationMenuLink>
                    </Link>
                  </GuidedTooltip>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          {/* Mobile Navigation */}
          <div className="md:hidden flex w-full justify-between items-center">
            <Button 
              variant="ghost" 
              className="text-white"
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </Button>
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="text-white"
                  aria-label="Toggle menu"
                >
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px]">
                <nav className="flex flex-col gap-4">
                  {menuItems.map((item) => (
                    <Link key={item.href} href={item.href}>
                      <a
                        className="flex items-center gap-2 px-2 py-2 text-lg hover:bg-accent rounded-md focus-ring"
                        onClick={() => setIsOpen(false)}
                        role="menuitem"
                      >
                        {item.icon}
                        {item.label}
                      </a>
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </header>
    </>
  );
}