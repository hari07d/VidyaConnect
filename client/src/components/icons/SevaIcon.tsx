import React from 'react';

interface SevaIconProps {
  className?: string;
}

export const SevaIcon: React.FC<SevaIconProps> = ({ className = "h-6 w-6" }) => {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Gradient definitions for better visual quality */}
      <defs>
        <linearGradient id="flameGradient" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="1" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.7" />
        </linearGradient>
        <linearGradient id="handGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.9" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.6" />
        </linearGradient>
      </defs>
      
      {/* Left hand - more detailed and curved */}
      <path
        d="M15 68C15 62 18 58 22 58L32 58C35 58 38 60 40 63L42 66C43 68 42 70 40 71L38 72C36 73 34 72 33 70L32 68C31 66 29 65 27 65L22 65C19 65 17 67 17 70L17 78C17 81 19 83 22 83L27 83C29 83 31 82 32 80L33 78C34 76 36 75 38 76L40 77C42 78 43 80 42 82L40 85C38 88 35 90 32 90L22 90C18 90 15 87 15 83L15 68Z"
        fill="url(#handGradient)"
        stroke="currentColor"
        strokeWidth="0.5"
        strokeOpacity="0.3"
      />
      
      {/* Right hand - more detailed and curved */}
      <path
        d="M85 68C85 62 82 58 78 58L68 58C65 58 62 60 60 63L58 66C57 68 58 70 60 71L62 72C64 73 66 72 67 70L68 68C69 66 71 65 73 65L78 65C81 65 83 67 83 70L83 78C83 81 81 83 78 83L73 83C71 83 69 82 68 80L67 78C66 76 64 75 62 76L60 77C58 78 57 80 58 82L60 85C62 88 65 90 68 90L78 90C82 90 85 87 85 83L85 68Z"
        fill="url(#handGradient)"
        stroke="currentColor"
        strokeWidth="0.5"
        strokeOpacity="0.3"
      />
      
      {/* Main flame - higher quality with multiple layers */}
      <path
        d="M50 12C48 15 45 20 43 27C42 32 42 37 44 41C46 45 49 47 50 47C51 47 54 45 56 41C58 37 58 32 57 27C55 20 52 15 50 12Z"
        fill="url(#flameGradient)"
        stroke="currentColor"
        strokeWidth="0.3"
        strokeOpacity="0.2"
      />
      
      {/* Inner flame highlight */}
      <path
        d="M50 18C49 21 47 25 46 29C45 32 45 35 46 37C47 39 49 40 50 40C51 40 53 39 54 37C55 35 55 32 54 29C53 25 51 21 50 18Z"
        fill="currentColor"
        opacity="0.4"
      />
      
      {/* Flame core */}
      <ellipse
        cx="50"
        cy="35"
        rx="2"
        ry="4"
        fill="white"
        opacity="0.6"
      />
      
      {/* Connection between hands and flame - representing offering */}
      <path
        d="M35 70C38 65 42 60 46 55C47 54 48 53 50 53C52 53 53 54 54 55C58 60 62 65 65 70"
        stroke="currentColor"
        strokeWidth="2"
        strokeOpacity="0.3"
        fill="none"
        strokeLinecap="round"
      />
      
      {/* Small decorative dots representing blessings/energy */}
      <circle cx="40" cy="50" r="1" fill="currentColor" opacity="0.4" />
      <circle cx="60" cy="50" r="1" fill="currentColor" opacity="0.4" />
      <circle cx="46" cy="47" r="0.8" fill="currentColor" opacity="0.3" />
      <circle cx="54" cy="47" r="0.8" fill="currentColor" opacity="0.3" />
    </svg>
  );
};

export default SevaIcon;