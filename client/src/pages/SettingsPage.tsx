import { useEffect } from "react";
import CombinedSettings from "@/components/CombinedSettings";

export default function SettingsPage() {
  // This is a dedicated page that uses the CombinedSettings component directly
  useEffect(() => {
    // Set page title
    document.title = "Settings | Poornaprajna Vidyapeetha";
  }, []);

  return (
    <div className="container mx-auto py-8">
      <div className="max-w-lg mx-auto">
        <h1 className="text-2xl font-bold mb-6 text-center">Settings</h1>
        <CombinedSettings />
      </div>
    </div>
  );
}