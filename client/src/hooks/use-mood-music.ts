import { useState, useEffect, useCallback, useRef } from 'react';
import { spiritualMoods, moodMusicLibrary } from '@/data/spiritual-moods';
import type { SpiritualMood, MoodMusic, MoodMusicPlaylist, UserMusicPreferences } from '@/types/mood-music';

export function useMoodMusic() {
  const [currentPlaylist, setCurrentPlaylist] = useState<MoodMusicPlaylist | null>(null);
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState<'off' | 'one' | 'all'>('off');
  const [fade, setFade] = useState({ in: false, out: false });

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // User preferences (can be extended to load from backend)
  const [userPreferences, setUserPreferences] = useState<UserMusicPreferences>({
    userId: 'guest-user',
    preferredMoods: ['meditation', 'devotion'],
    autoPlay: false,
    defaultVolume: 0.5,
    fadeTransitions: true,
    crossfadeDuration: 3,
    skipIntro: false,
    rememberedPositions: {}
  });

  // Initialize audio element
  useEffect(() => {
    const audioElement = new Audio();
    audioElement.preload = 'metadata';
    
    audioElement.addEventListener('loadedmetadata', () => {
      setDuration(audioElement.duration);
      setIsLoading(false);
    });

    audioElement.addEventListener('timeupdate', () => {
      setCurrentTime(audioElement.currentTime);
    });

    audioElement.addEventListener('ended', () => {
      handleTrackEnded();
    });

    audioElement.addEventListener('error', (e) => {
      setError('Failed to load audio track');
      setIsLoading(false);
      console.error('Audio error:', e);
    });

    audioElement.addEventListener('canplaythrough', () => {
      console.log('Audio loaded and ready to play');
      setError(null);
    });

    setAudio(audioElement);
    audioRef.current = audioElement;

    return () => {
      audioElement.pause();
      audioElement.removeAllEventListeners?.();
    };
  }, []);

  // Update audio volume
  useEffect(() => {
    if (audio) {
      audio.volume = volume;
    }
  }, [audio, volume]);

  // Handle track ended
  const handleTrackEnded = useCallback(() => {
    if (!currentPlaylist) return;

    if (repeat === 'one') {
      // Replay current track
      if (audio) {
        audio.currentTime = 0;
        audio.play().catch(console.error);
      }
      return;
    }

    // Move to next track or stop if at end
    const nextIndex = getNextTrackIndex();
    if (nextIndex !== -1) {
      playTrackAtIndex(nextIndex);
    } else if (repeat === 'all') {
      // Start from beginning
      playTrackAtIndex(0);
    } else {
      setIsPlaying(false);
    }
  }, [currentPlaylist, repeat, shuffle, audio]);

  // Get next track index based on shuffle and current position
  const getNextTrackIndex = useCallback(() => {
    if (!currentPlaylist) return -1;

    if (shuffle) {
      const availableIndices = currentPlaylist.tracks
        .map((_, index) => index)
        .filter(index => index !== currentPlaylist.currentIndex);
      
      if (availableIndices.length === 0) return -1;
      return availableIndices[Math.floor(Math.random() * availableIndices.length)];
    }

    const nextIndex = currentPlaylist.currentIndex + 1;
    return nextIndex < currentPlaylist.tracks.length ? nextIndex : -1;
  }, [currentPlaylist, shuffle]);

  // Get previous track index
  const getPreviousTrackIndex = useCallback(() => {
    if (!currentPlaylist) return -1;

    if (shuffle) {
      const availableIndices = currentPlaylist.tracks
        .map((_, index) => index)
        .filter(index => index !== currentPlaylist.currentIndex);
      
      if (availableIndices.length === 0) return -1;
      return availableIndices[Math.floor(Math.random() * availableIndices.length)];
    }

    const prevIndex = currentPlaylist.currentIndex - 1;
    return prevIndex >= 0 ? prevIndex : -1;
  }, [currentPlaylist, shuffle]);

  // Load mood playlist
  const loadMood = useCallback(async (moodId: string) => {
    const mood = spiritualMoods.find(m => m.id === moodId);
    if (!mood) {
      setError('Mood not found');
      return;
    }

    const tracks = moodMusicLibrary.filter(track => track.moodId === moodId && track.isActive);
    if (tracks.length === 0) {
      setError('No tracks available for this mood');
      return;
    }

    const newPlaylist: MoodMusicPlaylist = {
      mood,
      currentTrack: tracks[0],
      tracks,
      isPlaying: false,
      currentIndex: 0,
      shuffle: false,
      repeat: 'off'
    };

    setCurrentPlaylist(newPlaylist);
    setError(null);
    
    console.log(`Loaded ${tracks.length} tracks for mood: ${mood.name}`);
  }, []);

  // Play specific track at index
  const playTrackAtIndex = useCallback(async (index: number) => {
    if (!currentPlaylist || !audio || index < 0 || index >= currentPlaylist.tracks.length) return;

    const track = currentPlaylist.tracks[index];
    
    setIsLoading(true);
    setError(null);

    // Apply crossfade if enabled
    if (userPreferences.fadeTransitions && isPlaying) {
      setFade({ in: false, out: true });
      
      // Fade out current track
      const originalVolume = audio.volume;
      const fadeOutSteps = 20;
      const fadeStep = originalVolume / fadeOutSteps;
      
      for (let i = fadeOutSteps; i > 0; i--) {
        await new Promise(resolve => {
          setTimeout(() => {
            if (audio) audio.volume = Math.max(0, fadeStep * i);
            resolve(void 0);
          }, (userPreferences.crossfadeDuration * 1000) / fadeOutSteps);
        });
      }
    }

    // Load new track
    audio.src = track.url;
    audio.volume = track.volume * volume;
    
    // Update playlist state
    setCurrentPlaylist(prev => prev ? {
      ...prev,
      currentTrack: track,
      currentIndex: index,
      isPlaying: true
    } : null);

    // Remember position if user has one saved
    const savedPosition = userPreferences.rememberedPositions[track.id];
    if (savedPosition && !userPreferences.skipIntro) {
      audio.currentTime = savedPosition;
    }

    try {
      await audio.play();
      setIsPlaying(true);
      
      // Fade in if enabled
      if (userPreferences.fadeTransitions) {
        setFade({ in: true, out: false });
        const targetVolume = track.volume * volume;
        const fadeInSteps = 20;
        const fadeStep = targetVolume / fadeInSteps;
        
        audio.volume = 0;
        for (let i = 1; i <= fadeInSteps; i++) {
          await new Promise(resolve => {
            setTimeout(() => {
              if (audio) audio.volume = Math.min(targetVolume, fadeStep * i);
              resolve(void 0);
            }, (userPreferences.crossfadeDuration * 1000) / fadeInSteps);
          });
        }
        setFade({ in: false, out: false });
      }

      console.log(`Now playing: ${track.title} by ${track.artist}`);
    } catch (error) {
      setError('Failed to play track');
      setIsPlaying(false);
      setIsLoading(false);
      console.error('Playback error:', error);
    }
  }, [currentPlaylist, audio, userPreferences, volume, isPlaying]);

  // Play/Pause toggle
  const togglePlayPause = useCallback(async () => {
    if (!audio || !currentPlaylist) return;

    try {
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
        console.log('Music paused');
      } else {
        await audio.play();
        setIsPlaying(true);
        console.log('Music resumed');
      }
    } catch (error) {
      setError('Playback failed');
      console.error('Toggle play/pause error:', error);
    }
  }, [audio, isPlaying, currentPlaylist]);

  // Next track
  const nextTrack = useCallback(() => {
    const nextIndex = getNextTrackIndex();
    if (nextIndex !== -1) {
      playTrackAtIndex(nextIndex);
    }
  }, [getNextTrackIndex, playTrackAtIndex]);

  // Previous track
  const previousTrack = useCallback(() => {
    const prevIndex = getPreviousTrackIndex();
    if (prevIndex !== -1) {
      playTrackAtIndex(prevIndex);
    }
  }, [getPreviousTrackIndex, playTrackAtIndex]);

  // Seek to position
  const seekTo = useCallback((time: number) => {
    if (audio && duration > 0) {
      audio.currentTime = Math.max(0, Math.min(time, duration));
    }
  }, [audio, duration]);

  // Update volume
  const updateVolume = useCallback((newVolume: number) => {
    const clampedVolume = Math.max(0, Math.min(1, newVolume));
    setVolume(clampedVolume);
  }, []);

  // Toggle shuffle
  const toggleShuffle = useCallback(() => {
    setShuffle(prev => !prev);
    setCurrentPlaylist(prev => prev ? { ...prev, shuffle: !prev.shuffle } : null);
  }, []);

  // Toggle repeat mode
  const toggleRepeat = useCallback(() => {
    const modes: Array<'off' | 'one' | 'all'> = ['off', 'one', 'all'];
    setRepeat(prev => {
      const nextIndex = (modes.indexOf(prev) + 1) % modes.length;
      const nextMode = modes[nextIndex];
      setCurrentPlaylist(prevPlaylist => prevPlaylist ? { ...prevPlaylist, repeat: nextMode } : null);
      return nextMode;
    });
  }, []);

  // Get available moods
  const getAvailableMoods = useCallback(() => {
    return spiritualMoods.filter(mood => 
      moodMusicLibrary.some(track => track.moodId === mood.id && track.isActive)
    );
  }, []);

  // Get tracks for mood
  const getTracksForMood = useCallback((moodId: string) => {
    return moodMusicLibrary.filter(track => track.moodId === moodId && track.isActive);
  }, []);

  return {
    // State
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
    userPreferences,

    // Actions
    loadMood,
    playTrackAtIndex,
    togglePlayPause,
    nextTrack,
    previousTrack,
    seekTo,
    updateVolume,
    toggleShuffle,
    toggleRepeat,

    // Data
    getAvailableMoods,
    getTracksForMood,
    moods: spiritualMoods,
    
    // Preferences
    setUserPreferences
  };
}