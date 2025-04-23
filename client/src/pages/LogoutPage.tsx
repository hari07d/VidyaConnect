import { useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import TranslatedText from "@/components/TranslatedText";
import { LogOut } from "lucide-react";

export default function LogoutPage() {
  const [_, setLocation] = useLocation();
  
  useEffect(() => {
    // Set page title
    document.title = "Logout | Poornaprajna Vidyapeetha";
  }, []);

  const handleLogout = () => {
    // For now, this just redirects to home
    // In a real implementation, this would call an API to invalidate the session
    setLocation("/");
  };

  const handleCancel = () => {
    setLocation("/");
  };

  return (
    <div className="container mx-auto py-12 flex justify-center">
      <div 
        className="w-full max-w-md bg-card rounded-lg shadow-lg overflow-hidden"
        style={{
          backgroundImage: 'url("/images/temple-pattern-bg.svg")',
          backgroundSize: '200px',
          backgroundRepeat: 'repeat',
          opacity: 0.95,
        }}
      >
        <div className="relative p-6 bg-background/95 backdrop-blur-sm">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-orange-500 to-orange-600"></div>
          
          <CardHeader className="p-0 mb-6">
            <div className="flex items-center justify-center mb-4">
              <div className="h-12 w-12 rounded-full bg-red-100 flex items-center justify-center">
                <LogOut className="h-7 w-7 text-red-600" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold text-center">
              <TranslatedText textKey="logout.title" defaultText="Logout" />
            </CardTitle>
            <CardDescription className="text-center mt-2">
              <TranslatedText 
                textKey="logout.confirmationMessage" 
                defaultText="Are you sure you want to logout?" 
              />
            </CardDescription>
          </CardHeader>
          
          <CardContent className="p-0 space-y-4">
            <Button 
              variant="destructive" 
              onClick={handleLogout}
              className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700"
            >
              <TranslatedText textKey="logout.confirmButton" defaultText="Yes, Logout" />
            </Button>
            <Button 
              variant="outline" 
              onClick={handleCancel}
              className="w-full border-2 hover:bg-muted/50"
            >
              <TranslatedText textKey="logout.cancelButton" defaultText="Cancel" />
            </Button>
          </CardContent>
        </div>
      </div>
    </div>
  );
}