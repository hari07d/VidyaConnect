import React from "react";
import { Helmet } from "react-helmet";
import DialogNotificationCenter from "@/components/notifications/DialogNotificationCenter";

export default function NotificationsPage() {
  return (
    <div className="container mx-auto py-8">
      <Helmet>
        <title>Notification Center</title>
      </Helmet>
      
      {/* This page is now replaced by DialogNotificationCenter dialog component */}
      <div className="flex flex-col items-center justify-center min-h-[50vh]">
        <p className="text-lg text-muted-foreground mb-6">
          This page has been integrated into a dialog component for better user experience.
          Please use the notifications center in the navigation bar.
        </p>
        
        {/* Include the dialog component, opened by default */}
        <DialogNotificationCenter isAdmin={true} />
        
        {/* Auto-redirect script */}
        <script dangerouslySetInnerHTML={{
          __html: `
            // Redirect back to the previous page or home
            setTimeout(() => {
              if (document.referrer && document.referrer.includes(window.location.host)) {
                window.location.href = document.referrer;
              } else {
                window.location.href = '/';
              }
            }, 100);
          `
        }} />
      </div>
    </div>
  );
}