import { Link } from "wouter";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Menu,
  Home,
  Info,
  FileText,
  BookOpen,
  Users,
  Bell,
  Video,
  Building,
  Heart,
  History,
  LogIn,
  Calendar,
  Phone,
  Mail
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
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    {
      trigger: "About Temple",
      icon: <Info className="h-4 w-4" />,
      items: [
        { href: "/about/overview", label: "Overview" },
        { href: "/about/mission", label: "Mission & Vision" },
        { href: "/about/facilities", label: "Facilities" },
      ]
    },
    {
      trigger: "Services",
      icon: <FileText className="h-4 w-4" />,
      items: [
        { href: "/services/darshan", label: "Darshan" },
        { href: "/services/sevas", label: "Sevas" },
        { href: "/services/accommodation", label: "Accommodation" },
      ]
    },
    {
      trigger: "Programs",
      icon: <Calendar className="h-4 w-4" />,
      items: [
        { href: "/programs/daily", label: "Daily Programs" },
        { href: "/programs/special", label: "Special Events" },
        { href: "/programs/festivals", label: "Festivals" },
      ]
    },
    {
      trigger: "Education",
      icon: <BookOpen className="h-4 w-4" />,
      items: [
        { href: "/education/vedic", label: "Vedic Studies" },
        { href: "/education/sanskrit", label: "Sanskrit" },
        { href: "/education/courses", label: "Courses" },
      ]
    }
  ];

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Bar */}
      <div className="bg-purple-900 text-white py-2">
        <div className="container flex justify-between items-center">
          <div className="flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <span>080-123456789</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              <span>contact@temple.org</span>
            </div>
          </div>
          <div className="text-sm font-medium">
            Om Namo Venkatesaya 🕉
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div 
        className="relative border-b"
        style={{
          backgroundImage: "url('../../../attached_assets/Screenshot (292).png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "140px"
        }}
      >
        <div className="absolute inset-0 bg-purple-900/80"></div>

        <div className="container relative">
          {/* Logo and Navigation */}
          <div className="flex items-center justify-between h-[140px]">
            <Link href="/">
              <div className="flex items-center gap-3 cursor-pointer">
                <div className="flex items-center gap-2">
                  <svg
                    viewBox="0 0 36 36"
                    className="h-12 w-12 text-white"
                    fill="currentColor"
                  >
                    <path d="M18,2 L32,12 L32,34 L4,34 L4,12 L18,2 Z M18,4.83 L6,13.415 L6,32 L30,32 L30,13.415 L18,4.83 Z M16,16 L20,16 L20,34 L16,34 L16,16 Z"/>
                  </svg>
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-bold text-white">
                    Poornaprajna Vidyapeetha
                  </div>
                  <div className="text-sm text-white/80">
                    Temple Management System
                  </div>
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              {menuItems.map((item) => (
                <Link 
                  key={item.trigger} 
                  href={item.items[0].href}
                  className="text-white hover:text-white/80 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    {item.icon}
                    <span>{item.trigger}</span>
                  </div>
                </Link>
              ))}

              <Button
                variant="outline"
                size="sm"
                className="bg-white/10 hover:bg-white/20 text-white border-white/20"
              >
                <LogIn className="h-4 w-4 mr-2" />
                Login
              </Button>
            </div>

            {/* Mobile Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="md:hidden text-white"
                >
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <nav className="flex flex-col gap-4">
                  {menuItems.map((section) => (
                    <div key={section.trigger} className="space-y-3">
                      <div className="flex items-center gap-2 font-medium">
                        {section.icon}
                        {section.trigger}
                      </div>
                      <div className="pl-6 space-y-2">
                        {section.items.map((item) => (
                          <Link key={item.href} href={item.href}>
                            <div
                              className="text-sm text-muted-foreground hover:text-primary"
                              onClick={() => setIsOpen(false)}
                            >
                              {item.label}
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}