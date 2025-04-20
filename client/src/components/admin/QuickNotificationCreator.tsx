import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Notification } from "@shared/schema";
import { queryClient } from "@/lib/queryClient";
import { Loader2, BellPlus } from "lucide-react";
import TranslatedText from "@/components/TranslatedText";

export default function QuickNotificationCreator() {
  const { toast } = useToast();
  const [isCreating, setIsCreating] = useState(false);

  const createQuickNotification = async () => {
    setIsCreating(true);
    try {
      const response = await fetch("/api/easy-notification-create");
      
      if (!response.ok) {
        throw new Error("Failed to create notification");
      }
      
      const data = await response.json();
      
      // Invalidate notification queries to refresh lists
      queryClient.invalidateQueries({ queryKey: ["/api/notifications"] });
      
      toast({
        title: "Success!",
        description: "Notification created successfully",
      });
      
      console.log("Created notification:", data.notification);
    } catch (error) {
      console.error("Error creating notification:", error);
      toast({
        title: "Error",
        description: "Failed to create notification",
        variant: "destructive",
      });
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <Button 
      onClick={createQuickNotification}
      disabled={isCreating}
      className="bg-orange-600 hover:bg-orange-700 text-white"
    >
      {isCreating ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <BellPlus className="mr-2 h-4 w-4" />
      )}
      <TranslatedText 
        textKey="admin.notifications.quickCreate" 
        defaultText="Quick Create Notification" 
      />
    </Button>
  );
}