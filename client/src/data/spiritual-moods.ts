import { SpiritualMood, MoodMusic } from '@/types/mood-music';

export const spiritualMoods: SpiritualMood[] = [
  {
    id: 'meditation',
    name: 'Meditation & Contemplation',
    description: 'Deep meditative states and inner reflection',
    color: '#4A90E2',
    icon: 'brain',
    purpose: 'Achieve deep meditation and inner peace',
    benefits: [
      'Enhanced concentration',
      'Stress relief',
      'Mental clarity',
      'Spiritual awakening'
    ]
  },
  {
    id: 'devotion',
    name: 'Devotional & Bhakti',
    description: 'Express love and devotion to the divine',
    color: '#FF6B9D',
    icon: 'heart',
    purpose: 'Cultivate devotion and surrender',
    benefits: [
      'Emotional purification',
      'Divine connection',
      'Heart opening',
      'Surrender to higher will'
    ]
  },
  {
    id: 'chanting',
    name: 'Mantra & Chanting',
    description: 'Sacred sound vibrations and mantras',
    color: '#FFB347',
    icon: 'mic',
    purpose: 'Harness the power of sacred sound',
    benefits: [
      'Energy purification',
      'Chakra alignment',
      'Mind stabilization',
      'Spiritual protection'
    ]
  },
  {
    id: 'worship',
    name: 'Worship & Puja',
    description: 'Traditional temple worship and ceremonies',
    color: '#98D8C8',
    icon: 'church',
    purpose: 'Support ritual worship and ceremonies',
    benefits: [
      'Ritual enhancement',
      'Sacred atmosphere',
      'Community connection',
      'Divine blessings'
    ]
  },
  {
    id: 'healing',
    name: 'Healing & Restoration',
    description: 'Therapeutic sounds for physical and emotional healing',
    color: '#A8E6CF',
    icon: 'heart-pulse',
    purpose: 'Promote healing and restoration',
    benefits: [
      'Physical healing',
      'Emotional balance',
      'Energy restoration',
      'Trauma release'
    ]
  },
  {
    id: 'study',
    name: 'Study & Learning',
    description: 'Background music for spiritual study and learning',
    color: '#DDBDF1',
    icon: 'book-open',
    purpose: 'Enhance learning and comprehension',
    benefits: [
      'Improved focus',
      'Better retention',
      'Calm alertness',
      'Knowledge absorption'
    ]
  },
  {
    id: 'celebration',
    name: 'Festival & Celebration',
    description: 'Joyful music for festivals and celebrations',
    color: '#FFD93D',
    icon: 'party-popper',
    purpose: 'Create festive and celebratory atmosphere',
    benefits: [
      'Joy and happiness',
      'Community bonding',
      'Energy elevation',
      'Gratitude expression'
    ]
  },
  {
    id: 'peace',
    name: 'Peace & Tranquility',
    description: 'Gentle sounds for peace and relaxation',
    color: '#B8E6B8',
    icon: 'leaf',
    purpose: 'Cultivate inner peace and serenity',
    benefits: [
      'Deep relaxation',
      'Anxiety relief',
      'Inner calm',
      'Peaceful mind'
    ]
  }
];

