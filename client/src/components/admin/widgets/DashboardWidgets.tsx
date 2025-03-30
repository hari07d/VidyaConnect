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
  Package,
} from "lucide-react";
import { BaseWidget } from "./BaseWidget";

// Widgets Components
export function SchedulesWidget({ onRemove }: { onRemove?: () => void }) {
  const { data: schedules = [] } = useQuery<{ length: number }>({ queryKey: ["/api/schedules"] });
  return (
    <BaseWidget id="schedules" title="Temple Schedules" onRemove={onRemove}>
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

export function ProgramsWidget({ onRemove }: { onRemove?: () => void }) {
  const { data: programs = [] } = useQuery<{ length: number }>({ queryKey: ["/api/programs"] });
  return (
    <BaseWidget id="programs" title="Educational Programs" onRemove={onRemove}>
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

export function ActivitiesWidget({ onRemove }: { onRemove?: () => void }) {
  const { data: activities = [] } = useQuery<{ length: number }>({ queryKey: ["/api/activities"] });
  return (
    <BaseWidget id="activities" title="Social Activities" onRemove={onRemove}>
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

export function NotificationsWidget({ onRemove }: { onRemove?: () => void }) {
  const { data: notifications = [] } = useQuery<{ length: number }>({ queryKey: ["/api/notifications"] });
  return (
    <BaseWidget id="notifications" title="Recent Notifications" onRemove={onRemove}>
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

export function DonationsWidget({ onRemove }: { onRemove?: () => void }) {
  const { data: donations = [] } = useQuery<{ length: number }>({ queryKey: ["/api/donations"] });
  return (
    <BaseWidget id="donations" title="Recent Donations" onRemove={onRemove}>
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

// Example of how to create a custom widget
export function SevaItemsWidget({ onRemove }: { onRemove?: () => void }) {
  const { data: sevaItems = [] } = useQuery<{ length: number }>({ queryKey: ["/api/seva-items"] });
  return (
    <BaseWidget id="seva-items" title="Seva Items" onRemove={onRemove}>
      <div>
        <div className="text-2xl font-bold">{sevaItems.length}</div>
        <p className="text-xs text-muted-foreground">Active seva items</p>
        <Button variant="link" asChild className="p-0 h-auto mt-2">
          <Link href="/admin/seva-items">Manage seva items →</Link>
        </Button>
      </div>
    </BaseWidget>
  );
}

export function CustomStatsWidget({ onRemove }: { onRemove?: () => void }) {
  return (
    <BaseWidget id="custom-stats" title="Custom Statistics" onRemove={onRemove}>
      <div className="space-y-4">
        <div>
          <h3 className="font-medium">Your Custom Stats</h3>
          <p className="text-sm text-muted-foreground">Add your own statistics here</p>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="border rounded p-2">
            <div className="text-lg font-bold">123</div>
            <div className="text-xs text-muted-foreground">Metric 1</div>
          </div>
          <div className="border rounded p-2">
            <div className="text-lg font-bold">456</div>
            <div className="text-xs text-muted-foreground">Metric 2</div>
          </div>
        </div>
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
  "seva-items": {
    id: "seva-items",
    title: "Seva Items",
    icon: Package,
    component: SevaItemsWidget,
  },
  "custom-stats": {
    id: "custom-stats", 
    title: "Custom Statistics",
    icon: FileText,
    component: CustomStatsWidget,
  }
} as const;

export type WidgetType = keyof typeof AVAILABLE_WIDGETS;