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
  Activity,
  Timer,
  Dumbbell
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
      trigger: "About Us",
      icon: <Info className="h-4 w-4" />,
      items: [
        { href: "/about/overview", label: "Overview" },
        { href: "/about/history", label: "Heritage & History" },
        { href: "/about/management", label: "Administration" },
      ]
    },
    {
      trigger: "Temple Services",
      icon: <FileText className="h-4 w-4" />,
      items: [
        { href: "/services/sevas", label: "Sevas & Rituals" },
        { href: "/services/darshan", label: "Darshan Booking" },
        { href: "/services/donations", label: "Donations & Offerings" },
      ]
    },
    {
      trigger: "Education",
      icon: <BookOpen className="h-4 w-4" />,
      items: [
        { href: "/books/vedic", label: "Vedic Studies" },
        { href: "/books/sanskrit", label: "Sanskrit Learning" },
        { href: "/books/spiritual", label: "Spiritual Texts" },
      ]
    },
    {
      trigger: "Updates",
      icon: <Bell className="h-4 w-4" />,
      items: [
        { href: "/news/announcements", label: "Announcements" },
        { href: "/news/events", label: "Upcoming Events" },
        { href: "/news/press", label: "Press Releases" },
      ]
    },
    {
      trigger: "Live Stream",
      icon: <Video className="h-4 w-4" />,
      items: [
        { href: "/live/darshan", label: "Live Darshan" },
        { href: "/live/programs", label: "Cultural Programs" },
        { href: "/live/schedule", label: "Broadcast Schedule" },
      ]
    },
    {
      trigger: "Temple Info",
      icon: <Building className="h-4 w-4" />,
      items: [
        { href: "/temple/main", label: "Main Temple" },
        { href: "/temple/timing", label: "Visit & Timings" },
        { href: "/temple/contact", label: "Contact Us" },
      ]
    },
    {
      trigger: "Wellness",
      icon: <Activity className="h-4 w-4" />,
      items: [
        { href: "/wellness/yoga", label: "Yoga & Meditation" },
        { href: "/wellness/fitness", label: "Fitness Programs" },
        { href: "/wellness/diet", label: "Sattvic Diet Guide" },
      ]
    },
    {
      trigger: "Community",
      icon: <Heart className="h-4 w-4" />,
      items: [
        { href: "/social/activities", label: "Activities" },
        { href: "/social/volunteer", label: "Volunteer" },
        { href: "/social/support", label: "Support Us" },
      ]
    }
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      {/* Top Banner */}
      <div className="w-full bg-gradient-to-r from-primary/20 via-primary/10 to-transparent border-b border-primary/10">
        <div className="container py-2">
          <div className="flex justify-between items-center text-sm">
            <div className="text-primary font-medium">Welcome, Devotee</div>
            <div className="font-semibold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
              ॐ नमो नारायणाय 🕉
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="w-full bg-white">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center">
            {/* Logo Section */}
            <div className="py-2 md:py-4 flex-shrink-0">
              <Link href="/">
                <a className="flex items-center gap-3 group">
                  <div className="flex items-center gap-2">
                    {/* Om Symbol */}
                    <svg
                      viewBox="0 0 36 36"
                      className="h-8 w-8 md:h-10 md:w-10 text-primary transition-transform group-hover:scale-110"
                      fill="currentColor"
                    >
                      <path d="M18,0 C27.9411255,0 36,8.0588745 36,18 C36,27.9411255 27.9411255,36 18,36 C8.0588745,36 0,27.9411255 0,18 C0,8.0588745 8.0588745,0 18,0 Z M18,2 C9.163444,2 2,9.163444 2,18 C2,26.836556 9.163444,34 18,34 C26.836556,34 34,26.836556 34,18 C34,9.163444 26.836556,2 18,2 Z M24.9950771,15.8830717 C24.9983921,15.9219455 25,15.9611111 25,16 C25,17.6568542 23.6568542,19 22,19 C20.3431458,19 19,17.6568542 19,16 C19,14.3431458 20.3431458,13 22,13 C22.0388889,13 22.0780545,13.0016079 22.1169283,13.0049229 C20.9500923,11.7704118 19.0655589,11 17,11 C12.581722,11 9,14.581722 9,19 C9,23.418278 12.581722,27 17,27 C21.418278,27 25,23.418278 25,19 C25,17.9344411 24.7295882,16.9500923 24.9950771,15.8830717 Z"/>
                    </svg>
                    {/* Temple Icon */}
                    <svg
                      viewBox="0 0 36 36"
                      className="h-8 w-8 md:h-10 md:w-10 text-primary transition-transform group-hover:scale-110"
                      fill="currentColor"
                    >
                      <path d="M18,2 L32,12 L32,34 L4,34 L4,12 L18,2 Z M18,4.83 L6,13.415 L6,32 L30,32 L30,13.415 L18,4.83 Z M16,16 L20,16 L20,34 L16,34 L16,16 Z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-xl md:text-2xl font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
                      Poornaprajna Vidyapeetha
                    </div>
                    <div className="text-xs md:text-sm text-muted-foreground">
                      Center for Vedic Learning & Wellness
                    </div>
                  </div>
                </a>
              </Link>
            </div>

            {/* Navigation and Actions */}
            <div className="flex-1 flex items-center justify-between md:justify-end w-full md:pl-8">
              {/* Desktop Navigation */}
              <NavigationMenu className="hidden md:flex">
                <NavigationMenuList className="gap-1">
                  <NavigationMenuItem>
                    <Link href="/">
                      <NavigationMenuLink className={navigationMenuTriggerStyle() + " h-11 bg-primary/5 hover:bg-primary/10"}>
                        <Home className="h-4 w-4 mr-2" />
                        Home
                      </NavigationMenuLink>
                    </Link>
                  </NavigationMenuItem>

                  {menuItems.map((section) => (
                    <NavigationMenuItem key={section.trigger}>
                      <NavigationMenuTrigger className="h-11 bg-primary/5 hover:bg-primary/10">
                        <span className="flex items-center">
                          {section.icon}
                          <span className="ml-2">{section.trigger}</span>
                        </span>
                      </NavigationMenuTrigger>
                      <NavigationMenuContent>
                        <ul className="grid w-[240px] gap-1 p-4">
                          {section.items.map((item) => (
                            <li key={item.href}>
                              <Link href={item.href}>
                                <NavigationMenuLink
                                  className="block select-none rounded-md px-3 py-2.5 text-sm leading-none no-underline outline-none transition-colors hover:bg-primary/10 hover:text-primary focus:bg-primary/10 focus:text-primary"
                                >
                                  {item.label}
                                </NavigationMenuLink>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </NavigationMenuContent>
                    </NavigationMenuItem>
                  ))}
                </NavigationMenuList>
              </NavigationMenu>

              {/* User Actions */}
              <div className="flex items-center gap-3 md:gap-4 md:ml-4">
                <Link href="/history">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="hidden md:flex h-11 bg-primary/5 hover:bg-primary/10 border-primary/20"
                  >
                    <History className="h-4 w-4 mr-2" />
                    My Activities
                  </Button>
                </Link>
                <Link href="/login">
                  <Button 
                    size="sm"
                    className="h-11 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70"
                  >
                    <LogIn className="h-4 w-4 mr-2" />
                    <span className="hidden sm:inline">Login</span>
                  </Button>
                </Link>

                {/* Mobile Menu Button */}
                <div className="md:hidden">
                  <Sheet open={isOpen} onOpenChange={setIsOpen}>
                    <SheetTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-primary">
                        <Menu className="h-5 w-5" />
                        <span className="sr-only">Toggle menu</span>
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="right" className="w-[85vw] sm:w-[360px] bg-gradient-to-b from-background to-primary/5">
                      <nav className="flex flex-col gap-3">
                        <Link href="/">
                          <a className="flex items-center gap-2 py-2 text-base font-semibold text-primary">
                            <Home className="h-4 w-4" />
                            Home
                          </a>
                        </Link>
                        {menuItems.map((section) => (
                          <div key={section.trigger} className="space-y-2">
                            <div className="flex items-center gap-2 py-1.5 text-base font-semibold text-primary">
                              {section.icon}
                              {section.trigger}
                            </div>
                            <div className="pl-6 space-y-1.5">
                              {section.items.map((item) => (
                                <Link key={item.href} href={item.href}>
                                  <a
                                    className="block py-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
                                    onClick={() => setIsOpen(false)}
                                  >
                                    {item.label}
                                  </a>
                                </Link>
                              ))}
                            </div>
                          </div>
                        ))}
                        <div className="border-t border-primary/10 pt-4 mt-2">
                          <Link href="/history">
                            <Button 
                              variant="outline" 
                              size="sm"
                              className="w-full h-8 mb-2 bg-primary/5 hover:bg-primary/10 border-primary/20"
                            >
                              <History className="h-4 w-4 mr-2" />
                              My Activities
                            </Button>
                          </Link>
                          <Link href="/login">
                            <Button 
                              size="sm"
                              className="w-full h-8 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70"
                            >
                              <LogIn className="h-4 w-4 mr-2" />
                              Login
                            </Button>
                          </Link>
                        </div>
                      </nav>
                    </SheetContent>
                  </Sheet>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}