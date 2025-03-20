import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Calendar, Bookmark, Users, Sparkles, WandSparkles, Bell, Settings, Plus, FileText } from "lucide-react";
import type { Schedule, Program, Activity } from "@shared/schema";
import { useState, useEffect } from "react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import AnimatedWelcome from "@/components/admin/AnimatedWelcome";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  DndContext,
  DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  rectSortingStrategy,
} from "@dnd-kit/sortable";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PerformanceDashboard } from "@/components/admin/widgets/PerformanceDashboard";

type ContentType = "schedules" | "programs" | "activities";

const DEFAULT_WIDGETS: WidgetType[] = ["schedules", "programs", "activities"];

export const AVAILABLE_WIDGETS = {
  schedules: {
    id: "schedules",
    title: "Schedules",
    icon: Calendar,
    component: () => <div>Schedules Component</div>,
  },
  programs: {
    id: "programs",
    title: "Programs",
    icon: Bookmark,
    component: () => <div>Programs Component</div>,
  },
  activities: {
    id: "activities",
    title: "Activities",
    icon: Users,
    component: () => <div>Activities Component</div>,
  },
  performance: {
    id: "performance",
    title: "Performance Metrics",
    icon: FileText,
    component: PerformanceDashboard,
  },
};

export default function AdminDashboard() {
  const { toast } = useToast();
  const [generating, setGenerating] = useState(false);
  const [contentType, setContentType] = useState<ContentType>("activities");
  const [activeWidgets, setActiveWidgets] = useState<WidgetType[]>(() => {
    const saved = localStorage.getItem('dashboard-widgets');
    return saved ? JSON.parse(saved) : DEFAULT_WIDGETS;
  });
  const [isAddWidgetOpen, setIsAddWidgetOpen] = useState(false);

  // Save active widgets to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('dashboard-widgets', JSON.stringify(activeWidgets));
  }, [activeWidgets]);

  const { data: schedules = [] } = useQuery<Schedule[]>({
    queryKey: ["/api/schedules"],
  });

  const { data: programs = [] } = useQuery<Program[]>({
    queryKey: ["/api/programs"],
  });

  const { data: activities = [] } = useQuery<Activity[]>({
    queryKey: ["/api/activities"],
  });

  const generateContentSuggestions = async () => {
    setGenerating(true);
    try {
      const res = await apiRequest("POST", "/api/admin/suggestions", {
        type: contentType
      });
      const data = await res.json();

      if (!data.suggestions || !data.suggestions.length) {
        throw new Error("No suggestions received");
      }

      toast({
        title: "✨ Content Suggestions Ready",
        description: `Here are some ideas for your ${contentType}`,
        duration: 3000,
      });

      data.suggestions.forEach((suggestion: any, index: number) => {
        setTimeout(() => {
          toast({
            title: suggestion.title || suggestion.name,
            description: (
              <div className="space-y-2">
                <p>{suggestion.description}</p>
                {suggestion.time && (
                  <p className="text-sm text-muted-foreground">
                    Time: {suggestion.time}
                  </p>
                )}
                {suggestion.duration && (
                  <p className="text-sm text-muted-foreground">
                    Duration: {suggestion.duration}
                  </p>
                )}
                {suggestion.impact && (
                  <p className="text-sm text-muted-foreground">
                    Impact: {suggestion.impact}
                  </p>
                )}
              </div>
            ),
            duration: 5000,
          });
        }, index * 1000);
      });
    } catch (error) {
      console.error("Error generating suggestions:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate suggestions. Please try again.",
      });
    } finally {
      setGenerating(false);
    }
  };

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor)
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setActiveWidgets((items) => {
        const oldIndex = items.indexOf(active.id as WidgetType);
        const newIndex = items.indexOf(over.id as WidgetType);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const addWidget = (widgetType: WidgetType) => {
    if (!activeWidgets.includes(widgetType)) {
      setActiveWidgets([...activeWidgets, widgetType]);
    }
    setIsAddWidgetOpen(false);
  };

  const removeWidget = (widgetType: WidgetType) => {
    setActiveWidgets((current) => current.filter((w) => w !== widgetType));
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <AnimatedWelcome />
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setIsAddWidgetOpen(true)}
          >
            <Plus className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon">
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={activeWidgets} strategy={rectSortingStrategy}>
          <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
            {activeWidgets.map((widgetType) => {
              const WidgetComponent = AVAILABLE_WIDGETS[widgetType].component;
              return (
                <div key={widgetType}>
                  <WidgetComponent onRemove={() => removeWidget(widgetType)} />
                </div>
              );
            })}
          </div>
        </SortableContext>
      </DndContext>

      <Dialog open={isAddWidgetOpen} onOpenChange={setIsAddWidgetOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Widget</DialogTitle>
            <DialogDescription>
              Choose a widget to add to your dashboard. You can customize each widget's size and refresh interval after adding it.
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4">
            {Object.entries(AVAILABLE_WIDGETS).map(([id, widget]) => {
              const Icon = widget.icon;
              const isActive = activeWidgets.includes(id as WidgetType);
              return (
                <Button
                  key={id}
                  variant="outline"
                  className={`h-auto flex-col py-4 ${
                    isActive ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                  disabled={isActive}
                  onClick={() => addWidget(id as WidgetType)}
                >
                  <Icon className="h-6 w-6 mb-2" />
                  <span className="text-sm">{widget.title}</span>
                </Button>
              );
            })}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}