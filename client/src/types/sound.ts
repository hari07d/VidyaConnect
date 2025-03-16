export interface SeasonalSound {
  name: string;
  url: string;
  volume: number;
  culturalContext: {
    description: string;
    significance: string;
    ritualUse?: string;
    seasonalConnection: string;
  };
}

export type SeasonSoundLibrary = {
  [key: string]: {
    primarySound: SeasonalSound;
    ambientSounds: SeasonalSound[];
  };
};
