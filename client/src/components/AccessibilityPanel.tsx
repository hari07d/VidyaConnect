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
} from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Eye, Type, Monitor } from "lucide-react";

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
          className="rounded-full"
          aria-label="Accessibility settings"
        >
          <Eye className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Accessibility Settings</DialogTitle>
          <DialogDescription>
            Customize your experience to improve accessibility.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-6 py-4">
          <div className="flex items-center justify-between space-x-2">
            <div className="flex flex-col space-y-1">
              <Label htmlFor="high-contrast" className="font-medium">
                <span className="flex items-center gap-2">
                  <Monitor className="h-4 w-4" />
                  High Contrast Mode
                </span>
              </Label>
              <p className="text-sm text-muted-foreground">
                Enhances visual contrast for better readability
              </p>
            </div>
            <Switch
              id="high-contrast"
              checked={highContrast}
              onCheckedChange={toggleHighContrast}
              aria-label="Toggle high contrast mode"
            />
          </div>

          <div className="flex items-center justify-between space-x-2">
            <div className="flex flex-col space-y-1">
              <Label htmlFor="screen-reader" className="font-medium">
                <span className="flex items-center gap-2">
                  <Eye className="h-4 w-4" />
                  Screen Reader Optimized
                </span>
              </Label>
              <p className="text-sm text-muted-foreground">
                Improves compatibility with screen readers
              </p>
            </div>
            <Switch
              id="screen-reader"
              checked={screenReaderOptimized}
              onCheckedChange={toggleScreenReaderOptimized}
              aria-label="Toggle screen reader optimization"
            />
          </div>

          <div className="space-y-3">
            <Label className="font-medium">
              <span className="flex items-center gap-2">
                <Type className="h-4 w-4" />
                Font Size
              </span>
            </Label>
            <RadioGroup
              value={fontSize}
              onValueChange={(value) => setFontSize(value as "default" | "large" | "x-large")}
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="default" id="default" />
                <Label htmlFor="default">Default</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="large" id="large" />
                <Label htmlFor="large">Large</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="x-large" id="x-large" />
                <Label htmlFor="x-large">Extra Large</Label>
              </div>
            </RadioGroup>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}