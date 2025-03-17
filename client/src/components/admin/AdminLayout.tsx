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
} from "lucide-react";

interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const [location] = useLocation();

  const navItems = [
    { href: "/admin", icon: LayoutDashboard, label: "Dashboard" },
    { href: "/admin/devotees", icon: Users, label: "Devotees" },
    {
      href: "/admin/seva-groups",
      icon: Bookmark,
      label: "Seva Categories",
    },
    {
      href: "/admin/seva-bookings",
      icon: Calendar,
      label: "Seva Bookings",
    },
    { href: "/admin/donations", icon: Gift, label: "Donations" },
    {
      href: "/admin/projects",
      icon: Building2,
      label: "Present Projects",
    },
    { href: "/admin/gallery", icon: ImageIcon, label: "Gallery" },
    { href: "/admin/events", icon: CalendarClock, label: "Upcoming Events" },
    {
      href: "/admin/notifications",
      icon: Bell,
      label: "Notifications",
    },
    {
      href: "/admin/calendar-blocks",
      icon: Calendar,
      label: "Calendar Blocks",
    },
    {
      href: "/admin/youtube-links",
      icon: Youtube,
      label: "YouTube Links",
    },
    { href: "/admin/reports", icon: FileText, label: "Reports" },
  ];

  return (
    <div className="grid min-h-screen grid-cols-1 md:grid-cols-[240px_1fr]">
      <aside className="bg-muted/50 border-r hidden md:block p-6">
        <div className="flex flex-col h-full">
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">Admin Dashboard</h2>
            <nav className="space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location === item.href;
                return (
                  <Link key={item.href} href={item.href}>
                    <a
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
              onClick={() => {
                // Handle logout
              }}
            >
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </aside>
      <main className="p-6">{children}</main>
    </div>
  );
}