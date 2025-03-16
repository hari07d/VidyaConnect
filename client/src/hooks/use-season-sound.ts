import { useState, useEffect, useCallback } from 'react';
import { useSeasonTheme } from './use-season-theme';

type SeasonalSound = {
  name: string;
  url: string;
  volume: number;
};

const seasonalSounds: Record<string, SeasonalSound[]> = {
  vasanta: [
    { name: 'morning-birds', url: '/sounds/vasanta/morning-birds.mp3', volume: 0.3 },
    { name: 'gentle-breeze', url: '/sounds/vasanta/gentle-breeze.mp3', volume: 0.2 }
  ],
  grishma: [
    { name: 'summer-cicadas', url: '/sounds/grishma/cicadas.mp3', volume: 0.2 },
    { name: 'warm-ambience', url: '/sounds/grishma/warm-ambience.mp3', volume: 0.15 }
  ],
  varsha: [
    { name: 'monsoon-rain', url: '/sounds/varsha/rain.mp3', volume: 0.25 },
    { name: 'thunder', url: '/sounds/varsha/thunder.mp3', volume: 0.2 }
  ],
  sharad: [
    { name: 'autumn-wind', url: '/sounds/sharad/wind.mp3', volume: 0.2 },
    { name: 'leaves-rustling', url: '/sounds/sharad/leaves.mp3', volume: 0.15 }
  ],
  hemanta: [
    { name: 'winter-wind', url: '/sounds/hemanta/winter-wind.mp3', volume: 0.2 },
    { name: 'temple-bells', url: '/sounds/hemanta/bells.mp3', volume: 0.3 }
  ],
  shishira: [
    { name: 'cold-wind', url: '/sounds/shishira/cold-wind.mp3', volume: 0.2 },
    { name: 'meditation-bowl', url: '/sounds/shishira/bowl.mp3', volume: 0.25 }
  ]
};

export function useSeasonSound() {
  const seasonTheme = useSeasonTheme();
  const [audio, setAudio] = useState<HTMLAudioElement[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);

  // Initialize or update audio elements when season changes
  useEffect(() => {
    // Clean up previous audio elements
    audio.forEach(sound => {
      sound.pause();
      sound.remove();
    });

    // Create new audio elements for current season
    const seasonName = Object.keys(seasonalSounds).find(
      season => seasonalSounds[season].some(sound => 
        seasonTheme.primary === seasonTheme.primary 
      )
    ) || 'vasanta';

    const newAudio = seasonalSounds[seasonName].map(sound => {
      const audioElement = new Audio(sound.url);
      audioElement.loop = true;
      audioElement.volume = sound.volume * volume;
      return audioElement;
    });

    setAudio(newAudio);
  }, [seasonTheme, volume]);

  // Play/pause all sounds
  const togglePlay = useCallback(() => {
    if (isPlaying) {
      audio.forEach(sound => sound.pause());
    } else {
      audio.forEach(sound => sound.play());
    }
    setIsPlaying(!isPlaying);
  }, [audio, isPlaying]);

  // Adjust volume for all sounds
  const adjustVolume = useCallback((newVolume: number) => {
    audio.forEach((sound, index) => {
      const seasonName = Object.keys(seasonalSounds).find(
        season => seasonalSounds[season].some(s => 
          seasonTheme.primary === seasonTheme.primary 
        )
      ) || 'vasanta';
      sound.volume = seasonalSounds[seasonName][index].volume * newVolume;
    });
    setVolume(newVolume);
  }, [audio, seasonTheme]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      audio.forEach(sound => {
        sound.pause();
        sound.remove();
      });
    };
  }, [audio]);

  return {
    isPlaying,
    volume,
    togglePlay,
    adjustVolume
  };
}