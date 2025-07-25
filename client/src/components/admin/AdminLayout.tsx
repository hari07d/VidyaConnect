import { ReactNode } from "react";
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
      href: "/admin/wellness-metrics",
      icon: Heart,
      label: "Wellness Metrics",
      tourId: "wellness-metrics",
    },
    { href: "/admin/reports", icon: FileText, label: "Reports", tourId: "reports" },
  ];

  return (
    <div className="min-h-screen w-full">
      {/* Top header with user info and logout */}
      <header className="bg-white border-b px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h2 className="text-lg font-semibold">Admin Dashboard</h2>
          {username && (
            <p className="text-sm text-muted-foreground">
              Logged in as: {username}
            </p>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={startTour}
            className="hover:bg-primary/10"
          >
            <HelpCircle className="h-5 w-5" />
          </Button>
          <Button
            variant="ghost"
            className="gap-2"
            onClick={handleLogout}
          >
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>
      </header>
      
      {/* Navigation menu */}
      <nav className="border-b bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-center space-x-8 overflow-x-auto py-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location === item.href;
              return (
                <Link key={item.href} href={item.href}>
                  <a
                    data-tour={item.tourId}
                    className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all whitespace-nowrap ${
                      isActive 
                        ? "bg-blue-100 text-blue-700" 
                        : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </a>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Search bar section */}
      <div className="border-b p-4 bg-gray-50">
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
      
      {/* Main content area - full width */}
      <main className="w-full">
        <div className="p-6 max-w-7xl mx-auto">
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