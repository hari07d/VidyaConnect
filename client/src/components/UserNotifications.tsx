import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Bell, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Notification } from "@shared/schema";
import TranslatedText from "@/components/TranslatedText";
import { format } from "date-fns";

interface NotificationItemProps {
  notification: Notification;
  onDismiss: (id: number) => void;
}

function NotificationItem({ notification, onDismiss }: NotificationItemProps) {
  // Determine notification color based on type
  const getColorClass = () => {
    switch (notification.type) {
      case "event":
        return "bg-blue-50 border-blue-200";
      case "seva_booking":
        return "bg-green-50 border-green-200";
      case "announcement":
        return "bg-purple-50 border-purple-200";
      default:
        return "bg-gray-50 border-gray-200";
    }
  };

  // Format date
  const formatDate = (date: Date | string | null) => {
    if (!date) return "";
    return format(new Date(date), "MMM dd, yyyy");
  };

  return (
    <div className={`border rounded-md p-4 my-2 ${getColorClass()} relative`}>
      <Button
        variant="ghost"
        size="sm"
        className="absolute top-2 right-2 h-6 w-6 p-0"
        onClick={() => onDismiss(notification.id)}
      >
        <X className="h-4 w-4" />
      </Button>
      
      <h3 className="font-semibold text-lg pr-6">{notification.title}</h3>
      <p className="mt-2 text-sm text-gray-700">{notification.message}</p>
      
      <div className="mt-4 flex justify-between items-center text-xs text-gray-500">
        <Badge variant="outline">{notification.type}</Badge>
        <span>{formatDate(notification.validFrom)}</span>
      </div>
    </div>
  );
}

export default function UserNotifications() {
  // State for dismissed notification IDs (stored in localStorage)
  const [dismissedIds, setDismissedIds] = useState<number[]>(() => {
    const saved = localStorage.getItem("dismissedNotifications");
    return saved ? JSON.parse(saved) : [];
  });

  // Fetch notifications with logging
  const { data: notifications = [], isLoading, isError, error } = useQuery<Notification[]>({
    queryKey: ["/api/notifications"],
    refetchInterval: 5 * 60 * 1000, // Refetch every 5 minutes
  });

  // Log notification data for debugging
  useEffect(() => {
    console.log("Notifications from API:", notifications);
    console.log("isLoading:", isLoading);
    console.log("isError:", isError);
    if (isError) console.error("Query error:", error);
  }, [notifications, isLoading, isError, error]);

  // Filter out dismissed notifications and sort by date (newest first)
  const activeNotifications = notifications
    .filter((n) => !dismissedIds.includes(n.id) && n.status === "active")
    .sort((a, b) => {
      const dateA = new Date(a.validFrom).getTime();
      const dateB = new Date(b.validFrom).getTime();
      return dateB - dateA;
    });

  // Handle notification dismissal
  const handleDismiss = (id: number) => {
    const newDismissedIds = [...dismissedIds, id];
    setDismissedIds(newDismissedIds);
    localStorage.setItem("dismissedNotifications", JSON.stringify(newDismissedIds));
  };

  // Store dismissed IDs in localStorage
  useEffect(() => {
    localStorage.setItem("dismissedNotifications", JSON.stringify(dismissedIds));
  }, [dismissedIds]);

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="sm" className="relative">
          <Bell className="h-5 w-5" />
          {activeNotifications.length > 0 && (
            <Badge
              variant="destructive"
              className="absolute -top-2 -right-2 px-1.5 py-0.5 min-w-[1.25rem] h-5"
            >
              {activeNotifications.length}
            </Badge>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent className="w-[400px] sm:w-[540px]">
        <SheetHeader>
          <SheetTitle>
            <TranslatedText textKey="notifications.title" defaultText="Notifications" />
          </SheetTitle>
          <SheetDescription>
            <TranslatedText
              textKey="notifications.description"
              defaultText="Updates from the temple and your activities"
            />
          </SheetDescription>
        </SheetHeader>
        
        <ScrollArea className="h-[calc(100vh-10rem)] mt-6">
          {activeNotifications.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <TranslatedText
                textKey="notifications.empty"
                defaultText="No new notifications"
              />
            </div>
          ) : (
            activeNotifications.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
                onDismiss={handleDismiss}
              />
            ))
          )}
        </ScrollArea>
        
        <div className="mt-4 text-center">
          <SheetClose asChild>
            <Button variant="outline">
              <TranslatedText
                textKey="notifications.close"
                defaultText="Close"
              />
            </Button>
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
}