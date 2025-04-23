import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import TranslatedText from "@/components/TranslatedText";
import { useQuery } from "@tanstack/react-query";
import { 
  Bell, 
  AlertCircle,
  Calendar, 
  Megaphone,
  Check, 
  X
} from "lucide-react";
import { Notification } from "@shared/schema";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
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
        return "bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800/40";
      case "seva_booking":
        return "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800/40";
      case "announcement":
        return "bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800/40";
      case "alert":
        return "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800/40";
      default:
        return "bg-gray-50 dark:bg-gray-900/20 border-gray-200 dark:border-gray-800/40";
    }
  };

  // Get icon based on notification type
  const getIcon = () => {
    switch (notification.type) {
      case "event":
        return <Calendar className="h-4 w-4 text-blue-600 dark:text-blue-400" />;
      case "seva_booking":
        return <Check className="h-4 w-4 text-green-600 dark:text-green-400" />;
      case "announcement":
        return <Megaphone className="h-4 w-4 text-purple-600 dark:text-purple-400" />;
      case "alert":
        return <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-400" />;
      default:
        return <Bell className="h-4 w-4 text-gray-600 dark:text-gray-400" />;
    }
  };

  // Format date
  const formatDate = (date: Date | string | null) => {
    if (!date) return "";
    return format(new Date(date), "MMM dd, yyyy");
  };

  return (
    <div className={`border rounded-lg p-4 my-2 ${getColorClass()} relative group hover:shadow-sm transition-all`}>
      <Button
        variant="ghost"
        size="sm"
        className="absolute top-2 right-2 h-6 w-6 p-0 opacity-70 hover:opacity-100"
        onClick={() => onDismiss(notification.id)}
      >
        <X className="h-4 w-4" />
      </Button>
      
      <div className="flex gap-3">
        <div className="p-2 rounded-full bg-white dark:bg-black/30 border border-gray-100 dark:border-gray-800">
          {getIcon()}
        </div>
        <div className="flex-1 pr-6">
          <h3 className="font-semibold text-lg">{notification.title}</h3>
          <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">{notification.message}</p>
          
          <div className="mt-3 flex justify-between items-center text-xs text-gray-500 dark:text-gray-400">
            <Badge variant="outline" className="capitalize">{notification.type.replace('_', ' ')}</Badge>
            <span>{formatDate(notification.validFrom)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function NotificationsPage() {
  // This is a dedicated page that uses the notification components directly
  useEffect(() => {
    // Set page title
    document.title = "Notifications | Poornaprajna Vidyapeetha";
  }, []);

  // State for dismissed notification IDs (stored in localStorage)
  const [dismissedIds, setDismissedIds] = useState<number[]>(() => {
    const saved = localStorage.getItem("dismissedNotifications");
    return saved ? JSON.parse(saved) : [];
  });

  // Fetch notifications
  const { data: notifications = [], isLoading, isError } = useQuery<Notification[]>({
    queryKey: ["/api/notifications"],
    refetchInterval: 5 * 60 * 1000, // Refetch every 5 minutes
  });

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

  return (
    <div className="container mx-auto py-8">
      <div 
        className="max-w-xl mx-auto bg-card rounded-lg shadow-lg overflow-hidden"
        style={{
          backgroundImage: 'url("/images/temple-pattern-bg.svg")',
          backgroundSize: '300px',
          backgroundRepeat: 'repeat',
          opacity: 0.95,
        }}
      >
        <div className="relative p-6 bg-background/95 backdrop-blur-sm">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-orange-500 to-orange-600"></div>
          
          <CardHeader className="p-0 mb-6">
            <div className="flex items-center justify-center mb-4">
              <div className="h-12 w-12 rounded-full bg-orange-100 flex items-center justify-center">
                <Bell className="h-7 w-7 text-orange-600" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold text-center">
              <TranslatedText textKey="notifications.title" defaultText="Notification Center" />
            </CardTitle>
            <CardDescription className="text-center mt-2">
              <TranslatedText 
                textKey="notifications.description" 
                defaultText="Stay updated with temple events, services and announcements"
              />
            </CardDescription>
          </CardHeader>
          
          <CardContent className="p-0">
            <div className="bg-muted/30 rounded-lg p-4">
              {isLoading ? (
                <div className="flex justify-center items-center py-8">
                  <div className="animate-spin h-6 w-6 border-2 border-orange-500 rounded-full border-t-transparent"></div>
                </div>
              ) : isError ? (
                <div className="text-center py-8 text-red-500">
                  <AlertCircle className="h-8 w-8 mx-auto mb-2" />
                  <p>There was an error loading notifications. Please try again later.</p>
                </div>
              ) : (
                <ScrollArea className="h-[400px] pr-2">
                  {activeNotifications.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-40 text-muted-foreground">
                      <Bell className="h-10 w-10 mb-2 opacity-20" />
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
              )}
            </div>
          </CardContent>
        </div>
      </div>
    </div>
  );
}