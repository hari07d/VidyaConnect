import React from "react";
import LanguageSelector from "@/components/LanguageSelector";

export default function LanguagePage() {
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-2xl font-bold mb-4">Language Settings</h1>
      
      {/* This page is now replaced by LanguageSelector dialog component */}
      <div className="flex flex-col items-center justify-center min-h-[50vh]">
        <p className="text-lg text-muted-foreground mb-6">
          This page has been integrated into a dialog component for better user experience.
          Please use the language selector in the navigation bar.
        </p>
        
        {/* Include the dialog component, opened by default */}
        <LanguageSelector />
        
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