import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";

interface LoginErrorGuideProps {
  open: boolean;
  onClose: () => void;
  error?: string;
}

export default function LoginErrorGuide({ open, onClose, error }: LoginErrorGuideProps) {
  console.log("LoginErrorGuide rendered with:", { open, error }); // Debug log

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-destructive flex items-center gap-2">
            <AlertCircle className="h-5 w-5" />
            Login Error Recovery Guide
          </DialogTitle>
          <DialogDescription>
            {error ? (
              <p className="text-destructive mb-2">{error}</p>
            ) : (
              "Having trouble logging in? Here's what you can try:"
            )}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <h3 className="font-medium">Common Solutions:</h3>
            <ul className="list-disc pl-4 space-y-2 text-muted-foreground">
              <li>Check if Caps Lock is enabled</li>
              <li>Verify your username and password</li>
              <li>Clear your browser cache</li>
              <li>Try logging in with a different browser</li>
            </ul>
          </div>

          <Button variant="outline" onClick={onClose} className="w-full">
            Close Guide
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}