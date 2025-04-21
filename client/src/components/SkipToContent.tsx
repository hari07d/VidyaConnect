import React from "react";

export function SkipToContent() {
  return (
    <a 
      href="#main-content" 
      className="skip-to-content absolute left-0 -top-10 bg-primary text-primary-foreground px-4 py-2 z-50 transition-all focus:top-0 focus:outline-none"
      aria-label="Skip to main content"
    >
      Skip to main content
    </a>
  );
}