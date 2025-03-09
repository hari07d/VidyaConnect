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
  Globe,
  Calendar,
  Bell,
  Video,
  Building,
  Heart,
  History,
  LogIn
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
        { href: "/about/history", label: "History" },
        { href: "/about/management", label: "Management" },
      ]
    },
    {
      trigger: "Online Services",
      icon: <FileText className="h-4 w-4" />,
      items: [
        { href: "/services/sevas", label: "Sevas" },
        { href: "/services/tickets", label: "Ticket Booking" },
        { href: "/services/donations", label: "Donations" },
      ]
    },
    {
      trigger: "Education",
      icon: <BookOpen className="h-4 w-4" />,
      items: [
        { href: "/education/vedic", label: "Vedic Studies" },
        { href: "/education/sanskrit", label: "Sanskrit" },
        { href: "/education/courses", label: "Other Courses" },
      ]
    },
    {
      trigger: "News",
      icon: <Bell className="h-4 w-4" />,
      items: [
        { href: "/news/announcements", label: "Announcements" },
        { href: "/news/events", label: "Events" },
        { href: "/news/press", label: "Press Releases" },
      ]
    },
    {
      trigger: "Media",
      icon: <Video className="h-4 w-4" />,
      items: [
        { href: "/media/live", label: "Live Darshan" },
        { href: "/media/gallery", label: "Photo Gallery" },
        { href: "/media/videos", label: "Video Gallery" },
      ]
    },
    {
      trigger: "Temples",
      icon: <Building className="h-4 w-4" />,
      items: [
        { href: "/temples/main", label: "Main Temple" },
        { href: "/temples/branches", label: "Branch Temples" },
        { href: "/temples/timings", label: "Darshan Timings" },
      ]
    },
    {
      trigger: "Social Service",
      icon: <Heart className="h-4 w-4" />,
      items: [
        { href: "/social/activities", label: "Activities" },
        { href: "/social/volunteer", label: "Volunteer" },
        { href: "/social/donations", label: "Support Us" },
      ]
    }
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/">
          <a className="flex items-center gap-2 text-xl font-bold text-primary">
            <Globe className="h-6 w-6" />
            Poornaprajna
          </a>
        </Link>

        {/* Desktop Navigation */}
        <NavigationMenu className="hidden md:flex mx-6 flex-1">
          <NavigationMenuList>
            <NavigationMenuItem>
              <Link href="/">
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                  <Home className="h-4 w-4 mr-2" />
                  Home
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>

            {menuItems.map((section) => (
              <NavigationMenuItem key={section.trigger}>
                <NavigationMenuTrigger>
                  <span className="flex items-center">
                    {section.icon}
                    <span className="ml-2">{section.trigger}</span>
                  </span>
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[200px] gap-2 p-4">
                    {section.items.map((item) => (
                      <li key={item.href}>
                        <Link href={item.href}>
                          <NavigationMenuLink
                            className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                          >
                            <div className="text-sm font-medium leading-none">
                              {item.label}
                            </div>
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

        <div className="flex items-center gap-4">
          <Link href="/history">
            <Button variant="outline" size="sm" className="hidden md:flex">
              <History className="h-4 w-4 mr-2" />
              Booking History
            </Button>
          </Link>
          <Link href="/login">
            <Button size="sm">
              <LogIn className="h-4 w-4 mr-2" />
              Log Out
            </Button>
          </Link>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden ml-auto">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col gap-4">
                <Link href="/">
                  <a className="flex items-center gap-2 py-2 text-lg font-semibold">
                    <Home className="h-5 w-5" />
                    Home
                  </a>
                </Link>
                {menuItems.map((section) => (
                  <div key={section.trigger} className="space-y-3">
                    <div className="flex items-center gap-2 py-2 text-lg font-semibold">
                      {section.icon}
                      {section.trigger}
                    </div>
                    <div className="pl-4 space-y-2">
                      {section.items.map((item) => (
                        <Link key={item.href} href={item.href}>
                          <a
                            className="block py-2 text-sm text-muted-foreground hover:text-primary"
                            onClick={() => setIsOpen(false)}
                          >
                            {item.label}
                          </a>
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
                <div className="border-t pt-4 mt-4">
                  <Link href="/history">
                    <Button variant="outline" className="w-full mb-2">
                      <History className="h-4 w-4 mr-2" />
                      Booking History
                    </Button>
                  </Link>
                  <Link href="/login">
                    <Button className="w-full">
                      <LogIn className="h-4 w-4 mr-2" />
                      Log Out
                    </Button>
                  </Link>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}