export const moodMusicLibrary: MoodMusic[] = [
  // Meditation & Contemplation
  {
    id: 'om-meditation',
    moodId: 'meditation',
    title: 'Sacred Om Chanting',
    artist: 'Temple Singers',
    duration: '12:00',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    volume: 0.4,
    description: 'Deep Om chanting for meditation',
    culturalContext: {
      tradition: 'Vedic',
      significance: 'Om is the primordial sound of creation',
      ritualUse: 'Opening and closing meditations',
      spiritualBenefits: [
        'Connects with universal consciousness',
        'Balances chakras',
        'Calms the mind',
        'Awakens inner awareness'
      ]
    },
    tags: ['om', 'chanting', 'deep', 'traditional'],
    isActive: true
  },
  {
    id: 'tibetan-bowls',
    moodId: 'meditation',
    title: 'Tibetan Singing Bowls',
    artist: 'Mountain Monastery',
    duration: '15:30',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    volume: 0.3,
    description: 'Healing vibrations of Tibetan bowls',
    culturalContext: {
      tradition: 'Tibetan Buddhist',
      significance: 'Sacred healing instruments',
      ritualUse: 'Meditation and healing ceremonies',
      spiritualBenefits: [
        'Clears energy blocks',
        'Induces deep relaxation',
        'Balances chakras',
        'Promotes healing'
      ]
    },
    tags: ['tibetan', 'bowls', 'healing', 'meditation'],
    isActive: true
  },

  // Devotional & Bhakti
  {
    id: 'hanuman-chalisa',
    moodId: 'devotion',
    title: 'Hanuman Chalisa',
    artist: 'Devotional Singers',
    duration: '8:45',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    volume: 0.5,
    description: 'Traditional Hanuman Chalisa recitation',
    culturalContext: {
      tradition: 'Hindu Devotional',
      significance: 'Powerful prayer to Lord Hanuman',
      ritualUse: 'Tuesday worship and protection rituals',
      spiritualBenefits: [
        'Divine protection',
        'Strength and courage',
        'Obstacle removal',
        'Spiritual empowerment'
      ]
    },
    tags: ['hanuman', 'chalisa', 'protection', 'devotion'],
    isActive: true
  },
  {
    id: 'krishna-bhajan',
    moodId: 'devotion',
    title: 'Krishna Bhajan Medley',
    artist: 'Bhakti Singers',
    duration: '18:20',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    volume: 0.45,
    description: 'Beautiful Krishna bhajans collection',
    culturalContext: {
      tradition: 'Bhakti Yoga',
      significance: 'Songs of divine love for Krishna',
      ritualUse: 'Bhajan sessions and satsang',
      spiritualBenefits: [
        'Heart purification',
        'Divine love cultivation',
        'Ego dissolution',
        'Blissful states'
      ]
    },
    tags: ['krishna', 'bhajan', 'love', 'devotion'],
    isActive: true
  },

  // Mantra & Chanting
  {
    id: 'gayatri-mantra',
    moodId: 'chanting',
    title: 'Gayatri Mantra',
    artist: 'Vedic Chanters',
    duration: '10:15',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    volume: 0.4,
    description: 'Sacred Gayatri Mantra chanting',
    culturalContext: {
      tradition: 'Vedic',
      significance: 'Most sacred mantra in Hinduism',
      ritualUse: 'Daily prayers and sunrise worship',
      spiritualBenefits: [
        'Intellectual illumination',
        'Spiritual awakening',
        'Protection from negative forces',
        'Enhanced wisdom'
      ]
    },
    tags: ['gayatri', 'mantra', 'sacred', 'vedic'],
    isActive: true
  },
  {
    id: 'maha-mantra',
    moodId: 'chanting',
    title: 'Hare Krishna Maha Mantra',
    artist: 'Kirtan Group',
    duration: '22:10',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    volume: 0.5,
    description: 'Energetic Hare Krishna chanting',
    culturalContext: {
      tradition: 'Gaudiya Vaishnava',
      significance: 'Great mantra for liberation',
      ritualUse: 'Kirtan and congregational chanting',
      spiritualBenefits: [
        'Spiritual purification',
        'Divine consciousness',
        'Blissful transcendence',
        'Liberation from material bondage'
      ]
    },
    tags: ['hare-krishna', 'maha-mantra', 'kirtan', 'liberation'],
    isActive: true
  },

  // Worship & Puja
  {
    id: 'morning-aarti',
    moodId: 'worship',
    title: 'Morning Aarti Collection',
    artist: 'Temple Priests',
    duration: '16:30',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
    volume: 0.6,
    description: 'Traditional morning worship songs',
    culturalContext: {
      tradition: 'Temple Worship',
      significance: 'Sacred morning prayers',
      ritualUse: 'Daily temple morning ceremonies',
      spiritualBenefits: [
        'Divine blessings',
        'Positive day beginning',
        'Spiritual connectivity',
        'Sacred atmosphere'
      ]
    },
    tags: ['aarti', 'morning', 'worship', 'temple'],
    isActive: true
  },

  // Healing & Restoration
  {
    id: 'healing-frequencies',
    moodId: 'healing',
    title: '528Hz Love Frequency',
    artist: 'Sound Healers',
    duration: '20:00',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    volume: 0.3,
    description: 'DNA repair and love frequency healing',
    culturalContext: {
      tradition: 'Sound Therapy',
      significance: 'Healing frequency for cellular repair',
      ritualUse: 'Healing sessions and energy work',
      spiritualBenefits: [
        'Physical healing',
        'DNA repair',
        'Love vibration',
        'Energy restoration'
      ]
    },
    tags: ['528hz', 'healing', 'frequency', 'restoration'],
    isActive: true
  },

  // Study & Learning
  {
    id: 'sanskrit-chants',
    moodId: 'study',
    title: 'Sanskrit Study Chants',
    artist: 'Sanskrit Scholars',
    duration: '14:20',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
    volume: 0.35,
    description: 'Gentle Sanskrit chants for study',
    culturalContext: {
      tradition: 'Vedic Education',
      significance: 'Sacred language vibrations',
      ritualUse: 'Study sessions and learning',
      spiritualBenefits: [
        'Enhanced concentration',
        'Better memory',
        'Spiritual knowledge',
        'Mental clarity'
      ]
    },
    tags: ['sanskrit', 'study', 'learning', 'concentration'],
    isActive: true
  },

  // Festival & Celebration
  {
    id: 'festival-celebration',
    moodId: 'celebration',
    title: 'Diwali Celebration Songs',
    artist: 'Festival Ensemble',
    duration: '19:45',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
    volume: 0.7,
    description: 'Joyful Diwali celebration music',
    culturalContext: {
      tradition: 'Hindu Festivals',
      significance: 'Victory of light over darkness',
      ritualUse: 'Festival celebrations and gatherings',
      spiritualBenefits: [
        'Joy and happiness',
        'Community bonding',
        'Gratitude expression',
        'Positive energy'
      ]
    },
    tags: ['diwali', 'festival', 'celebration', 'joy'],
    isActive: true
  },

  // Peace & Tranquility
  {
    id: 'nature-peace',
    moodId: 'peace',
    title: 'Temple Garden Sounds',
    artist: 'Nature Recordings',
    duration: '25:00',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3',
    volume: 0.3,
    description: 'Peaceful temple garden ambiance',
    culturalContext: {
      tradition: 'Natural Harmony',
      significance: 'Connection with divine nature',
      ritualUse: 'Meditation and relaxation',
      spiritualBenefits: [
        'Deep peace',
        'Nature connection',
        'Stress relief',
        'Mental tranquility'
      ]
    },
    tags: ['nature', 'peace', 'garden', 'tranquil'],
    isActive: true
  }
];