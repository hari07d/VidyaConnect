import { useState } from "react";
import { useAccessibility } from "@/contexts/AccessibilityContext";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { 
  Eye, 
  Type, 
  Monitor, 
  Glasses, 
  ScreenShare, 
  MousePointer,
  Keyboard,
  ExternalLink
} from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function AccessibilityPanel() {
  const [open, setOpen] = useState(false);
  const {
    highContrast,
    screenReaderOptimized,
    toggleHighContrast,
    toggleScreenReaderOptimized,
    fontSize,
    setFontSize,
  } = useAccessibility();

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="rounded-full bg-orange-100 border-orange-300 text-orange-700 hover:bg-orange-200 hover:text-orange-800"
          aria-label="Accessibility settings"
          title="Accessibility settings"
        >
          <Glasses className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-xl flex items-center gap-2">
            <Glasses className="h-5 w-5" />
            Accessibility Settings
          </DialogTitle>
          <DialogDescription>
            Customize your experience to make our temple website more accessible for your needs.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          {/* Main options */}
          <div>
            <h3 className="text-sm font-medium text-muted-foreground mb-3">DISPLAY OPTIONS</h3>
            
            {/* High Contrast Mode */}
            <div className="flex items-center justify-between space-x-2 bg-muted/40 p-3 rounded-lg mb-3">
              <div className="flex flex-col space-y-1">
                <Label htmlFor="high-contrast" className="font-medium">
                  <span className="flex items-center gap-2">
                    <Monitor className="h-4 w-4" />
                    High Contrast Mode
                  </span>
                </Label>
                <p className="text-sm text-muted-foreground">
                  Enhances visual contrast for better readability. Makes text easier to distinguish from backgrounds.
                </p>
              </div>
              <Switch
                id="high-contrast"
                checked={highContrast}
                onCheckedChange={toggleHighContrast}
                aria-label="Toggle high contrast mode"
              />
            </div>

            {/* Screen Reader Optimization */}
            <div className="flex items-center justify-between space-x-2 bg-muted/40 p-3 rounded-lg mb-3">
              <div className="flex flex-col space-y-1">
                <Label htmlFor="screen-reader" className="font-medium">
                  <span className="flex items-center gap-2">
                    <ScreenShare className="h-4 w-4" />
                    Screen Reader Optimized
                  </span>
                </Label>
                <p className="text-sm text-muted-foreground">
                  Improves compatibility with screen readers by enhancing semantic structure and focus indicators.
                </p>
              </div>
              <Switch
                id="screen-reader"
                checked={screenReaderOptimized}
                onCheckedChange={toggleScreenReaderOptimized}
                aria-label="Toggle screen reader optimization"
              />
            </div>

            {/* Font Size */}
            <div className="bg-muted/40 p-3 rounded-lg">
              <Label className="font-medium">
                <span className="flex items-center gap-2 mb-2">
                  <Type className="h-4 w-4" />
                  Font Size
                </span>
              </Label>
              <p className="text-sm text-muted-foreground mb-3">
                Adjust the text size across the entire website to make content easier to read.
              </p>
              <RadioGroup
                value={fontSize}
                onValueChange={(value) => setFontSize(value as "default" | "large" | "x-large")}
                className="flex flex-wrap gap-2"
              >
                <div className="flex-1 flex items-center justify-center bg-background p-2 rounded border border-input">
                  <RadioGroupItem value="default" id="default" className="sr-only" />
                  <Label htmlFor="default" className="flex flex-col items-center cursor-pointer w-full">
                    <span className="text-sm">Default</span>
                    <span className="text-xs text-muted-foreground">A</span>
                  </Label>
                </div>
                <div className="flex-1 flex items-center justify-center bg-background p-2 rounded border border-input">
                  <RadioGroupItem value="large" id="large" className="sr-only" />
                  <Label htmlFor="large" className="flex flex-col items-center cursor-pointer w-full">
                    <span className="text-sm">Large</span>
                    <span className="text-sm text-muted-foreground">A</span>
                  </Label>
                </div>
                <div className="flex-1 flex items-center justify-center bg-background p-2 rounded border border-input">
                  <RadioGroupItem value="x-large" id="x-large" className="sr-only" />
                  <Label htmlFor="x-large" className="flex flex-col items-center cursor-pointer w-full">
                    <span className="text-sm">Extra Large</span>
                    <span className="text-base text-muted-foreground">A</span>
                  </Label>
                </div>
              </RadioGroup>
            </div>
          </div>
          
          <Separator />
          
          {/* Accessibility Help */}
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="keyboard">
              <AccordionTrigger className="text-sm font-medium">
                <span className="flex items-center gap-2">
                  <Keyboard className="h-4 w-4" />
                  Keyboard Navigation Tips
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <ul className="text-sm text-muted-foreground space-y-2 ml-6 list-disc">
                  <li>Press <kbd className="px-1 py-0.5 bg-muted rounded border">Tab</kbd> to navigate between interactive elements</li>
                  <li>Press <kbd className="px-1 py-0.5 bg-muted rounded border">Enter</kbd> or <kbd className="px-1 py-0.5 bg-muted rounded border">Space</kbd> to activate buttons and links</li>
                  <li>Press <kbd className="px-1 py-0.5 bg-muted rounded border">Esc</kbd> to close dialogs and menus</li>
                </ul>
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="screen-readers">
              <AccordionTrigger className="text-sm font-medium">
                <span className="flex items-center gap-2">
                  <ScreenShare className="h-4 w-4" />
                  Screen Reader Information
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-sm text-muted-foreground mb-2">
                  This website is optimized for screen readers. Toggle Screen Reader Optimized mode for enhanced support:
                </p>
                <ul className="text-sm text-muted-foreground space-y-2 ml-6 list-disc">
                  <li>All images have descriptive alt text</li>
                  <li>Landmark regions are properly labeled</li>
                  <li>Form controls have associated labels</li>
                  <li>Focus indicators are clearly visible</li>
                </ul>
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="more-help">
              <AccordionTrigger className="text-sm font-medium">
                <span className="flex items-center gap-2">
                  <MousePointer className="h-4 w-4" />
                  Additional Accessibility Features
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-sm text-muted-foreground mb-2">
                  We're committed to making our temple website accessible to everyone. Some additional features include:
                </p>
                <ul className="text-sm text-muted-foreground space-y-2 ml-6 list-disc">
                  <li>Multilingual support with translations in six languages</li>
                  <li>Audio descriptions for important temple events</li>
                  <li>Alternative text for all meaningful images</li>
                  <li>Responsive design that works on all devices</li>
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
        
        <DialogFooter className="flex flex-col sm:flex-row gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => setOpen(false)}
            className="flex-1"
          >
            Close
          </Button>
          <Button 
            variant="secondary" 
            size="sm"
            className="flex-1 gap-1"
            asChild
          >
            <a 
              href="/contact"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Request Assistance</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}