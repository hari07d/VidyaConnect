import React from "react";
import { Helmet } from "react-helmet";
import CombinedSettings from "@/components/CombinedSettings";

export default function SettingsPage() {
  return (
    <div className="container mx-auto py-8">
      <Helmet>
        <title>Settings</title>
      </Helmet>
      
      {/* This page is now replaced by CombinedSettings dialog component */}
      <div className="flex flex-col items-center justify-center min-h-[50vh]">
        <p className="text-lg text-muted-foreground mb-6">
          This page has been integrated into a dialog component for better user experience.
          Please use the settings button in the navigation bar.
        </p>
        
        {/* Include the dialog component, opened by default */}
        <CombinedSettings />
        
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