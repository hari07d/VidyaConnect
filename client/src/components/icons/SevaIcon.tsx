import React from 'react';

interface SevaIconProps {
  className?: string;
}

export const SevaIcon: React.FC<SevaIconProps> = ({ className = "h-6 w-6" }) => {
  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Advanced gradients for modern look */}
        <radialGradient id="flameGradient" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="1" />
          <stop offset="40%" stopColor="currentColor" stopOpacity="0.8" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.4" />
        </radialGradient>
        
        <linearGradient id="handGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.95" />
          <stop offset="50%" stopColor="currentColor" stopOpacity="0.8" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.65" />
        </linearGradient>
        
        <radialGradient id="glowGradient" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.3" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>

        {/* Advanced shadow filters */}
        <filter id="dropShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.2"/>
        </filter>
        
        <filter id="innerGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {/* Background glow effect */}
      <circle cx="60" cy="60" r="45" fill="url(#glowGradient)" opacity="0.6"/>
      
      {/* Left hand - anatomically correct and detailed */}
      <path
        d="M20 75 C20 68, 24 62, 30 62 L42 62 C46 62, 50 65, 52 69 L54 73 C55 76, 54 78, 52 79 L50 80 C47 81, 45 80, 44 77 L43 75 C42 72, 39 70, 36 70 L30 70 C26 70, 24 73, 24 77 L24 87 C24 91, 26 93, 30 93 L36 93 C39 93, 42 92, 43 89 L44 86 C45 83, 47 82, 50 83 L52 84 C54 85, 55 88, 54 91 L52 95 C50 99, 46 102, 42 102 L30 102 C24 102, 20 98, 20 92 Z"
        fill="url(#handGradient)"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeOpacity="0.2"
        filter="url(#dropShadow)"
      />
      
      {/* Right hand - mirror of left hand */}
      <path
        d="M100 75 C100 68, 96 62, 90 62 L78 62 C74 62, 70 65, 68 69 L66 73 C65 76, 66 78, 68 79 L70 80 C73 81, 75 80, 76 77 L77 75 C78 72, 81 70, 84 70 L90 70 C94 70, 96 73, 96 77 L96 87 C96 91, 94 93, 90 93 L84 93 C81 93, 78 92, 77 89 L76 86 C75 83, 73 82, 70 83 L68 84 C66 85, 65 88, 66 91 L68 95 C70 99, 74 102, 78 102 L90 102 C96 102, 100 98, 100 92 Z"
        fill="url(#handGradient)"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeOpacity="0.2"
        filter="url(#dropShadow)"
      />
      
      {/* Sacred flame - multiple layers for depth */}
      <path
        d="M60 15 C57 20, 52 28, 50 38 C49 45, 49 52, 52 58 C55 64, 59 67, 60 67 C61 67, 65 64, 68 58 C71 52, 71 45, 70 38 C68 28, 63 20, 60 15 Z"
        fill="url(#flameGradient)"
        filter="url(#innerGlow)"
      />
      
      {/* Flame outer layer */}
      <path
        d="M60 18 C58 22, 55 28, 54 35 C53 40, 53 45, 55 49 C57 53, 59 55, 60 55 C61 55, 63 53, 65 49 C67 45, 67 40, 66 35 C65 28, 62 22, 60 18 Z"
        fill="currentColor"
        opacity="0.6"
      />
      
      {/* Flame inner core */}
      <path
        d="M60 25 C59 28, 57 32, 56 36 C56 39, 56 42, 57 44 C58 46, 59 47, 60 47 C61 47, 62 46, 63 44 C64 42, 64 39, 64 36 C63 32, 61 28, 60 25 Z"
        fill="currentColor"
        opacity="0.4"
      />
      
      {/* Bright flame center */}
      <ellipse cx="60" cy="40" rx="2.5" ry="6" fill="white" opacity="0.8"/>
      <ellipse cx="60" cy="38" rx="1" ry="3" fill="white" opacity="1"/>
      
      {/* Energy connecting hands to flame */}
      <path
        d="M42 80 C48 75, 52 70, 56 65 C57 64, 58 63, 60 63 C62 63, 63 64, 64 65 C68 70, 72 75, 78 80"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeOpacity="0.4"
        fill="none"
        strokeLinecap="round"
        filter="url(#innerGlow)"
      />
      
      {/* Sacred geometry - subtle lotus petals around flame */}
      <path
        d="M50 55 C52 50, 55 48, 60 48 C65 48, 68 50, 70 55"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.3"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M52 58 C54 53, 57 51, 60 51 C63 51, 66 53, 68 58"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeOpacity="0.25"
        fill="none"
        strokeLinecap="round"
      />
      
      {/* Spiritual energy dots - representing divine blessings */}
      <circle cx="45" cy="60" r="1.5" fill="currentColor" opacity="0.5" filter="url(#innerGlow)"/>
      <circle cx="75" cy="60" r="1.5" fill="currentColor" opacity="0.5" filter="url(#innerGlow)"/>
      <circle cx="52" cy="55" r="1" fill="currentColor" opacity="0.4"/>
      <circle cx="68" cy="55" r="1" fill="currentColor" opacity="0.4"/>
      <circle cx="48" cy="65" r="0.8" fill="currentColor" opacity="0.3"/>
      <circle cx="72" cy="65" r="0.8" fill="currentColor" opacity="0.3"/>
      
      {/* Subtle aura around entire icon */}
      <circle cx="60" cy="60" r="50" fill="none" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.1"/>
    </svg>
  );
};

export default SevaIcon;