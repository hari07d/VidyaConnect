import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { useSeasonSound } from "@/hooks/use-season-sound";
import { Volume2, VolumeX } from "lucide-react";

export default function SeasonalSoundControl() {
  const { isPlaying, volume, togglePlay, adjustVolume } = useSeasonSound();

  return (
    <div className="fixed bottom-4 right-4 flex items-center gap-2 bg-background/80 backdrop-blur-sm p-2 rounded-lg shadow-lg border border-border/50">
      <Button
        variant="ghost"
        size="icon"
        onClick={togglePlay}
        className="h-8 w-8"
      >
        {isPlaying ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
      </Button>
      <Slider
        value={[volume * 100]}
        onValueChange={([value]) => adjustVolume(value / 100)}
        max={100}
        step={1}
        className="w-24"
      />
    </div>
  );
}
