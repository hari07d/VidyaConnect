import { useState, useEffect } from 'react';

export type TempleTheme = {
  name: string;
  label: string;
  primary: string;
  accent: string;
  background: string;
  text: string;
  border: string;
  muted: string;
  gradient: string;
};

export const templeThemes: Record<string, TempleTheme> = {
  krishna: {
    name: 'krishna',
    label: 'Krishna Theme',
    primary: '#2D5A88',
    accent: '#FFC107',
    background: 'from-blue-900 via-blue-800 to-blue-900',
    text: 'text-blue-50',
    border: 'border-blue-600',
    muted: 'text-blue-200',
    gradient: 'from-blue-600 via-blue-500 to-blue-600',
  },
  vishnu: {
    name: 'vishnu',
    label: 'Vishnu Theme',
    primary: '#388E3C',
    accent: '#FFD700',
    background: 'from-green-900 via-green-800 to-green-900',
    text: 'text-green-50',
    border: 'border-green-600',
    muted: 'text-green-200',
    gradient: 'from-green-600 via-green-500 to-green-600',
  },
  shiva: {
    name: 'shiva',
    label: 'Shiva Theme',
    primary: '#7B1FA2',
    accent: '#FF9800',
    background: 'from-purple-900 via-purple-800 to-purple-900',
    text: 'text-purple-50',
    border: 'border-purple-600',
    muted: 'text-purple-200',
    gradient: 'from-purple-600 via-purple-500 to-purple-600',
  },
  saraswati: {
    name: 'saraswati',
    label: 'Saraswati Theme',
    primary: '#FFFFFF',
    accent: '#FFC107',
    background: 'from-yellow-50 via-white to-yellow-50',
    text: 'text-gray-900',
    border: 'border-yellow-200',
    muted: 'text-gray-600',
    gradient: 'from-yellow-200 via-yellow-100 to-yellow-200',
  },
  hanuman: {
    name: 'hanuman',
    label: 'Hanuman Theme',
    primary: '#D32F2F',
    accent: '#FFD700',
    background: 'from-red-900 via-red-800 to-red-900',
    text: 'text-red-50',
    border: 'border-red-600',
    muted: 'text-red-200',
    gradient: 'from-red-600 via-red-500 to-red-600',
  },
};

export function useTempleTheme() {
  const [currentTheme, setCurrentTheme] = useState<TempleTheme>(() => {
    const saved = localStorage.getItem('temple-theme');
    return saved ? templeThemes[saved] : templeThemes.krishna;
  });

  useEffect(() => {
    localStorage.setItem('temple-theme', currentTheme.name);
    // Update CSS variables
    document.documentElement.style.setProperty('--primary', currentTheme.primary);
    document.documentElement.style.setProperty('--accent', currentTheme.accent);
  }, [currentTheme]);

  return {
    currentTheme,
    setCurrentTheme,
    themes: templeThemes,
  };
}
