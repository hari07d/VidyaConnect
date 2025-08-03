import React from 'react';

interface DonationIconProps {
  className?: string;
}

export const DonationIcon: React.FC<DonationIconProps> = ({ className = "h-10 w-10" }) => {
  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Gradients for realistic bag appearance */}
        <radialGradient id="bagGradient" cx="40%" cy="30%" r="70%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="1" />
          <stop offset="60%" stopColor="currentColor" stopOpacity="0.8" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.6" />
        </radialGradient>
        
        <linearGradient id="symbolGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="white" stopOpacity="0.9" />
          <stop offset="100%" stopColor="white" stopOpacity="0.7" />
        </linearGradient>
        
        <radialGradient id="glowGradient" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.2" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>

        {/* Shadow and highlight filters */}
        <filter id="dropShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodOpacity="0.3"/>
        </filter>
        
        <filter id="innerHighlight" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {/* Background glow */}
      <circle cx="60" cy="60" r="50" fill="url(#glowGradient)" opacity="0.5"/>
      
      {/* Money bag body - main shape */}
      <path
        d="M30 45 C30 40, 35 35, 40 35 L80 35 C85 35, 90 40, 90 45 L90 80 C90 90, 85 95, 75 95 L45 95 C35 95, 30 90, 30 80 Z"
        fill="url(#bagGradient)"
        filter="url(#dropShadow)"
      />
      
      {/* Bag neck/drawstring area */}
      <path
        d="M45 35 C45 30, 50 25, 55 25 L65 25 C70 25, 75 30, 75 35 L75 45 L45 45 Z"
        fill="url(#bagGradient)"
        opacity="0.9"
      />
      
      {/* Drawstring details */}
      <path
        d="M50 30 L70 30"
        stroke="currentColor"
        strokeWidth="2"
        strokeOpacity="0.6"
        strokeLinecap="round"
      />
      <path
        d="M52 35 L68 35"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeOpacity="0.4"
        strokeLinecap="round"
      />
      
      {/* Bag tie/knot at top */}
      <ellipse
        cx="60"
        cy="28"
        rx="8"
        ry="4"
        fill="currentColor"
        opacity="0.7"
      />
      
      {/* Rupee symbol in center */}
      <g transform="translate(60, 65)">
        {/* Rupee symbol background circle */}
        <circle
          cx="0"
          cy="0"
          r="12"
          fill="url(#symbolGradient)"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.3"
          filter="url(#innerHighlight)"
        />
        
        {/* Rupee symbol - ₹ */}
        <g fill="currentColor" opacity="0.8">
          {/* Top horizontal line */}
          <path d="M-8 -6 L8 -6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          
          {/* Second horizontal line */}
          <path d="M-8 -2 L4 -2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          
          {/* Vertical line */}
          <path d="M-6 -6 L-6 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          
          {/* Curved part */}
          <path d="M-6 -2 C-2 -2, 2 2, 2 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
          
          {/* Diagonal slash */}
          <path d="M2 6 L6 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </g>
      </g>
      
      {/* Bag texture/pattern details */}
      <path
        d="M40 50 C45 50, 50 55, 50 60"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.2"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M70 55 C75 55, 80 60, 80 65"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.2"
        fill="none"
        strokeLinecap="round"
      />
      
      {/* Highlight on bag for 3D effect */}
      <ellipse
        cx="50"
        cy="55"
        rx="8"
        ry="15"
        fill="white"
        opacity="0.1"
      />
      
      {/* Small decorative coins around bag */}
      <circle cx="25" cy="70" r="3" fill="currentColor" opacity="0.3"/>
      <circle cx="95" cy="55" r="2.5" fill="currentColor" opacity="0.3"/>
      <circle cx="35" cy="90" r="2" fill="currentColor" opacity="0.25"/>
      <circle cx="85" cy="85" r="2" fill="currentColor" opacity="0.25"/>
      
      {/* Subtle outer glow */}
      <circle cx="60" cy="60" r="55" fill="none" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.1"/>
    </svg>
  );
};