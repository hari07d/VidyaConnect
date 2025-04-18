import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  Users,
  Bookmark,
  Calendar,
  Gift,
  Building2,
  Image as ImageIcon,
  CalendarClock,
  Bell,
  Youtube,
  FileText,
  LogOut,
  HelpCircle,
  UserCog,
  Package,
  Heart,
  Languages,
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
      href: "/admin/seva-groups",
      icon: Bookmark,
      label: "Seva Categories",
      tourId: "seva-categories",
    },
    {
      href: "/admin/seva-items",
      icon: Package,
      label: "Seva Items",
      tourId: "seva-items",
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
    { href: "/admin/gallery", icon: ImageIcon, label: "Gallery", tourId: "gallery" },
    { href: "/admin/hero-images", icon: ImageIcon, label: "Hero Images", tourId: "hero-images" },
    { href: "/admin/events", icon: CalendarClock, label: "Upcoming Events", tourId: "events" },
    {
      href: "/admin/notifications",
      icon: Bell,
      label: "Notifications",
      tourId: "notifications",
    },
    {
      href: "/admin/calendar-blocks",
      icon: Calendar,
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
      href: "/admin/wellness-metrics",
      icon: Heart,
      label: "Wellness Metrics",
      tourId: "wellness-metrics",
    },
    { href: "/admin/reports", icon: FileText, label: "Reports", tourId: "reports" },
    { 
      href: "/admin/translation-test", 
      icon: Languages, 
      label: "Translation Test", 
      tourId: "translation-test" 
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
                    <a
                      data-tour={item.tourId}
                      className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all hover:bg-accent ${
                        isActive ? "bg-accent" : ""
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </a>
                  </Link>
                );
              })}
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
                <Bell className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon">
                <HelpCircle className="h-4 w-4" />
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