import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { AlertCircle, CheckCircle2, XCircle } from "lucide-react";

const troubleshootingSteps = [
  {
    id: "caps-lock",
    title: "Check Caps Lock",
    content: "Make sure Caps Lock is not enabled when typing your password.",
    icon: AlertCircle,
  },
  {
    id: "credentials",
    title: "Verify Your Credentials",
    content: "Double-check your username and password. Remember that both are case-sensitive.",
    icon: CheckCircle2,
  },
  {
    id: "clear-cache",
    title: "Clear Browser Cache",
    content: "Try clearing your browser's cache and cookies, then attempt to log in again.",
    icon: XCircle,
  },
  {
    id: "contact-admin",
    title: "Contact Administrator",
    content: "If you're still unable to log in, please contact the temple administrator at admin@poornaprajna.org for assistance.",
    icon: AlertCircle,
  },
];

interface LoginErrorGuideProps {
  open: boolean;
  onClose: () => void;
  error?: string;
}

export default function LoginErrorGuide({ open, onClose, error }: LoginErrorGuideProps) {
  const [expandedItem, setExpandedItem] = useState<string | undefined>();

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
              "Having trouble logging in? Follow these steps to resolve common issues."
            )}
          </DialogDescription>
        </DialogHeader>

        <Accordion
          type="single"
          value={expandedItem}
          onValueChange={setExpandedItem}
          className="w-full"
        >
          {troubleshootingSteps.map((step) => (
            <AccordionItem key={step.id} value={step.id}>
              <AccordionTrigger className="flex items-center gap-2">
                <step.icon className="h-4 w-4" />
                <span>{step.title}</span>
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground">{step.content}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="flex justify-end mt-4">
          <Button variant="outline" onClick={onClose}>
            Close Guide
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}