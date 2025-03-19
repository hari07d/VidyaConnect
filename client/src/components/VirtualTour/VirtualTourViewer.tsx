import { useEffect, useRef, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, Info } from "lucide-react";
import TranslatedText from "@/components/TranslatedText";

// Define the hotspot type
type Hotspot = {
  id: string;
  pitch: number;
  yaw: number;
  type: "info" | "custom";
  text?: string;
  sceneId?: string;
};

// Define the scene type
type Scene = {
  id: string;
  titleKey: string;
  image: string;
  descriptionKey: string;
  hotSpots: Hotspot[];
};

// Sample temple tour scenes
const templeScenes: Scene[] = [
  {
    id: "entrance",
    titleKey: "templeEntrance",
    image: "/images/virtual-tour/temple-entrance.jpg",
    descriptionKey: "entranceDesc",
    hotSpots: [
      {
        id: "entrance-info",
        pitch: -10,
        yaw: 180,
        type: "info",
        text: "Traditional temple architecture with intricate carvings"
      },
      {
        id: "to-courtyard",
        pitch: 0,
        yaw: 0,
        type: "custom",
        sceneId: "courtyard"
      }
    ]
  },
  {
    id: "courtyard",
    titleKey: "mainCourtyard",
    image: "/images/virtual-tour/temple-courtyard.jpg",
    descriptionKey: "courtyardDesc",
    hotSpots: [
      {
        id: "courtyard-info",
        pitch: 0,
        yaw: 90,
        type: "info",
        text: "Ancient stone pillars with vedic symbols"
      },
      {
        id: "to-entrance",
        pitch: 0,
        yaw: 180,
        type: "custom",
        sceneId: "entrance"
      }
    ]
  }
];

export default function VirtualTourViewer() {
  const viewerRef = useRef<HTMLDivElement>(null);
  const [currentScene, setCurrentScene] = useState<Scene>(templeScenes[0]);
  const [isLoading, setIsLoading] = useState(true);
  const [viewer, setViewer] = useState<any>(null);

  useEffect(() => {
    if (!viewerRef.current) return;

    // Initialize pannellum viewer
    const pannellumViewer = (window as any).pannellum.viewer(viewerRef.current, {
      type: 'equirectangular',
      panorama: currentScene.image,
      autoLoad: true,
      compass: true,
      hotSpots: currentScene.hotSpots.map(hotspot => ({
        ...hotspot,
        clickHandlerFunc: () => {
          if (hotspot.type === 'custom' && hotspot.sceneId) {
            handleSceneChange(hotspot.sceneId);
          }
        }
      })),
      onLoad: () => setIsLoading(false)
    });

    setViewer(pannellumViewer);

    return () => {
      if (viewer) {
        viewer.destroy();
      }
    };
  }, [currentScene]);

  const handleSceneChange = (sceneId: string) => {
    const newScene = templeScenes.find(scene => scene.id === sceneId);
    if (newScene) {
      setIsLoading(true);
      setCurrentScene(newScene);
    }
  };

  return (
    <div className="relative h-[80vh] w-full">
      <Card className="absolute top-4 left-4 z-10 w-64">
        <CardContent className="p-4">
          <h3 className="text-lg font-semibold mb-2">
            <TranslatedText textKey={currentScene.titleKey} />
          </h3>
          <p className="text-sm text-muted-foreground">
            <TranslatedText textKey={currentScene.descriptionKey} />
          </p>
        </CardContent>
      </Card>

      <div className="absolute top-4 right-4 z-10 flex gap-2">
        {templeScenes.map((scene, index) => (
          <Button
            key={scene.id}
            variant={currentScene.id === scene.id ? "default" : "outline"}
            size="sm"
            onClick={() => handleSceneChange(scene.id)}
          >
            <TranslatedText textKey="scenePrefix" /> {index + 1}
          </Button>
        ))}
      </div>

      <div ref={viewerRef} className="h-full w-full" />

      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/80">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
            <p className="text-muted-foreground">
              <TranslatedText textKey="loadingText" />
            </p>
          </div>
        </div>
      )}
    </div>
  );
}