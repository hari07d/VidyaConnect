import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  Bookmark,
  Users,
  Bell,
  Gift,
  Building2,
  FileText,
} from "lucide-react";
import { BaseWidget } from "./BaseWidget";

// Widgets Components
export function SchedulesWidget() {
  const { data: schedules = [] } = useQuery({ queryKey: ["/api/schedules"] });
  return (
    <BaseWidget id="schedules" title="Temple Schedules">
      <div>
        <div className="text-2xl font-bold">{schedules.length}</div>
        <p className="text-xs text-muted-foreground">Active schedules</p>
        <Button variant="link" asChild className="p-0 h-auto mt-2">
          <Link href="/admin/schedules">View all schedules →</Link>
        </Button>
      </div>
    </BaseWidget>
  );
}

export function ProgramsWidget() {
  const { data: programs = [] } = useQuery({ queryKey: ["/api/programs"] });
  return (
    <BaseWidget id="programs" title="Educational Programs">
      <div>
        <div className="text-2xl font-bold">{programs.length}</div>
        <p className="text-xs text-muted-foreground">Active programs</p>
        <Button variant="link" asChild className="p-0 h-auto mt-2">
          <Link href="/admin/programs">View all programs →</Link>
        </Button>
      </div>
    </BaseWidget>
  );
}

export function ActivitiesWidget() {
  const { data: activities = [] } = useQuery({ queryKey: ["/api/activities"] });
  return (
    <BaseWidget id="activities" title="Social Activities">
      <div>
        <div className="text-2xl font-bold">{activities.length}</div>
        <p className="text-xs text-muted-foreground">Active activities</p>
        <Button variant="link" asChild className="p-0 h-auto mt-2">
          <Link href="/admin/activities">View all activities →</Link>
        </Button>
      </div>
    </BaseWidget>
  );
}

export function NotificationsWidget() {
  const { data: notifications = [] } = useQuery({ queryKey: ["/api/notifications"] });
  return (
    <BaseWidget id="notifications" title="Recent Notifications">
      <div>
        <div className="text-2xl font-bold">{notifications.length}</div>
        <p className="text-xs text-muted-foreground">Unread notifications</p>
        <Button variant="link" asChild className="p-0 h-auto mt-2">
          <Link href="/admin/notifications">View all notifications →</Link>
        </Button>
      </div>
    </BaseWidget>
  );
}

export function DonationsWidget() {
  const { data: donations = [] } = useQuery({ queryKey: ["/api/donations"] });
  return (
    <BaseWidget id="donations" title="Recent Donations">
      <div>
        <div className="text-2xl font-bold">{donations.length}</div>
        <p className="text-xs text-muted-foreground">Recent donations</p>
        <Button variant="link" asChild className="p-0 h-auto mt-2">
          <Link href="/admin/donations">View all donations →</Link>
        </Button>
      </div>
    </BaseWidget>
  );
}

export const AVAILABLE_WIDGETS = {
  schedules: {
    id: "schedules",
    title: "Temple Schedules",
    icon: Calendar,
    component: SchedulesWidget,
  },
  programs: {
    id: "programs",
    title: "Educational Programs",
    icon: Bookmark,
    component: ProgramsWidget,
  },
  activities: {
    id: "activities",
    title: "Social Activities",
    icon: Users,
    component: ActivitiesWidget,
  },
  notifications: {
    id: "notifications",
    title: "Recent Notifications",
    icon: Bell,
    component: NotificationsWidget,
  },
  donations: {
    id: "donations",
    title: "Recent Donations",
    icon: Gift,
    component: DonationsWidget,
  },
} as const;

export type WidgetType = keyof typeof AVAILABLE_WIDGETS;
