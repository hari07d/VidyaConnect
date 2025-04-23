import { useEffect } from "react";
import DialogNotificationCenter from "@/components/notifications/DialogNotificationCenter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import TranslatedText from "@/components/TranslatedText";
import { Bell } from "lucide-react";

export default function NotificationsPage() {
  // This is a dedicated page that uses the DialogNotificationCenter component directly
  useEffect(() => {
    // Set page title
    document.title = "Notifications | Poornaprajna Vidyapeetha";
  }, []);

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
              <DialogNotificationCenter isAdmin={false} />
            </div>
          </CardContent>
        </div>
      </div>
    </div>
  );
}