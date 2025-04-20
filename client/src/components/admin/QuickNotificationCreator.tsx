import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { 
  Bell, 
  AlertCircle,
  Calendar, 
  Megaphone,
  X,
  Check
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { apiRequest } from "@/lib/queryClient";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

export default function QuickNotificationCreator() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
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
      setOpen(false);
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
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button 
          variant="outline" 
          size="sm"
          className="ml-2 flex items-center gap-1 bg-orange-50 border-orange-200 text-orange-700 hover:bg-orange-100 hover:text-orange-800"
        >
          <Bell className="h-4 w-4" />
          <span>Quick Notify</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-4" align="end">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-lg">Quick Notification</h3>
            <Button variant="ghost" size="icon" onClick={() => setOpen(false)}>
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="space-y-2">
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
              <Textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Message text..."
                className="resize-none h-24"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground">
                Valid for (days)
              </label>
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
            
            <div className="pt-2">
              <Button 
                type="submit" 
                className="w-full bg-orange-500 hover:bg-orange-600 text-white"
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
            </div>
          </form>
        </div>
      </PopoverContent>
    </Popover>
  );
}