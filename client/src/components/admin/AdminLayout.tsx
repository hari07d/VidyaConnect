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
  Clock,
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
    {
      href: "/admin/daily-pooja-seva",
      icon: Clock,
      label: "Daily Pooja Seva",
      tourId: "daily-pooja-seva",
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


  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex flex-col flex-1">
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