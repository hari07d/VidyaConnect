import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { useSeasonSound } from "@/hooks/use-season-sound";
import { Volume2, VolumeX, Info } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export default function SeasonalSoundControl() {
  const { isPlaying, volume, togglePlay, adjustVolume, currentSound } = useSeasonSound();

  return (
    <div className="flex items-center gap-2">
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              onClick={togglePlay}
              className="h-8 w-8 relative group hover:bg-primary/5"
            >
              {isPlaying ? (
                <Volume2 className="h-4 w-4 text-primary animate-pulse" />
              ) : (
                <VolumeX className="h-4 w-4 text-primary" />
              )}
            </Button>
          </TooltipTrigger>
          <TooltipContent side="top" className="w-80 p-4">
            <div className="space-y-2">
              <p className="font-medium">{currentSound?.name}</p>
              <p className="text-sm text-muted-foreground">
                {currentSound?.culturalContext.description}
              </p>
              <p className="text-sm italic text-muted-foreground">
                {currentSound?.culturalContext.significance}
              </p>
            </div>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>

      <Slider
        value={[volume * 100]}
        onValueChange={([value]) => adjustVolume(value / 100)}
        max={100}
        step={1}
        className="w-20"
      />

      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 hover:bg-primary/5"
            >
              <Info className="h-4 w-4 text-primary" />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="top" className="w-80 p-4">
            <div className="space-y-2">
              <p className="font-medium">Seasonal Connection</p>
              <p className="text-sm text-muted-foreground">
                {currentSound?.culturalContext.seasonalConnection}
              </p>
              {currentSound?.culturalContext.ritualUse && (
                <>
                  <p className="font-medium mt-2">Ritual Use</p>
                  <p className="text-sm text-muted-foreground">
                    {currentSound.culturalContext.ritualUse}
                  </p>
                </>
              )}
            </div>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  );
}