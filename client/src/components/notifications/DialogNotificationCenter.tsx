import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { 
  Bell, 
  AlertCircle,
  Calendar, 
  Megaphone,
  PlusCircle,
  X,
  Check
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger
} from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Notification } from "@shared/schema";
import TranslatedText from "@/components/TranslatedText";
import { format } from "date-fns";
import { apiRequest } from "@/lib/queryClient";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";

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

function QuickNotifyForm() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [type, setType] = useState("announcement");
  const [validDays, setValidDays] = useState(7);
  const [isCreating, setIsCreating] = useState(false);

  // Create notification mutation
  const createNotificationMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest("POST", "/api/super-create-notification", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/notifications"] });
      toast({
        title: "Notification created",
        description: "Your notification has been created and is now live.",
        variant: "default",
      });
      // Reset form
      setTitle("");
      setMessage("");
      setType("announcement");
      setValidDays(7);
      setIsCreating(false);
    },
    onError: (error) => {
      toast({
        title: "Failed to create notification",
        description: error.message,
        variant: "destructive",
      });
      setIsCreating(false);
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim() || !message.trim()) {
      toast({
        title: "Missing information",
        description: "Please provide both a title and message for the notification.",
        variant: "destructive",
      });
      return;
    }

    setIsCreating(true);
    
    const validFrom = new Date();
    const validUntil = new Date();
    validUntil.setDate(validUntil.getDate() + validDays);
    
    await createNotificationMutation.mutateAsync({
      title,
      message,
      type,
      validFrom,
      validUntil,
    });
  };

  const getTypeIcon = () => {
    switch(type) {
      case "announcement":
        return <Megaphone className="h-4 w-4" />;
      case "event":
        return <Calendar className="h-4 w-4" />;
      case "alert":
        return <AlertCircle className="h-4 w-4" />;
      default:
        return <Bell className="h-4 w-4" />;
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 py-3">
      <div className="space-y-2">
        <label className="text-sm font-medium">Notification Type</label>
        <Select value={type} onValueChange={setType}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="announcement">
              <div className="flex items-center gap-2">
                <Megaphone className="h-4 w-4" />
                <span>Announcement</span>
              </div>
            </SelectItem>
            <SelectItem value="event">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>Event</span>
              </div>
            </SelectItem>
            <SelectItem value="alert">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4" />
                <span>Alert</span>
              </div>
            </SelectItem>
            <SelectItem value="general">
              <div className="flex items-center gap-2">
                <Bell className="h-4 w-4" />
                <span>General</span>
              </div>
            </SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <div className="space-y-2">
        <label className="text-sm font-medium">Title</label>
        <div className="flex items-center gap-2">
          {getTypeIcon()}
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Notification title"
            className="flex-1"
          />
        </div>
      </div>
      
      <div className="space-y-2">
        <label className="text-sm font-medium">Message</label>
        <Textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Message text..."
          className="resize-none h-24"
        />
      </div>
      
      <div className="space-y-2">
        <label className="text-sm font-medium">Valid for (days)</label>
        <div className="flex gap-2">
          {[1, 3, 7, 14, 30].map((days) => (
            <Button
              key={days}
              type="button"
              variant={validDays === days ? "default" : "outline"}
              size="sm"
              className="flex-1"
              onClick={() => setValidDays(days)}
            >
              {days}
            </Button>
          ))}
        </div>
      </div>
      
      <Button 
        type="submit" 
        className="w-full bg-orange-500 hover:bg-orange-600 text-white mt-4"
        disabled={isCreating}
      >
        {isCreating ? (
          <span className="flex items-center gap-1">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
            Creating...
          </span>
        ) : (
          <span className="flex items-center gap-1">
            <Check className="h-4 w-4" />
            Create & Broadcast
          </span>
        )}
      </Button>
    </form>
  );
}

