import React from 'react';
import { useMoodMusic } from '@/hooks/use-mood-music';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Brain, 
  Heart, 
  Mic, 
  Church, 
  HeartPulse, 
  BookOpen, 
  PartyPopper, 
  Leaf,
  Play,
  Pause,
  Volume2,
  VolumeX
} from 'lucide-react';

// Map icon names to components
const iconMap = {
  brain: Brain,
  heart: Heart,
  mic: Mic,
  church: Church,
  'heart-pulse': HeartPulse,
  'book-open': BookOpen,
  'party-popper': PartyPopper,
  leaf: Leaf,
};

interface SpiritualMoodSelectorProps {
  className?: string;
}

export function SpiritualMoodSelector({ className }: SpiritualMoodSelectorProps) {
  const {
    currentPlaylist,
    isPlaying,
    volume,
    loadMood,
    togglePlayPause,
    updateVolume,
    getAvailableMoods,
    getTracksForMood,
  } = useMoodMusic();

  const availableMoods = getAvailableMoods();

  const handleMoodSelect = async (moodId: string) => {
    await loadMood(moodId);
  };

  const getIconComponent = (iconName: string) => {
    const IconComponent = iconMap[iconName as keyof typeof iconMap] || Brain;
    return IconComponent;
  };

  return (
    <div className={cn("w-full max-w-6xl mx-auto p-6", className)}>
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          Spiritual Mood Music Selector
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Choose your spiritual mood and let the sacred sounds guide your journey. 
          Each mood offers carefully curated music to enhance your spiritual practice.
        </p>
      </div>

      {/* Current Playing Display */}
      {currentPlaylist && (
        <Card className="mb-8 bg-gradient-to-r from-orange-50 to-amber-50 border-orange-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div 
                  className="w-16 h-16 rounded-full flex items-center justify-center text-white"
                  style={{ backgroundColor: currentPlaylist.mood.color }}
                >
                  {React.createElement(getIconComponent(currentPlaylist.mood.icon), {
                    size: 28
                  })}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800">
                    {currentPlaylist.mood.name}
                  </h3>
                  {currentPlaylist.currentTrack && (
                    <div className="text-gray-600">
                      <p className="font-medium">{currentPlaylist.currentTrack.title}</p>
                      <p className="text-sm">by {currentPlaylist.currentTrack.artist}</p>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Playback Controls */}
              <div className="flex items-center space-x-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => updateVolume(volume > 0 ? 0 : 0.5)}
                  className="p-2"
                >
                  {volume > 0 ? (
                    <Volume2 size={18} />
                  ) : (
                    <VolumeX size={18} />
                  )}
                </Button>
                <Button
                  onClick={togglePlayPause}
                  size="lg"
                  className="bg-orange-500 hover:bg-orange-600 text-white px-8"
                >
                  {isPlaying ? (
                    <Pause size={20} className="mr-2" />
                  ) : (
                    <Play size={20} className="mr-2" />
                  )}
                  {isPlaying ? 'Pause' : 'Play'}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Mood Selection Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {availableMoods.map((mood) => {
          const tracksCount = getTracksForMood(mood.id).length;
          const isSelected = currentPlaylist?.mood.id === mood.id;
          const IconComponent = getIconComponent(mood.icon);
          
          return (
            <Card
              key={mood.id}
              className={cn(
                "cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1",
                "border-2",
                isSelected
                  ? "border-orange-300 bg-orange-50"
                  : "border-gray-200 hover:border-orange-200"
              )}
              onClick={() => handleMoodSelect(mood.id)}
            >
              <CardContent className="p-6">
                {/* Mood Icon */}
                <div className="text-center mb-4">
                  <div
                    className="w-16 h-16 mx-auto rounded-full flex items-center justify-center text-white mb-3 transition-transform hover:scale-110"
                    style={{ backgroundColor: mood.color }}
                  >
                    <IconComponent size={28} />
                  </div>
                  <Badge
                    variant="secondary"
                    className="text-xs"
                    style={{ 
                      backgroundColor: `${mood.color}20`,
                      color: mood.color,
                      border: `1px solid ${mood.color}40`
                    }}
                  >
                    {tracksCount} tracks
                  </Badge>
                </div>

                {/* Mood Details */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-lg text-gray-800 text-center">
                    {mood.name}
                  </h3>
                  <p className="text-sm text-gray-600 text-center leading-relaxed">
                    {mood.description}
                  </p>
                  
                  {/* Purpose */}
                  <div className="pt-2">
                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                      Purpose
                    </p>
                    <p className="text-sm text-gray-700">
                      {mood.purpose}
                    </p>
                  </div>

                  {/* Benefits */}
                  <div className="pt-2">
                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                      Benefits
                    </p>
                    <ScrollArea className="h-16">
                      <div className="flex flex-wrap gap-1">
                        {mood.benefits.slice(0, 3).map((benefit, index) => (
                          <Badge
                            key={index}
                            variant="outline"
                            className="text-xs"
                            style={{
                              borderColor: `${mood.color}40`,
                              color: mood.color
                            }}
                          >
                            {benefit}
                          </Badge>
                        ))}
                        {mood.benefits.length > 3 && (
                          <Badge variant="outline" className="text-xs text-gray-500">
                            +{mood.benefits.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </ScrollArea>
                  </div>
                </div>

                {/* Selection Indicator */}
                {isSelected && (
                  <div className="mt-4 text-center">
                    <Badge 
                      className="text-xs bg-orange-500 text-white"
                    >
                      Currently Selected
                    </Badge>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Instructions */}
      <div className="mt-8 text-center text-sm text-gray-500">
        <p>
          Click on any mood card to load its playlist and begin your spiritual journey. 
          Each mood contains specially selected tracks to enhance your practice.
        </p>
      </div>
    </div>
  );
}