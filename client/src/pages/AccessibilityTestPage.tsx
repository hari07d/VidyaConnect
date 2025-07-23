import React from "react";
import AccessibilityTest from "@/components/AccessibilityTest";

export default function AccessibilityTestPage() {
  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight">Accessibility Testing</h1>
          <p className="text-muted-foreground mt-2">
            Test and verify accessibility features of the language selector
          </p>
        </div>
        <AccessibilityTest />
      </div>
    </div>
  );
}