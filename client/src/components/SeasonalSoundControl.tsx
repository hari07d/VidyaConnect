import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { useSeasonSound } from "@/hooks/use-season-sound";
import { Volume2, VolumeX } from "lucide-react";

export default function SeasonalSoundControl() {
  const { isPlaying, volume, togglePlay, adjustVolume } = useSeasonSound();

  return (
    <div className="fixed bottom-20 right-4 flex items-center gap-2 bg-background/90 backdrop-blur-sm p-3 rounded-lg shadow-lg border border-border animate-fade-in">
      <Button
        variant="ghost"
        size="icon"
        onClick={togglePlay}
        className="h-8 w-8 relative group"
      >
        {isPlaying ? (
          <Volume2 className="h-4 w-4 animate-pulse" />
        ) : (
          <VolumeX className="h-4 w-4" />
        )}
        <span className="absolute -top-8 scale-0 transition-all rounded bg-slate-900 p-2 text-xs text-white group-hover:scale-100">
          {isPlaying ? 'Mute Seasonal Sounds' : 'Play Seasonal Sounds'}
        </span>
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