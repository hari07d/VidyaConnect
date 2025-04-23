import { useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import TranslatedText from "@/components/TranslatedText";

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
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-center">
            <TranslatedText textKey="logout.title" defaultText="Logout" />
          </CardTitle>
          <CardDescription className="text-center">
            <TranslatedText 
              textKey="logout.confirmationMessage" 
              defaultText="Are you sure you want to logout?" 
            />
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Button 
            variant="destructive" 
            onClick={handleLogout}
            className="w-full"
          >
            <TranslatedText textKey="logout.confirmButton" defaultText="Yes, Logout" />
          </Button>
          <Button 
            variant="outline" 
            onClick={handleCancel}
            className="w-full"
          >
            <TranslatedText textKey="logout.cancelButton" defaultText="Cancel" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}