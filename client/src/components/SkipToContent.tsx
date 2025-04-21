import React from "react";

export function SkipToContent() {
  return (
    <a 
      href="#main-content" 
      className="skip-to-content absolute left-2 -top-14 bg-orange-600 text-white font-bold px-4 py-3 z-50 transition-all focus:top-2 focus:outline-none rounded shadow-md"
      aria-label="Skip to main content"
    >
      Skip to main content
    </a>
  );
}