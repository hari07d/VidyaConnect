import { useState, useEffect, useCallback } from 'react';
import { useSeasonTheme } from './use-season-theme';

// Simplified seasonal sounds mapping
const seasonalSounds = {
  vasanta: { url: '/sounds/spring-birds.mp3', volume: 0.3 },
  grishma: { url: '/sounds/summer-cicadas.mp3', volume: 0.2 },
  varsha: { url: '/sounds/monsoon-rain.mp3', volume: 0.25 },
  sharad: { url: '/sounds/autumn-wind.mp3', volume: 0.2 },
  hemanta: { url: '/sounds/winter-breeze.mp3', volume: 0.2 },
  shishira: { url: '/sounds/temple-bells.mp3', volume: 0.3 }
};

export function useSeasonSound() {
  const seasonTheme = useSeasonTheme();
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);

  // Initialize or update audio element when season changes
  useEffect(() => {
    const currentMonth = new Date().getMonth();
    const seasonName = 
      currentMonth >= 2 && currentMonth < 4 ? 'vasanta' :
      currentMonth >= 4 && currentMonth < 6 ? 'grishma' :
      currentMonth >= 6 && currentMonth < 8 ? 'varsha' :
      currentMonth >= 8 && currentMonth < 10 ? 'sharad' :
      currentMonth >= 10 && currentMonth < 12 ? 'hemanta' : 'shishira';

    const newAudio = new Audio(seasonalSounds[seasonName].url);
    newAudio.loop = true;
    newAudio.volume = seasonalSounds[seasonName].volume * volume;

    setAudio(newAudio);

    return () => {
      if (newAudio) {
        newAudio.pause();
        newAudio.remove();
      }
    };
  }, [seasonTheme]);

  const togglePlay = useCallback(() => {
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  }, [audio, isPlaying]);

  const adjustVolume = useCallback((newVolume: number) => {
    if (!audio) return;
    const currentMonth = new Date().getMonth();
    const seasonName = 
      currentMonth >= 2 && currentMonth < 4 ? 'vasanta' :
      currentMonth >= 4 && currentMonth < 6 ? 'grishma' :
      currentMonth >= 6 && currentMonth < 8 ? 'varsha' :
      currentMonth >= 8 && currentMonth < 10 ? 'sharad' :
      currentMonth >= 10 && currentMonth < 12 ? 'hemanta' : 'shishira';

    audio.volume = seasonalSounds[seasonName].volume * newVolume;
    setVolume(newVolume);
  }, [audio]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (audio) {
        audio.pause();
        audio.remove();
      }
    };
  }, [audio]);

  return {
    isPlaying,
    volume,
    togglePlay,
    adjustVolume
  };
}