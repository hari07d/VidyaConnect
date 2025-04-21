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
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
  SheetFooter
} from "@/components/ui/sheet";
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
        return "bg-blue-50 border-blue-200";
      case "seva_booking":
        return "bg-green-50 border-green-200";
      case "announcement":
        return "bg-purple-50 border-purple-200";
      case "alert":
        return "bg-red-50 border-red-200";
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
    <form onSubmit={handleSubmit} className="space-y-4 py-4">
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

export default function NotificationCenter({ isAdmin = false }) {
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
            <TranslatedText textKey="notifications.title" defaultText="Notification Center" />
          </SheetTitle>
          <SheetDescription>
            <TranslatedText
              textKey="notifications.description"
              defaultText="Updates from the temple and your activities"
            />
          </SheetDescription>
        </SheetHeader>
        
        {isAdmin ? (
          <Tabs defaultValue="view" value={activeTab} onValueChange={setActiveTab} className="mt-4">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="view">
                <Bell className="h-4 w-4 mr-2" />
                View Notifications
              </TabsTrigger>
              <TabsTrigger value="create">
                <PlusCircle className="h-4 w-4 mr-2" />
                Create New
              </TabsTrigger>
            </TabsList>
            <TabsContent value="view" className="mt-4">
              <ScrollArea className="h-[calc(100vh-16rem)] mt-4">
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
            </TabsContent>
            <TabsContent value="create">
              <QuickNotifyForm />
            </TabsContent>
          </Tabs>
        ) : (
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
        )}
        
        <SheetFooter className="mt-4">
          <SheetClose asChild>
            <Button variant="outline">
              <TranslatedText
                textKey="notifications.close"
                defaultText="Close"
              />
            </Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}