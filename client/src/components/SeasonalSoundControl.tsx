import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { useSeasonSound } from "@/hooks/use-season-sound";
import { Volume2, VolumeX } from "lucide-react";

export default function SeasonalSoundControl() {
  const { isPlaying, volume, togglePlay, adjustVolume } = useSeasonSound();

  return (
    <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-2 py-1 rounded-md border border-white/20">
      <Button
        variant="ghost"
        size="icon"
        onClick={togglePlay}
        className="h-7 w-7 relative group hover:bg-white/10"
      >
        {isPlaying ? (
          <Volume2 className="h-4 w-4 text-white animate-pulse" />
        ) : (
          <VolumeX className="h-4 w-4 text-white" />
        )}
        <span className="absolute -top-8 right-0 scale-0 transition-all rounded bg-slate-900 p-2 text-xs text-white group-hover:scale-100 whitespace-nowrap">
          {isPlaying ? 'Mute Seasonal Sounds' : 'Play Seasonal Sounds'}
        </span>
      </Button>
      <Slider
        value={[volume * 100]}
        onValueChange={([value]) => adjustVolume(value / 100)}
        max={100}
        step={1}
        className="w-20"
      />
    </div>
  );
}