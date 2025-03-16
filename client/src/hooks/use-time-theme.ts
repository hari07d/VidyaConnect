import { useState, useEffect } from 'react';

type TimeTheme = {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  gradient: string;
};

const themes: Record<string, TimeTheme> = {
  morning: {
    primary: '#FF6B6B',
    secondary: '#4ECDC4',
    accent: '#FFE66D',
    background: 'from-orange-50 via-yellow-50 to-blue-50',
    gradient: 'from-purple-700 via-purple-600 to-purple-800',
  },
  afternoon: {
    primary: '#FF851B',
    secondary: '#7FDBFF',
    accent: '#FFD700',
    background: 'from-blue-50 via-white to-blue-50',
    gradient: 'from-orange-600 via-yellow-500 to-orange-600',
  },
  evening: {
    primary: '#B10DC9',
    secondary: '#FF4136',
    accent: '#FF851B',
    background: 'from-purple-50 via-pink-50 to-red-50',
    gradient: 'from-purple-800 via-pink-700 to-purple-900',
  },
  night: {
    primary: '#001F3F',
    secondary: '#0074D9',
    accent: '#7FDBFF',
    background: 'from-gray-900 via-blue-900 to-gray-900',
    gradient: 'from-blue-900 via-indigo-800 to-blue-900',
  },
};

export function useTimeTheme() {
  const [currentTheme, setCurrentTheme] = useState<TimeTheme>(themes.morning);

  useEffect(() => {
    const updateTheme = () => {
      const hour = new Date().getHours();
      let theme: TimeTheme;

      if (hour >= 5 && hour < 12) {
        theme = themes.morning;
      } else if (hour >= 12 && hour < 17) {
        theme = themes.afternoon;
      } else if (hour >= 17 && hour < 20) {
        theme = themes.evening;
      } else {
        theme = themes.night;
      }

      setCurrentTheme(theme);
    };

    updateTheme();
    const interval = setInterval(updateTheme, 60000); // Check every minute

    return () => clearInterval(interval);
  }, []);

  return currentTheme;
}
