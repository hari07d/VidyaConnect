import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GripVertical, Settings, X } from "lucide-react";
import { CSS } from "@dnd-kit/utilities";
import { useSortable } from "@dnd-kit/sortable";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { useEffect, useState } from "react";

export interface BaseWidgetProps {
  id: string;
  title: string;
  onRemove?: () => void;
  children: React.ReactNode;
}

type WidgetSize = "sm" | "md" | "lg";
type RefreshInterval = "none" | "30s" | "1m" | "5m" | "15m";

interface WidgetPreferences {
  size: WidgetSize;
  refreshInterval: RefreshInterval;
}

export function BaseWidget({ id, title, onRemove, children }: BaseWidgetProps) {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [preferences, setPreferences] = useState<WidgetPreferences>(() => {
    const saved = localStorage.getItem(`widget-${id}`);
    return saved ? JSON.parse(saved) : { size: "md", refreshInterval: "none" };
  });

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  useEffect(() => {
    localStorage.setItem(`widget-${id}`, JSON.stringify(preferences));
  }, [id, preferences]);

  useEffect(() => {
    if (preferences.refreshInterval === "none") return;

    const interval = setInterval(() => {
      // Trigger a re-fetch of the widget's data
      // This will be implemented by individual widgets
    }, getRefreshMs(preferences.refreshInterval));

    return () => clearInterval(interval);
  }, [preferences.refreshInterval]);

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const getSizeClass = (size: WidgetSize): string => {
    switch (size) {
      case "sm": return "col-span-1";
      case "lg": return "col-span-3";
      default: return "col-span-2";
    }
  };

  const getRefreshMs = (interval: RefreshInterval): number => {
    switch (interval) {
      case "30s": return 30 * 1000;
      case "1m": return 60 * 1000;
      case "5m": return 5 * 60 * 1000;
      case "15m": return 15 * 60 * 1000;
      default: return 0;
    }
  };

  return (
    <>
      <Card
        ref={setNodeRef}
        style={style}
        className={`relative ${getSizeClass(preferences.size)}`}
      >
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <div className="flex items-center gap-2">
            <button
              className="cursor-grab touch-none"
              {...attributes}
              {...listeners}
            >
              <GripVertical className="h-4 w-4 text-muted-foreground" />
            </button>
            <CardTitle className="text-sm font-medium">{title}</CardTitle>
          </div>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6"
              onClick={() => setIsSettingsOpen(true)}
            >
              <Settings className="h-4 w-4" />
            </Button>
            {onRemove && (
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6"
                onClick={onRemove}
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>{children}</CardContent>
      </Card>

      <Dialog open={isSettingsOpen} onOpenChange={setIsSettingsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Widget Settings</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label>Widget Size</Label>
              <Select
                value={preferences.size}
                onValueChange={(value: WidgetSize) =>
                  setPreferences(prev => ({ ...prev, size: value }))
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sm">Small</SelectItem>
                  <SelectItem value="md">Medium</SelectItem>
                  <SelectItem value="lg">Large</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Auto Refresh</Label>
              <Select
                value={preferences.refreshInterval}
                onValueChange={(value: RefreshInterval) =>
                  setPreferences(prev => ({ ...prev, refreshInterval: value }))
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">Never</SelectItem>
                  <SelectItem value="30s">Every 30 seconds</SelectItem>
                  <SelectItem value="1m">Every minute</SelectItem>
                  <SelectItem value="5m">Every 5 minutes</SelectItem>
                  <SelectItem value="15m">Every 15 minutes</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}