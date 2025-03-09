import { Link } from "wouter";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Menu,
  X,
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
  DollarSign,
  Download,
  MapPin,
  Clock,
  Mail,
  Phone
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
      trigger: "Temple Info",
      icon: <Info className="h-4 w-4" />,
      items: [
        { href: "/about/overview", label: "Overview" },
        { href: "/about/history", label: "History" },
        { href: "/temple/timings", label: "Temple Timings" },
        { href: "/temple/location", label: "Location" },
      ]
    },
    {
      trigger: "Services",
      icon: <FileText className="h-4 w-4" />,
      items: [
        { href: "/services/sevas", label: "Sevas" },
        { href: "/services/tickets", label: "Ticket Booking" },
        { href: "/services/donations", label: "Donations" },
        { href: "/services/online", label: "Online Services" },
      ]
    },
    {
      trigger: "Wellness",
      icon: <Heart className="h-4 w-4" />,
      items: [
        { href: "/wellness/yoga", label: "Yoga Classes" },
        { href: "/wellness/meditation", label: "Meditation" },
        { href: "/wellness/fitness", label: "Fitness Programs" },
        { href: "/wellness/diet", label: "Spiritual Diet" },
      ]
    },
    {
      trigger: "Education",
      icon: <BookOpen className="h-4 w-4" />,
      items: [
        { href: "/education/vedic", label: "Vedic Studies" },
        { href: "/education/sanskrit", label: "Sanskrit Classes" },
        { href: "/education/publications", label: "Publications" },
        { href: "/education/library", label: "Digital Library" },
      ]
    },
    {
      trigger: "Events",
      icon: <Calendar className="h-4 w-4" />,
      items: [
        { href: "/events/upcoming", label: "Upcoming Events" },
        { href: "/events/festivals", label: "Festivals" },
        { href: "/events/cultural", label: "Cultural Programs" },
        { href: "/events/schedule", label: "Event Schedule" },
      ]
    },
    {
      trigger: "Community",
      icon: <Users className="h-4 w-4" />,
      items: [
        { href: "/community/activities", label: "Activities" },
        { href: "/community/volunteer", label: "Volunteer" },
        { href: "/community/groups", label: "Study Groups" },
        { href: "/community/support", label: "Support" },
      ]
    },
    {
      trigger: "Resources",
      icon: <Download className="h-4 w-4" />,
      items: [
        { href: "/resources/downloads", label: "Downloads" },
        { href: "/resources/gallery", label: "Photo Gallery" },
        { href: "/resources/videos", label: "Video Archive" },
        { href: "/resources/faq", label: "FAQ" },
      ]
    }
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      {/* Top Banner */}
      <div 
        className="w-full relative border-b border-primary/10"
        style={{
          backgroundImage: "url('/attached_assets/Screenshot (290).png')",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div className="absolute inset-0 bg-purple-900/70"></div>
        <div className="container py-2 relative">
          <div className="flex justify-between items-center text-sm">
            <div className="text-white font-medium">Namaskaram Pilgrim</div>
            <div className="font-semibold text-white">
              Om Namo Venkatesaya 🕉
            </div>
          </div>
        </div>
      </div>

      {/* Logo and Auth Section */}
      <div 
        className="relative border-b border-primary/10"
        style={{
          backgroundImage: "url('/attached_assets/Screenshot (290).png')",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div className="absolute inset-0 bg-purple-900/80"></div>
        <div className="container py-2 flex justify-between items-center relative">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="flex items-center gap-2">
                <svg
                  viewBox="0 0 36 36"
                  className="h-8 w-8 md:h-10 md:w-10 text-white transition-transform group-hover:scale-110"
                  fill="currentColor"
                >
                  <path d="M18,0 C27.9411255,0 36,8.0588745 36,18 C36,27.9411255 27.9411255,36 18,36 C8.0588745,36 0,27.9411255 0,18 C0,8.0588745 8.0588745,0 18,0 Z M18,2 C9.163444,2 2,9.163444 2,18 C2,26.836556 9.163444,34 18,34 C26.836556,34 34,26.836556 34,18 C34,9.163444 26.836556,2 18,2 Z M24.9950771,15.8830717 C24.9983921,15.9219455 25,15.9611111 25,16 C25,17.6568542 23.6568542,19 22,19 C20.3431458,19 19,17.6568542 19,16 C19,14.3431458 20.3431458,13 22,13 C22.0388889,13 22.0780545,13.0016079 22.1169283,13.0049229 C20.9500923,11.7704118 19.0655589,11 17,11 C12.581722,11 9,14.581722 9,19 C9,23.418278 12.581722,27 17,27 C21.418278,27 25,23.418278 25,19 C25,17.9344411 24.7295882,16.9500923 24.9950771,15.8830717 Z"/>
                </svg>
                <svg
                  viewBox="0 0 36 36"
                  className="h-8 w-8 md:h-10 md:w-10 text-white transition-transform group-hover:scale-110"
                  fill="currentColor"
                >
                  <path d="M18,2 L32,12 L32,34 L4,34 L4,12 L18,2 Z M18,4.83 L6,13.415 L6,32 L30,32 L30,13.415 L18,4.83 Z M16,16 L20,16 L20,34 L16,34 L16,16 Z"/>
                </svg>
              </div>
              <div>
                <div className="text-xl md:text-2xl font-bold text-white">
                  Poornaprajna Vidyapeetha
                </div>
                <div className="text-xs md:text-sm text-white/80">
                  Temple Management System
                </div>
              </div>
            </div>
          </Link>

          {/* Auth Buttons */}
          <div className="flex items-center gap-3 md:gap-4">
            <Link href="/history">
              <Button
                variant="outline"
                size="sm"
                className="hidden md:flex h-11 bg-white/10 hover:bg-white/20 border-white/20 text-white"
              >
                <History className="h-4 w-4 mr-2" />
                Booking History
              </Button>
            </Link>
            <Link href="/login">
              <Button
                size="sm"
                className="h-11 bg-white/20 hover:bg-white/30 text-white"
              >
                <LogIn className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Log Out</span>
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="relative border-t border-primary/10">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: "url('/attached_assets/Screenshot (290).png')",
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        ></div>
        <div className="absolute inset-0 bg-purple-900/90 z-0"></div>
        <div className="container relative z-10">
          <div className="flex justify-between items-center">
            {/* Desktop Navigation */}
            <NavigationMenu className="hidden md:flex">
              <NavigationMenuList className="gap-1">
                <NavigationMenuItem>
                  <NavigationMenuLink
                    className={navigationMenuTriggerStyle() + " h-11 text-white hover:bg-white/10"}
                    href="/"
                  >
                    <Home className="h-4 w-4 mr-2" />
                    Home
                  </NavigationMenuLink>
                </NavigationMenuItem>

                {menuItems.map((section) => (
                  <NavigationMenuItem key={section.trigger}>
                    <NavigationMenuTrigger className="h-11 text-white hover:bg-white/10">
                      <span className="flex items-center">
                        {section.icon}
                        <span className="ml-2">{section.trigger}</span>
                      </span>
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="grid w-[240px] gap-1 p-4 bg-white">
                        {section.items.map((item) => (
                          <li key={item.href}>
                            <NavigationMenuLink
                              href={item.href}
                              className="block select-none rounded-md px-3 py-2.5 text-sm leading-none no-underline outline-none transition-colors hover:bg-purple-100 hover:text-purple-900 focus:bg-purple-100 focus:text-purple-900"
                            >
                              {item.label}
                            </NavigationMenuLink>
                          </li>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>

            {/* Mobile Menu Button */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="md:hidden h-8 w-8 p-0 text-white">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[85vw] sm:w-[360px]">
                <nav className="flex flex-col gap-4">
                  <Link href="/">
                    <div className="flex items-center gap-2 py-2">
                      <Home className="h-4 w-4" />
                      <span className="font-medium">Home</span>
                    </div>
                  </Link>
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
                              className="text-sm text-white hover:text-purple-500 transition-colors"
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