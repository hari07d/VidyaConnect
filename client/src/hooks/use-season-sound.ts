import { useState, useEffect, useCallback } from 'react';
import { useSeasonTheme } from './use-season-theme';
import { seasonalSoundLibrary } from '@/data/seasonalSounds';
import type { SeasonalSound } from '@/types/sound';

// For initial testing, using a sample sound
const testSound = {
  url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  volume: 0.3
};

export function useSeasonSound() {
  const seasonTheme = useSeasonTheme();
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);
  const [currentSound, setCurrentSound] = useState<SeasonalSound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);

  // Get current season based on month
  const getCurrentSeason = () => {
    const month = new Date().getMonth();
    if (month >= 2 && month < 4) return 'vasanta';
    if (month >= 4 && month < 6) return 'grishma';
    if (month >= 6 && month < 8) return 'varsha';
    if (month >= 8 && month < 10) return 'sharad';
    if (month >= 10 && month < 12) return 'hemanta';
    return 'shishira';
  };

  // Initialize or update audio element when season changes
  useEffect(() => {
    try {
      const season = getCurrentSeason();
      const seasonalSound = seasonalSoundLibrary[season].primarySound;
      setCurrentSound(seasonalSound);

      // For testing, use the test sound URL
      const newAudio = new Audio(testSound.url);
      newAudio.loop = true;
      newAudio.volume = testSound.volume * volume;

      // Add event listeners for debugging
      newAudio.addEventListener('canplaythrough', () => {
        console.log('Audio loaded and ready to play');
      });

      newAudio.addEventListener('error', (e) => {
        console.error('Audio error:', e);
      });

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
  }, [seasonTheme, volume]);

  const togglePlay = useCallback(() => {
    if (!audio) {
      console.log('No audio element available');
      return;
    }

    try {
      if (isPlaying) {
        console.log('Pausing audio...');
        audio.pause();
      } else {
        console.log('Playing audio...');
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
      audio.volume = testSound.volume * newVolume;
      setVolume(newVolume);
    } catch (error) {
      console.error('Error adjusting volume:', error);
    }
  }, [audio]);

  return {
    isPlaying,
    volume,
    togglePlay,
    adjustVolume,
    currentSound // Now includes cultural context
  };
}