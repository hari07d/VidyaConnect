import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Notification } from "@shared/schema";
import { queryClient } from "@/lib/queryClient";
import { Loader2, BellPlus, CheckCircle } from "lucide-react";
import TranslatedText from "@/components/TranslatedText";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export default function QuickNotificationCreator() {
  const { toast } = useToast();
  const [isCreating, setIsCreating] = useState(false);
  const [success, setSuccess] = useState(false);

  const createQuickNotification = async () => {
    setIsCreating(true);
    setSuccess(false);
    
    try {
      console.log("Attempting to create a quick notification using emergency endpoint...");
      const response = await fetch("/api/easy-notification-create");
      console.log("Response status:", response.status);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error("Error response:", errorText);
        throw new Error(`Failed to create notification: ${errorText}`);
      }
      
      const data = await response.json();
      console.log("Success response from emergency endpoint:", data);
      
      if (!data.success) {
        throw new Error("Emergency notification creation failed: " + data.message);
      }
      
      // Force refetch all notification data to refresh both admin and user interfaces
      await queryClient.invalidateQueries({ queryKey: ["/api/notifications"] });
      await queryClient.refetchQueries({ queryKey: ["/api/notifications"] });
      
      // Display detailed success message with notification info
      toast({
        title: "Emergency Notification Created!",
        description: `Successfully created: "${data.notification.title}"`,
      });
      
      // Show success indicator briefly
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
      
    } catch (error) {
      console.error("Error creating emergency notification:", error);
      toast({
        title: "Emergency Creation Failed",
        description: error instanceof Error ? error.message : "Failed to create notification",
        variant: "destructive",
      });
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button 
            onClick={createQuickNotification}
            disabled={isCreating}
            className={success 
              ? "bg-green-600 hover:bg-green-700 text-white" 
              : "bg-orange-600 hover:bg-orange-700 text-white"
            }
          >
            {isCreating ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : success ? (
              <CheckCircle className="mr-2 h-4 w-4" />
            ) : (
              <BellPlus className="mr-2 h-4 w-4" />
            )}
            <TranslatedText 
              textKey="admin.notifications.quickCreate" 
              defaultText={success ? "Notification Created!" : "Quick Create"} 
            />
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>Creates a pre-filled temple announcement instantly</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}