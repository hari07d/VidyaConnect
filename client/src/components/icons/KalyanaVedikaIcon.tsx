import React from 'react';

interface KalyanaVedikaIconProps {
  className?: string;
}

export const KalyanaVedikaIcon: React.FC<KalyanaVedikaIconProps> = ({ className = "h-12 w-12" }) => {
  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Enhanced gradients for better visibility */}
        <radialGradient id="flameGradientKalyana" cx="50%" cy="20%" r="80%">
          <stop offset="0%" stopColor="#DC2626" stopOpacity="1" />
          <stop offset="50%" stopColor="#EF4444" stopOpacity="1" />
          <stop offset="100%" stopColor="#F87171" stopOpacity="0.9" />
        </radialGradient>
        
        <linearGradient id="platformGradientKalyana" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6D28D9" stopOpacity="1" />
          <stop offset="50%" stopColor="#7C3AED" stopOpacity="1" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.95" />
        </linearGradient>
        
        <radialGradient id="backgroundGlow" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.1" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>

        {/* Filters for depth and glow */}
        <filter id="dropShadowKalyana" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="3" stdDeviation="2" floodOpacity="0.3"/>
        </filter>
        
        <filter id="innerGlowKalyana" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {/* Enhanced background glow effect */}
      <circle cx="60" cy="60" r="50" fill="url(#backgroundGlow)" opacity="0.8"/>
      <circle cx="60" cy="60" r="45" fill="white" opacity="0.1"/>
      
      {/* Enhanced platform base - bottom tier with stronger visibility */}
      <rect
        x="22"
        y="68"
        width="76"
        height="14"
        rx="7"
        fill="url(#platformGradientKalyana)"
        filter="url(#dropShadowKalyana)"
        stroke="white"
        strokeWidth="0.5"
        strokeOpacity="0.3"
      />
      
      {/* Enhanced middle platform tier */}
      <rect
        x="28"
        y="56"
        width="64"
        height="14"
        rx="7"
        fill="url(#platformGradientKalyana)"
        filter="url(#dropShadowKalyana)"
        stroke="white"
        strokeWidth="0.5"
        strokeOpacity="0.4"
      />
      
      {/* Enhanced top platform tier */}
      <rect
        x="34"
        y="44"
        width="52"
        height="14"
        rx="7"
        fill="url(#platformGradientKalyana)"
        filter="url(#dropShadowKalyana)"
        stroke="white"
        strokeWidth="0.5"
        strokeOpacity="0.5"
      />
      
      {/* Platform decorative details */}
      <rect
        x="25"
        y="68"
        width="70"
        height="2"
        rx="1"
        fill="white"
        opacity="0.3"
      />
      <rect
        x="30"
        y="58"
        width="60"
        height="2"
        rx="1"
        fill="white"
        opacity="0.3"
      />
      <rect
        x="35"
        y="48"
        width="50"
        height="2"
        rx="1"
        fill="white"
        opacity="0.3"
      />
      
      {/* Enhanced sacred flame - larger and more prominent */}
      <path
        d="M60 20 C58 26, 54 32, 52 40 C50 48, 50 56, 54 61 C58 66, 63 69, 60 69 C57 69, 62 66, 66 61 C70 56, 70 48, 68 40 C66 32, 62 26, 60 20 Z"
        fill="url(#flameGradientKalyana)"
        filter="url(#innerGlowKalyana)"
        stroke="#DC2626"
        strokeWidth="0.5"
        strokeOpacity="0.3"
      />
      
      {/* Inner flame layers for depth */}
      <path
        d="M60 30 C59 34, 57 38, 56 43 C55 47, 55 51, 57 54 C59 57, 61 59, 60 59 C59 59, 61 57, 63 54 C65 51, 65 47, 64 43 C63 38, 61 34, 60 30 Z"
        fill="#EF4444"
        opacity="0.8"
      />
      
      <path
        d="M60 35 C59 37, 58 40, 57 43 C57 45, 57 47, 58 49 C59 51, 60 52, 60 52 C60 52, 61 51, 62 49 C63 47, 63 45, 63 43 C62 40, 61 37, 60 35 Z"
        fill="#FCA5A5"
        opacity="0.7"
      />
      
      {/* Bright flame center */}
      <ellipse cx="60" cy="44" rx="2" ry="6" fill="#FEF2F2" opacity="0.9"/>
      <ellipse cx="60" cy="42" rx="1" ry="3" fill="white" opacity="1"/>
      
      {/* Decorative elements around platform */}
      <circle cx="20" cy="75" r="2" fill="url(#platformGradientKalyana)" opacity="0.4"/>
      <circle cx="100" cy="75" r="2" fill="url(#platformGradientKalyana)" opacity="0.4"/>
      <circle cx="25" cy="55" r="1.5" fill="url(#flameGradientKalyana)" opacity="0.3"/>
      <circle cx="95" cy="55" r="1.5" fill="url(#flameGradientKalyana)" opacity="0.3"/>
      
      {/* Spiritual energy dots */}
      <circle cx="45" cy="45" r="1" fill="#EF4444" opacity="0.5"/>
      <circle cx="75" cy="45" r="1" fill="#EF4444" opacity="0.5"/>
      <circle cx="40" cy="65" r="1.2" fill="url(#platformGradientKalyana)" opacity="0.4"/>
      <circle cx="80" cy="65" r="1.2" fill="url(#platformGradientKalyana)" opacity="0.4"/>
      
      {/* Subtle mandala pattern around base */}
      <path
        d="M30 85 C40 80, 50 78, 60 78 C70 78, 80 80, 90 85"
        stroke="url(#platformGradientKalyana)"
        strokeWidth="1"
        strokeOpacity="0.3"
        fill="none"
        strokeLinecap="round"
      />
      
      {/* Outer spiritual aura */}
      <circle cx="60" cy="60" r="55" fill="none" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.08"/>
      
      {/* Platform shadow effects for 3D look */}
      <ellipse cx="60" cy="82" rx="35" ry="4" fill="black" opacity="0.1"/>
      <ellipse cx="60" cy="72" rx="30" ry="3" fill="black" opacity="0.08"/>
      <ellipse cx="60" cy="62" rx="25" ry="2" fill="black" opacity="0.06"/>
    </svg>
  );
};