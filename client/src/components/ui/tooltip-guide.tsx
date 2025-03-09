import { useState, useEffect, createContext, useContext, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { X } from "lucide-react";

interface TooltipGuideContextType {
  showTooltips: boolean;
  dismissTooltip: (id: string) => void;
  resetTooltips: () => void;
}

const TooltipGuideContext = createContext<TooltipGuideContextType | undefined>(undefined);

const TOOLTIP_STORAGE_KEY = "tooltip-guide-dismissed";

export function TooltipGuideProvider({ children }: { children: ReactNode }) {
  const [dismissedTooltips, setDismissedTooltips] = useState<string[]>([]);
  const [showTooltips, setShowTooltips] = useState(true);

  useEffect(() => {
    // Check if user has previously dismissed tooltips
    const stored = localStorage.getItem(TOOLTIP_STORAGE_KEY);
    if (stored) {
      setDismissedTooltips(JSON.parse(stored));
    }
  }, []);

  const dismissTooltip = (id: string) => {
    const updated = [...dismissedTooltips, id];
    setDismissedTooltips(updated);
    localStorage.setItem(TOOLTIP_STORAGE_KEY, JSON.stringify(updated));
  };

  const resetTooltips = () => {
    setDismissedTooltips([]);
    localStorage.removeItem(TOOLTIP_STORAGE_KEY);
    setShowTooltips(true);
  };

  return (
    <TooltipGuideContext.Provider value={{ showTooltips, dismissTooltip, resetTooltips }}>
      {children}
    </TooltipGuideContext.Provider>
  );
}

export function useTooltipGuide() {
  const context = useContext(TooltipGuideContext);
  if (!context) {
    throw new Error("useTooltipGuide must be used within a TooltipGuideProvider");
  }
  return context;
}

interface GuidedTooltipProps {
  id: string;
  content: string;
  children: ReactNode;
  side?: "top" | "right" | "bottom" | "left";
}

export function GuidedTooltip({ id, content, children, side = "right" }: GuidedTooltipProps) {
  const { showTooltips, dismissTooltip } = useTooltipGuide();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (showTooltips) {
      const timer = setTimeout(() => setIsOpen(true), 500);
      return () => clearTimeout(timer);
    }
  }, [showTooltips]);

  return (
    <TooltipProvider>
      <Tooltip open={isOpen} onOpenChange={setIsOpen}>
        <TooltipTrigger asChild>
          {children}
        </TooltipTrigger>
        <TooltipContent side={side} className="flex items-center gap-2">
          <p>{content}</p>
          <Button
            variant="ghost"
            size="icon"
            className="h-4 w-4"
            onClick={() => {
              dismissTooltip(id);
              setIsOpen(false);
            }}
          >
            <X className="h-3 w-3" />
          </Button>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
