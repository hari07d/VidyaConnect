export interface SpiritualMood {
  id: string;
  name: string;
  description: string;
  color: string;
  icon: string;
  purpose: string;
  benefits: string[];
}

export interface MoodMusic {
  id: string;
  moodId: string;
  title: string;
  artist: string;
  duration: string;
  url: string;
  volume: number;
  description: string;
  culturalContext: {
    tradition: string;
    significance: string;
    ritualUse?: string;
    spiritualBenefits: string[];
  };
  tags: string[];
  isActive: boolean;
}

export interface MoodMusicPlaylist {
  mood: SpiritualMood;
  currentTrack: MoodMusic | null;
  tracks: MoodMusic[];
  isPlaying: boolean;
  currentIndex: number;
  shuffle: boolean;
  repeat: 'off' | 'one' | 'all';
}

export interface UserMusicPreferences {
  userId: string;
  preferredMoods: string[];
  autoPlay: boolean;
  defaultVolume: number;
  fadeTransitions: boolean;
  crossfadeDuration: number;
  skipIntro: boolean;
  rememberedPositions: Record<string, number>; // trackId -> position in seconds
}