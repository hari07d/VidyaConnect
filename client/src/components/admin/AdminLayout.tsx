import { ReactNode, useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  Users,
  Bookmark,
  Calendar,
  CalendarDays,
  Gift,
  Building2,
  Image as ImageIcon,
  Images,
  CalendarClock,
  Bell,
  Youtube,
  FileText,
  LogOut,
  HelpCircle,
  UserCog,
  Package,
  Heart,
  Video,
  Camera,
  BellRing,
  AlarmClock,
  ImagePlus,
  AlertCircle,
  BookOpen,
  Loader2,
  Sparkles,
  Crown,
  Utensils,
  Music,
  Star,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { TourProvider, useTour } from "./TourProvider";
import { useAdminAuth } from "@/lib/adminAuth";
import { useToast } from "@/hooks/use-toast";
import { GlobalSearch } from "../GlobalSearch";


interface AdminLayoutProps {
  children: ReactNode;
}

function AdminLayoutContent({ children }: AdminLayoutProps) {
  const [location, setLocation] = useLocation();
  const { startTour } = useTour();
  const { logout, username } = useAdminAuth();
  const { toast } = useToast();
  const [sevakategoriesExpanded, setSevaKategoriesExpanded] = useState(true);

  const handleLogout = async () => {
    try {
      await logout();
      setLocation("/admin/login");
      toast({
        title: "Logged out successfully",
        description: "You have been logged out of the admin dashboard",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Logout failed",
        description: "Failed to log out. Please try again.",
      });
    }
  };

  const navItems = [
    { href: "/admin", icon: LayoutDashboard, label: "Dashboard", tourId: "dashboard-overview" },
    { href: "/admin/users", icon: UserCog, label: "Admin Users", tourId: "admin-users" },
    { href: "/admin/devotees", icon: Users, label: "Devotees", tourId: "devotees-section" },
    {
      href: "/admin/seva-items",
      icon: Package,
      label: "Seva Items",
      tourId: "seva-items",
    },
    {
      href: "/admin/seva-types",
      icon: Crown,
      label: "Seva Types",
      tourId: "seva-types",
    },
    {
      href: "/admin/seva-bookings",
      icon: Calendar,
      label: "Seva Bookings",
      tourId: "seva-bookings",
    },
    { href: "/admin/donations", icon: Gift, label: "Donations", tourId: "donations" },
    {
      href: "/admin/projects",
      icon: Building2,
      label: "Present Projects",
      tourId: "projects",
    },
    { href: "/admin/gallery", icon: Camera, label: "Gallery", tourId: "gallery" },
    { href: "/admin/hero-images", icon: ImagePlus, label: "Hero Images", tourId: "hero-images" },
    { href: "/admin/events", icon: CalendarClock, label: "Upcoming Events", tourId: "events" },
    {
      href: "/admin/notifications",
      icon: BellRing,
      label: "Notifications",
      tourId: "notifications",
    },
    {
      href: "/admin/calendar-blocks",
      icon: CalendarDays,
      label: "Calendar Blocks",
      tourId: "calendar",
    },
    {
      href: "/admin/youtube-links",
      icon: Youtube,
      label: "YouTube Links",
      tourId: "youtube",
    },
    {
      href: "/admin/livestream",
      icon: Video,
      label: "LiveStream",
      tourId: "livestream",
    },
    {
      href: "/admin/welcome-screen",
      icon: Sparkles,
      label: "Welcome Screen",
      tourId: "welcome-screen",
    },

    { href: "/admin/reports", icon: FileText, label: "Reports", tourId: "reports" },
    { href: "/admin/spinners", icon: Loader2, label: "Spiritual Spinners", tourId: "spinners" },
  ];

  // Seva Groups section items
  const sevaCategoryItems = [
    {
      href: "/admin/seva-groups",
      icon: Bookmark,
      label: "Seva Groups Management",
      tourId: "seva-groups",
    },
    {
      href: "/admin/special-occasion-sevas",
      icon: Star,
      label: "Special Occasion Sevas",
      tourId: "special-occasion-sevas",
    },
    {
      href: "/admin/annadana-seva",
      icon: Utensils,
      label: "Annadana Seva",
      tourId: "annadana-seva",
    },
    {
      href: "/admin/vedic-chanting",
      icon: Music,
      label: "Vedic Chanting Sevas",
      tourId: "vedic-chanting",
    },
  ];

  return (
    <div className="grid min-h-screen grid-cols-1 md:grid-cols-[240px_1fr]">
      <aside className="bg-muted/50 border-r hidden md:block p-6">
        <div className="flex flex-col h-full">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Admin Dashboard</h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={startTour}
                className="hover:bg-primary/10"
              >
                <HelpCircle className="h-5 w-5" />
              </Button>
            </div>
            {username && (
              <p className="text-sm text-muted-foreground">
                Logged in as: {username}
              </p>
            )}
            <nav className="space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location === item.href;
                return (
                  <Link key={item.href} href={item.href}>
                    <div
                      data-tour={item.tourId}
                      className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all hover:bg-accent cursor-pointer ${
                        isActive ? "bg-accent" : ""
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </div>
                  </Link>
                );
              })}
              
              {/* Seva Categories Collapsible Section */}
              <div className="space-y-1">
                <Button
                  variant="ghost"
                  onClick={() => setSevaKategoriesExpanded(!sevakategoriesExpanded)}
                  className="w-full justify-start gap-3 px-3 py-2 h-auto font-normal hover:bg-accent"
                  data-tour="seva-categories-section"
                >
                  <Heart className="h-4 w-4" />
                  Seva Groups
                  {sevakategoriesExpanded ? (
                    <ChevronDown className="h-4 w-4 ml-auto" />
                  ) : (
                    <ChevronRight className="h-4 w-4 ml-auto" />
                  )}
                </Button>
                
                {sevakategoriesExpanded && (
                  <div className="ml-4 space-y-1">
                    {sevaCategoryItems.map((item) => {
                      const Icon = item.icon;
                      const isActive = location === item.href;
                      return (
                        <Link key={item.href} href={item.href}>
                          <div
                            data-tour={item.tourId}
                            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all hover:bg-accent cursor-pointer ${
                              isActive ? "bg-accent" : ""
                            }`}
                          >
                            <Icon className="h-4 w-4" />
                            {item.label}
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            </nav>
          </div>
          <div className="mt-auto">
            <Button
              variant="ghost"
              className="w-full justify-start gap-2"
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </aside>
      <main className="flex flex-col">
        <div className="border-b p-4">
          <div className="mx-auto max-w-7xl flex items-center justify-between gap-4">
            <GlobalSearch />
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon">
                <AlarmClock className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon">
                <AlertCircle className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
        <div className="p-6 flex-1">
          {children}
        </div>
      </main>
    </div>
  );
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <TourProvider>
      <AdminLayoutContent>{children}</AdminLayoutContent>
    </TourProvider>
  );
}