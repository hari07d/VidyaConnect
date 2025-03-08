import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  CalendarClock,
  GraduationCap,
  Users,
  LogOut,
} from "lucide-react";

interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const [location] = useLocation();

  const navItems = [
    { href: "/admin", icon: LayoutDashboard, label: "Dashboard" },
    { href: "/admin/schedules", icon: CalendarClock, label: "Temple Schedules" },
    { href: "/admin/programs", icon: GraduationCap, label: "Educational Programs" },
    { href: "/admin/activities", icon: Users, label: "Social Activities" },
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
                    <a className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all hover:bg-accent ${
                      isActive ? "bg-accent" : ""
                    }`}>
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
