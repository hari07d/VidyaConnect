import { useEffect } from "react";
import DialogNotificationCenter from "@/components/notifications/DialogNotificationCenter";

export default function NotificationsPage() {
  // This is a dedicated page that uses the DialogNotificationCenter component directly
  useEffect(() => {
    // Set page title
    document.title = "Notifications | Poornaprajna Vidyapeetha";
  }, []);

  return (
    <div className="container mx-auto py-8">
      <div className="max-w-lg mx-auto">
        <h1 className="text-2xl font-bold mb-6 text-center">Notification Center</h1>
        <DialogNotificationCenter isAdmin={false} />
      </div>
    </div>
  );
}