export default function DialogNotificationCenter({ isAdmin = false }) {
  const [open, setOpen] = useState(false);
  
  // State for dismissed notification IDs (stored in localStorage)
  const [dismissedIds, setDismissedIds] = useState<number[]>(() => {
    const saved = localStorage.getItem("dismissedNotifications");
    return saved ? JSON.parse(saved) : [];
  });

  const [activeTab, setActiveTab] = useState("view");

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
    <Dialog open={open} onOpenChange={setOpen}>
      {/* Hide the dialog trigger when used in the page-based approach */}
      {!isAdmin && typeof window !== 'undefined' && window.location.pathname === '/notifications' ? null : (
        <DialogTrigger asChild>
          <Button 
            variant="ghost" 
            size="sm" 
            className="relative group h-8 px-2"
            onClick={(e) => {
              e.preventDefault(); // Prevent navigation
            }}
          >
            <Bell className="h-5 w-5 group-hover:text-primary transition-colors" />
            {activeNotifications.length > 0 && (
              <Badge
                variant="destructive"
                className="absolute -top-2 -right-2 px-1.5 py-0.5 min-w-[1.25rem] h-5"
              >
                {activeNotifications.length}
              </Badge>
            )}
          </Button>
        </DialogTrigger>
      )}
      
      <DialogContent className="w-full max-w-md sm:max-w-lg md:max-w-xl overflow-hidden border-orange-300/40 dark:border-orange-700/40 bg-gradient-to-b from-orange-50 to-white dark:from-orange-950/40 dark:to-black/70">
        {/* Decorative pattern background */}
        <div className="absolute inset-0 overflow-hidden opacity-5 pointer-events-none">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <pattern id="bellPattern" patternUnits="userSpaceOnUse" width="50" height="50" patternTransform="rotate(45)">
              <path d="M25,10 Q20,20 15,25 L10,30 Q15,30 20,25 Q25,20 25,10" stroke="currentColor" strokeWidth="1" fill="none" />
              <circle cx="25" cy="8" r="2" fill="currentColor" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#bellPattern)" />
          </svg>
        </div>

        {/* Header with ornamental design */}
        <DialogHeader className="pb-3 relative">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-300 via-amber-400 to-orange-300"></div>
          <DialogTitle className="flex items-center gap-2 text-lg pt-3">
            <div className="p-2 bg-gradient-to-br from-orange-100 to-amber-200 dark:from-orange-800/50 dark:to-amber-700/40 rounded-full shadow-md">
              <Bell className="h-5 w-5 text-orange-700 dark:text-orange-300" /> 
            </div>
            <span className="text-orange-800 dark:text-orange-200 font-serif tracking-wide">
              <TranslatedText textKey="notifications.title" defaultText="Notification Center" />
            </span>
          </DialogTitle>
          <DialogDescription className="mt-2 text-sm opacity-80 text-orange-700 dark:text-orange-300">
            <TranslatedText 
              textKey="notifications.description" 
              defaultText="Updates from the temple and your activities" 
            />
          </DialogDescription>
          
          {/* Decorative divider */}
          <div className="mt-3 relative h-1 overflow-hidden rounded-full">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-200 via-amber-300 to-orange-200 dark:from-orange-800/40 dark:via-amber-700/50 dark:to-orange-800/40 animate-shimmer"></div>
          </div>
        </DialogHeader>
        
        {isAdmin ? (
          <Tabs defaultValue="view" value={activeTab} onValueChange={setActiveTab} className="mt-3">
            <TabsList className="grid w-full grid-cols-2 bg-orange-50/70 dark:bg-orange-950/30 border border-orange-200/50 dark:border-orange-800/30">
              <TabsTrigger 
                value="view"
                className="data-[state=active]:bg-white dark:data-[state=active]:bg-black/20"
              >
                <Bell className="h-4 w-4 mr-2" />
                View Notifications
              </TabsTrigger>
              <TabsTrigger 
                value="create"
                className="data-[state=active]:bg-white dark:data-[state=active]:bg-black/20"
              >
                <PlusCircle className="h-4 w-4 mr-2" />
                Create New
              </TabsTrigger>
            </TabsList>
            <TabsContent value="view" className="mt-3">
              <ScrollArea className="h-[350px] mt-2 pr-2 overflow-auto">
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
            </TabsContent>
            <TabsContent value="create" className="mt-3">
              <ScrollArea className="h-[350px] pr-2 overflow-auto">
                <QuickNotifyForm />
              </ScrollArea>
            </TabsContent>
          </Tabs>
        ) : (
          <ScrollArea className="h-[350px] mt-4 pr-2 overflow-auto">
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
        
        {/* Footer with ornamental design */}
        <DialogFooter className="mt-3 pt-3 flex items-center justify-between border-t border-orange-200/30 dark:border-orange-800/30 relative">
          {/* Decorative footer pattern */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-300 via-amber-400 to-orange-300"></div>
          
          <Button 
            variant="outline" 
            onClick={() => setOpen(false)}
            className="px-3 py-1.5 h-auto bg-gradient-to-b from-orange-50 to-amber-50 hover:from-orange-100 hover:to-amber-100 border-orange-200 dark:from-orange-950/40 dark:to-amber-950/30 dark:hover:from-orange-900/50 dark:hover:to-amber-900/40 dark:border-orange-700 text-orange-800 dark:text-orange-200"
          >
            <TranslatedText textKey="close" defaultText="Close" />
          </Button>
          
          <div className="text-xs text-muted-foreground italic">
            <TranslatedText 
              textKey="notifications.autoRefresh" 
              defaultText="Auto-refreshes every 5 minutes" 
            />
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}