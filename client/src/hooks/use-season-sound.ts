import { useState, useEffect, useCallback } from 'react';
import { useSeasonTheme } from './use-season-theme';

// Simplified seasonal sounds mapping with public assets
const seasonalSounds = {
  vasanta: { url: '/assets/sounds/spring-birds.mp3', volume: 0.3 },
  grishma: { url: '/assets/sounds/summer-cicadas.mp3', volume: 0.2 },
  varsha: { url: '/assets/sounds/monsoon-rain.mp3', volume: 0.25 },
  sharad: { url: '/assets/sounds/autumn-wind.mp3', volume: 0.2 },
  hemanta: { url: '/assets/sounds/winter-breeze.mp3', volume: 0.2 },
  shishira: { url: '/assets/sounds/temple-bells.mp3', volume: 0.3 }
};

export function useSeasonSound() {
  const seasonTheme = useSeasonTheme();
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);

  // Initialize or update audio element when season changes
  useEffect(() => {
    try {
      const currentMonth = new Date().getMonth();
      const seasonName = 
        currentMonth >= 2 && currentMonth < 4 ? 'vasanta' :
        currentMonth >= 4 && currentMonth < 6 ? 'grishma' :
        currentMonth >= 6 && currentMonth < 8 ? 'varsha' :
        currentMonth >= 8 && currentMonth < 10 ? 'sharad' :
        currentMonth >= 10 && currentMonth < 12 ? 'hemanta' : 'shishira';

      // For now, use a default sound until we have the actual seasonal sounds
      const defaultSound = '/assets/sounds/temple-bells.mp3';
      const newAudio = new Audio(defaultSound);
      newAudio.loop = true;
      newAudio.volume = 0.3 * volume;

      setAudio(newAudio);

      return () => {
        if (newAudio) {
          newAudio.pause();
          newAudio.remove();
        }
      };
    } catch (error) {
      console.error('Error initializing audio:', error);
      setAudio(null);
    }
  }, [seasonTheme]);

  const togglePlay = useCallback(() => {
    if (!audio) return;

    try {
      if (isPlaying) {
        audio.pause();
      } else {
        audio.play().catch(error => {
          console.error('Error playing audio:', error);
        });
      }
      setIsPlaying(!isPlaying);
    } catch (error) {
      console.error('Error toggling audio:', error);
    }
  }, [audio, isPlaying]);

  const adjustVolume = useCallback((newVolume: number) => {
    if (!audio) return;
    try {
      audio.volume = 0.3 * newVolume;
      setVolume(newVolume);
    } catch (error) {
      console.error('Error adjusting volume:', error);
    }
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