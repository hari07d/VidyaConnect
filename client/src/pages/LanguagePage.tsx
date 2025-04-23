import { useEffect } from "react";
import LanguageSelector from "@/components/LanguageSelector";

export default function LanguagePage() {
  // This is a dedicated page that uses the LanguageSelector component directly
  useEffect(() => {
    // Set page title
    document.title = "Language Settings | Poornaprajna Vidyapeetha";
  }, []);

  return (
    <div className="container mx-auto py-8">
      <div className="max-w-lg mx-auto">
        <h1 className="text-2xl font-bold mb-6 text-center">Language Settings</h1>
        <LanguageSelector />
      </div>
    </div>
  );
}