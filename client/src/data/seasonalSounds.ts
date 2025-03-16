import { SeasonSoundLibrary } from '@/types/sound';

export const seasonalSoundLibrary: SeasonSoundLibrary = {
  vasanta: { // Spring (March-April)
    primarySound: {
      name: "Morning Bhajan",
      url: "/sounds/vasanta/morning-bhajan.mp3",
      volume: 0.4,
      culturalContext: {
        description: "Traditional morning bhajan sung during spring festivals",
        significance: "Celebrates the arrival of spring and new beginnings",
        ritualUse: "Performed during morning aarti and spring festivals",
        seasonalConnection: "Spring season represents spiritual awakening and renewal"
      }
    },
    ambientSounds: [
      {
        name: "Temple Bells",
        url: "/sounds/vasanta/temple-bells.mp3",
        volume: 0.3,
        culturalContext: {
          description: "Sacred temple bells ringing in morning breeze",
          significance: "Bells are believed to ward off negative energies",
          ritualUse: "Used during puja and aarti ceremonies",
          seasonalConnection: "Morning bells welcome the spring dawn"
        }
      }
    ]
  },
  grishma: { // Summer (May-June)
    primarySound: {
      name: "Afternoon Veena",
      url: "/sounds/grishma/afternoon-veena.mp3",
      volume: 0.4,
      culturalContext: {
        description: "Classical veena performance in afternoon raga",
        significance: "Represents the intensity and clarity of summer",
        ritualUse: "Played during afternoon meditation sessions",
        seasonalConnection: "Summer afternoon ragas enhance spiritual focus"
      }
    },
    ambientSounds: [
      {
        name: "Summer Birds",
        url: "/sounds/grishma/summer-birds.mp3",
        volume: 0.2,
        culturalContext: {
          description: "Sounds of native birds during summer",
          significance: "Birds are considered divine messengers",
          seasonalConnection: "Their songs mark the peak of summer day"
        }
      }
    ]
  },
  varsha: { // Monsoon (July-August)
    primarySound: {
      name: "Megh Malhar",
      url: "/sounds/varsha/megh-malhar.mp3",
      volume: 0.4,
      culturalContext: {
        description: "Traditional raga associated with rain",
        significance: "Celebrates the life-giving monsoon rains",
        ritualUse: "Performed during monsoon festivals",
        seasonalConnection: "This raga is believed to invoke rain"
      }
    },
    ambientSounds: [
      {
        name: "Peaceful Rain",
        url: "/sounds/varsha/peaceful-rain.mp3",
        volume: 0.3,
        culturalContext: {
          description: "Gentle monsoon rain sounds",
          significance: "Rain represents divine blessing",
          seasonalConnection: "Monsoon brings renewal and growth"
        }
      }
    ]
  },
  sharad: { // Autumn (September-October)
    primarySound: {
      name: "Evening Flute",
      url: "/sounds/sharad/evening-flute.mp3",
      volume: 0.4,
      culturalContext: {
        description: "Sacred flute music in evening raga",
        significance: "Reminiscent of Lord Krishna's divine flute",
        ritualUse: "Played during evening aarti",
        seasonalConnection: "Autumn evenings are traditionally for devotional music"
      }
    },
    ambientSounds: [
      {
        name: "Peaceful Evening",
        url: "/sounds/sharad/peaceful-evening.mp3",
        volume: 0.2,
        culturalContext: {
          description: "Ambient sounds of temple evening",
          significance: "Evening time is considered sacred",
          seasonalConnection: "Autumn brings clarity and peace"
        }
      }
    ]
  },
  hemanta: { // Pre-winter (November-December)
    primarySound: {
      name: "Morning Mantras",
      url: "/sounds/hemanta/morning-mantras.mp3",
      volume: 0.4,
      culturalContext: {
        description: "Sacred morning chants and mantras",
        significance: "Morning prayers in the serene winter dawn",
        ritualUse: "Part of morning meditation practice",
        seasonalConnection: "Winter mornings are ideal for spiritual practice"
      }
    },
    ambientSounds: [
      {
        name: "Temple Ambience",
        url: "/sounds/hemanta/temple-ambience.mp3",
        volume: 0.2,
        culturalContext: {
          description: "Early morning temple atmosphere",
          significance: "Sacred morning atmosphere",
          seasonalConnection: "Pre-winter mornings are deeply spiritual"
        }
      }
    ]
  },
  shishira: { // Winter (January-February)
    primarySound: {
      name: "Night Bhajan",
      url: "/sounds/shishira/night-bhajan.mp3",
      volume: 0.4,
      culturalContext: {
        description: "Traditional evening devotional songs",
        significance: "Evening prayers during winter",
        ritualUse: "Sung during evening aarti",
        seasonalConnection: "Winter evenings are for collective worship"
      }
    },
    ambientSounds: [
      {
        name: "Evening Bells",
        url: "/sounds/shishira/evening-bells.mp3",
        volume: 0.2,
        culturalContext: {
          description: "Temple bells in winter evening",
          significance: "Evening aarti bells",
          seasonalConnection: "Winter evening worship is deeply traditional"
        }
      }
    ]
  }
};
