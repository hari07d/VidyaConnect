import { useState, useEffect } from 'react';

type SeasonTheme = {
  primary: string;
  secondary: string;
  accent: string;
  gradient: string;
  background: string;
  borderColor: string;
  textColor: string;
};

const seasons: Record<string, SeasonTheme> = {
  vasanta: { // Spring (March-April)
    primary: '#FF6B6B',
    secondary: '#4ECDC4',
    accent: '#FFE66D',
    gradient: 'from-pink-500 via-rose-400 to-pink-500',
    background: 'bg-gradient-to-r from-pink-50 via-red-50 to-orange-50',
    borderColor: 'border-pink-300',
    textColor: 'text-pink-900'
  },
  grishma: { // Summer (May-June)
    primary: '#FF851B',
    secondary: '#7FDBFF',
    accent: '#FFD700',
    gradient: 'from-orange-500 via-amber-400 to-orange-500',
    background: 'bg-gradient-to-r from-orange-50 via-amber-50 to-yellow-50',
    borderColor: 'border-orange-300',
    textColor: 'text-orange-900'
  },
  varsha: { // Monsoon (July-August)
    primary: '#2D5A27',
    secondary: '#00A699',
    accent: '#89D99D',
    gradient: 'from-emerald-600 via-teal-500 to-emerald-600',
    background: 'bg-gradient-to-r from-emerald-50 via-teal-50 to-green-50',
    borderColor: 'border-emerald-300',
    textColor: 'text-emerald-900'
  },
  sharad: { // Autumn (September-October)
    primary: '#D4AF37',
    secondary: '#B8860B',
    accent: '#DAA520',
    gradient: 'from-amber-600 via-yellow-500 to-amber-600',
    background: 'bg-gradient-to-r from-amber-50 via-yellow-50 to-orange-50',
    borderColor: 'border-amber-300',
    textColor: 'text-amber-900'
  },
  hemanta: { // Pre-winter (November-December)
    primary: '#702963',
    secondary: '#D8BFD8',
    accent: '#DDA0DD',
    gradient: 'from-purple-600 via-fuchsia-500 to-purple-600',
    background: 'bg-gradient-to-r from-purple-50 via-fuchsia-50 to-pink-50',
    borderColor: 'border-purple-300',
    textColor: 'text-purple-900'
  },
  shishira: { // Winter (January-February)
    primary: '#4682B4',
    secondary: '#B0C4DE',
    accent: '#87CEEB',
    gradient: 'from-blue-600 via-sky-500 to-blue-600',
    background: 'bg-gradient-to-r from-blue-50 via-sky-50 to-indigo-50',
    borderColor: 'border-blue-300',
    textColor: 'text-blue-900'
  },
};

// For development/preview purposes
const PREVIEW_SEASON = 'varsha'; // Set to July-August season

export function useSeasonTheme() {
  const [currentSeason, setCurrentSeason] = useState<SeasonTheme>(seasons.vasanta);

  useEffect(() => {
    const updateSeason = () => {
      // Force Varsha (Monsoon) season for preview
      if (PREVIEW_SEASON) {
        setCurrentSeason(seasons[PREVIEW_SEASON]);
        return;
      }

      const date = new Date();
      const month = date.getMonth();

      // Hindu traditional seasons (approximate Gregorian calendar mapping)
      let season: SeasonTheme;
      if (month >= 2 && month < 4) {
        season = seasons.vasanta; // Spring (March-April)
      } else if (month >= 4 && month < 6) {
        season = seasons.grishma; // Summer (May-June)
      } else if (month >= 6 && month < 8) {
        season = seasons.varsha; // Monsoon (July-August)
      } else if (month >= 8 && month < 10) {
        season = seasons.sharad; // Autumn (September-October)
      } else if (month >= 10 && month < 12) {
        season = seasons.hemanta; // Pre-winter (November-December)
      } else {
        season = seasons.shishira; // Winter (January-February)
      }

      setCurrentSeason(season);
    };

    updateSeason();
    // Check season daily
    const interval = setInterval(updateSeason, 86400000);

    return () => clearInterval(interval);
  }, []);

  return currentSeason;
}