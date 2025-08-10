import React, { useState } from 'react';
import { useMoodMusic } from '@/hooks/use-mood-music';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { 
  Play, 
  Pause, 
  SkipForward, 
  SkipBack, 
  Volume2, 
  VolumeX,
  Shuffle,
  Repeat,
  Repeat1,
  Clock,
  User,
  Info,
  Star
} from 'lucide-react';

interface MoodMusicPlayerProps {
  className?: string;
}

export function MoodMusicPlayer({ className }: MoodMusicPlayerProps) {
  const {
    currentPlaylist,
    isPlaying,
    volume,
    currentTime,
    duration,
    isLoading,
    error,
    shuffle,
    repeat,
    fade,
    togglePlayPause,
    nextTrack,
    previousTrack,
    seekTo,
    updateVolume,
    toggleShuffle,
    toggleRepeat,
  } = useMoodMusic();

  const [showTrackInfo, setShowTrackInfo] = useState(false);

  if (!currentPlaylist) {
    return (
      <Card className={cn("w-full max-w-2xl mx-auto", className)}>
        <CardContent className="p-8 text-center">
          <div className="text-gray-500 mb-4">
            <Clock size={48} className="mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-medium mb-2">No Music Selected</h3>
            <p className="text-sm">
              Choose a spiritual mood to start your musical journey
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const formatTime = (timeInSeconds: number): string => {
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleSeek = (value: number[]) => {
    if (duration > 0) {
      const newTime = (value[0] / 100) * duration;
      seekTo(newTime);
    }
  };

  const handleVolumeChange = (value: number[]) => {
    updateVolume(value[0] / 100);
  };

  const getRepeatIcon = () => {
    switch (repeat) {
      case 'one':
        return <Repeat1 size={18} />;
      case 'all':
        return <Repeat size={18} className="text-orange-500" />;
      default:
        return <Repeat size={18} />;
    }
  };

  return (
    <Card className={cn("w-full max-w-2xl mx-auto bg-gradient-to-br from-white to-gray-50", className)}>
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-medium"
              style={{ backgroundColor: currentPlaylist.mood.color }}
            >
              {currentPlaylist.mood.name.charAt(0)}
            </div>
            <div>
              <h3 className="font-semibold text-gray-800">
                {currentPlaylist.mood.name}
              </h3>
              <p className="text-sm text-gray-500">
                {currentPlaylist.tracks.length} tracks
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowTrackInfo(!showTrackInfo)}
          >
            <Info size={18} />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Current Track Display */}
        {currentPlaylist.currentTrack && (
          <div className="text-center space-y-2">
            <h4 className="text-xl font-semibold text-gray-800">
              {currentPlaylist.currentTrack.title}
            </h4>
            <div className="flex items-center justify-center space-x-2 text-gray-600">
              <User size={16} />
              <span>{currentPlaylist.currentTrack.artist}</span>
              <span>•</span>
              <span>{currentPlaylist.currentTrack.duration}</span>
            </div>
            {currentPlaylist.currentTrack.description && (
              <p className="text-sm text-gray-500 max-w-md mx-auto">
                {currentPlaylist.currentTrack.description}
              </p>
            )}
          </div>
        )}

        {/* Track Information Panel */}
        {showTrackInfo && currentPlaylist.currentTrack && (
          <Card className="bg-orange-50 border-orange-200">
            <CardContent className="p-4">
              <div className="space-y-3">
                <div>
                  <h5 className="font-medium text-gray-800 mb-1">Cultural Context</h5>
                  <p className="text-sm text-gray-600 mb-2">
                    <strong>Tradition:</strong> {currentPlaylist.currentTrack.culturalContext.tradition}
                  </p>
                  <p className="text-sm text-gray-600">
                    {currentPlaylist.currentTrack.culturalContext.significance}
                  </p>
                </div>
                
                {currentPlaylist.currentTrack.culturalContext.ritualUse && (
                  <div>
                    <h5 className="font-medium text-gray-800 mb-1">Ritual Use</h5>
                    <p className="text-sm text-gray-600">
                      {currentPlaylist.currentTrack.culturalContext.ritualUse}
                    </p>
                  </div>
                )}

                <div>
                  <h5 className="font-medium text-gray-800 mb-2">Spiritual Benefits</h5>
                  <div className="flex flex-wrap gap-1">
                    {currentPlaylist.currentTrack.culturalContext.spiritualBenefits.map((benefit, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        <Star size={12} className="mr-1" />
                        {benefit}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h5 className="font-medium text-gray-800 mb-2">Tags</h5>
                  <div className="flex flex-wrap gap-1">
                    {currentPlaylist.currentTrack.tags.map((tag, index) => (
                      <Badge 
                        key={index} 
                        variant="secondary" 
                        className="text-xs"
                        style={{ 
                          backgroundColor: `${currentPlaylist.mood.color}20`,
                          color: currentPlaylist.mood.color 
                        }}
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Progress Bar */}
        <div className="space-y-2">
          <Slider
            value={[duration > 0 ? (currentTime / duration) * 100 : 0]}
            onValueChange={handleSeek}
            max={100}
            step={0.1}
            className="w-full"
            disabled={!duration || isLoading}
          />
          <div className="flex justify-between text-xs text-gray-500">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Main Playback Controls */}
        <div className="flex items-center justify-center space-x-6">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleShuffle}
            className={cn("p-2", shuffle && "text-orange-500")}
          >
            <Shuffle size={18} />
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={previousTrack}
            disabled={isLoading}
            className="p-2"
          >
            <SkipBack size={20} />
          </Button>

          <Button
            onClick={togglePlayPause}
            disabled={isLoading}
            size="lg"
            className={cn(
              "w-14 h-14 rounded-full bg-orange-500 hover:bg-orange-600 text-white",
              fade.in && "animate-pulse"
            )}
          >
            {isLoading ? (
              <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full" />
            ) : isPlaying ? (
              <Pause size={24} />
            ) : (
              <Play size={24} className="ml-1" />
            )}
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={nextTrack}
            disabled={isLoading}
            className="p-2"
          >
            <SkipForward size={20} />
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={toggleRepeat}
            className={cn("p-2", repeat !== 'off' && "text-orange-500")}
          >
            {getRepeatIcon()}
          </Button>
        </div>

        {/* Volume Control */}
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => updateVolume(volume > 0 ? 0 : 0.5)}
            className="p-2"
          >
            {volume > 0 ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </Button>
          <Slider
            value={[volume * 100]}
            onValueChange={handleVolumeChange}
            max={100}
            step={1}
            className="flex-1"
          />
        </div>

        {/* Error Display */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-center">
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        )}

        {/* Track List Preview */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h5 className="font-medium text-gray-800">Playlist</h5>
            <span className="text-sm text-gray-500">
              {currentPlaylist.currentIndex + 1} of {currentPlaylist.tracks.length}
            </span>
          </div>
          <Separator />
          <ScrollArea className="h-32">
            <div className="space-y-1">
              {currentPlaylist.tracks.map((track, index) => (
                <div
                  key={track.id}
                  className={cn(
                    "flex items-center justify-between p-2 rounded text-sm transition-colors",
                    index === currentPlaylist.currentIndex
                      ? "bg-orange-100 text-orange-700"
                      : "hover:bg-gray-50"
                  )}
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{track.title}</p>
                    <p className="text-xs text-gray-500 truncate">{track.artist}</p>
                  </div>
                  <span className="text-xs text-gray-400 ml-2">
                    {track.duration}
                  </span>
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>
      </CardContent>
    </Card>
  );
}