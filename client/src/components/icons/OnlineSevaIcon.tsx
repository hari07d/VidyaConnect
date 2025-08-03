import React from 'react';

interface OnlineSevaIconProps {
  className?: string;
}

export const OnlineSevaIcon: React.FC<OnlineSevaIconProps> = ({ className = "h-10 w-10" }) => {
  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Advanced gradients for modern look */}
        <radialGradient id="flameGradientOnline" cx="50%" cy="20%" r="80%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="1" />
          <stop offset="50%" stopColor="currentColor" stopOpacity="0.8" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.5" />
        </radialGradient>
        
        <linearGradient id="handGradientOnline" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="1" />
          <stop offset="50%" stopColor="currentColor" stopOpacity="0.8" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.7" />
        </linearGradient>
        
        <radialGradient id="glowGradientOnline" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.15" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>

        {/* Advanced shadow filters */}
        <filter id="dropShadowOnline" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.25"/>
        </filter>
        
        <filter id="innerGlowOnline" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.2" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {/* Background glow effect */}
      <circle cx="60" cy="60" r="50" fill="url(#glowGradientOnline)" opacity="0.6"/>
      
      {/* Cupped hands - more stylized and elegant */}
      <path
        d="M25 70 C25 62, 30 55, 37 55 L50 55 C55 55, 60 58, 60 63 L60 75 C60 82, 55 87, 50 87 L37 87 C30 87, 25 82, 25 75 Z"
        fill="url(#handGradientOnline)"
        filter="url(#dropShadowOnline)"
      />
      
      <path
        d="M60 63 C60 58, 65 55, 70 55 L83 55 C90 55, 95 62, 95 70 L95 75 C95 82, 90 87, 83 87 L70 87 C65 87, 60 82, 60 75 Z"
        fill="url(#handGradientOnline)"
        filter="url(#dropShadowOnline)"
      />
      
      {/* Hand details for more realism */}
      <path
        d="M30 65 C35 65, 40 68, 45 72"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.3"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M75 72 C80 68, 85 65, 90 65"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.3"
        fill="none"
        strokeLinecap="round"
      />
      
      {/* Sacred flame - elegant and spiritual */}
      <path
        d="M60 25 C58 30, 55 37, 53 45 C52 52, 52 58, 55 63 C58 67, 62 70, 60 70 C58 70, 62 67, 65 63 C68 58, 68 52, 67 45 C65 37, 62 30, 60 25 Z"
        fill="url(#flameGradientOnline)"
        filter="url(#innerGlowOnline)"
      />
      
      {/* Inner flame layers */}
      <path
        d="M60 30 C59 34, 57 39, 56 44 C55 48, 55 52, 57 55 C59 58, 61 60, 60 60 C59 60, 61 58, 63 55 C65 52, 65 48, 64 44 C63 39, 61 34, 60 30 Z"
        fill="currentColor"
        opacity="0.7"
      />
      
      <path
        d="M60 35 C59 37, 58 40, 57 43 C57 45, 57 47, 58 49 C59 51, 60 52, 60 52 C60 52, 61 51, 62 49 C63 47, 63 45, 63 43 C62 40, 61 37, 60 35 Z"
        fill="currentColor"
        opacity="0.5"
      />
      
      {/* Bright flame center */}
      <ellipse cx="60" cy="45" rx="2" ry="8" fill="white" opacity="0.9"/>
      <ellipse cx="60" cy="42" rx="1" ry="4" fill="white" opacity="1"/>
      
      {/* Spiritual energy emanating from flame */}
      <path
        d="M50 50 C52 48, 54 46, 56 44"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeOpacity="0.4"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M70 50 C68 48, 66 46, 64 44"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeOpacity="0.4"
        fill="none"
        strokeLinecap="round"
      />
      
      {/* Connection between hands and flame - energy flow */}
      <path
        d="M45 68 C50 60, 55 52, 60 50"
        stroke="currentColor"
        strokeWidth="2"
        strokeOpacity="0.3"
        fill="none"
        strokeLinecap="round"
        filter="url(#innerGlowOnline)"
      />
      <path
        d="M75 68 C70 60, 65 52, 60 50"
        stroke="currentColor"
        strokeWidth="2"
        strokeOpacity="0.3"
        fill="none"
        strokeLinecap="round"
        filter="url(#innerGlowOnline)"
      />
      
      {/* Spiritual dots representing divine energy */}
      <circle cx="45" cy="55" r="1.2" fill="currentColor" opacity="0.5" filter="url(#innerGlowOnline)"/>
      <circle cx="75" cy="55" r="1.2" fill="currentColor" opacity="0.5" filter="url(#innerGlowOnline)"/>
      <circle cx="52" cy="48" r="0.8" fill="currentColor" opacity="0.4"/>
      <circle cx="68" cy="48" r="0.8" fill="currentColor" opacity="0.4"/>
      <circle cx="48" cy="62" r="1" fill="currentColor" opacity="0.3"/>
      <circle cx="72" cy="62" r="1" fill="currentColor" opacity="0.3"/>
      
      {/* Subtle lotus petals around the base */}
      <path
        d="M45 75 C50 70, 55 68, 60 68 C65 68, 70 70, 75 75"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.2"
        fill="none"
        strokeLinecap="round"
      />
      
      {/* Outer spiritual aura */}
      <circle cx="60" cy="60" r="55" fill="none" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.08"/>
    </svg>
  );
};