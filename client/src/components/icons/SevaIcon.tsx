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
      {/* Hands holding/offering */}
      <path
        d="M20 65C20 60 25 55 30 55L35 55C40 55 45 60 45 65L45 75C45 80 40 85 35 85L30 85C25 85 20 80 20 75Z"
        fill="currentColor"
        opacity="0.8"
      />
      <path
        d="M55 65C55 60 60 55 65 55L70 55C75 55 80 60 80 65L80 75C80 80 75 85 70 85L65 85C60 85 55 80 55 75Z"
        fill="currentColor"
        opacity="0.8"
      />
      
      {/* Flame/Light representing service/divine offering */}
      <path
        d="M50 15C45 20 40 30 40 40C40 50 45 55 50 55C55 55 60 50 60 40C60 30 55 20 50 15Z"
        fill="currentColor"
      />
      <path
        d="M50 25C47 28 45 32 45 37C45 42 47 45 50 45C53 45 55 42 55 37C55 32 53 28 50 25Z"
        fill="white"
        opacity="0.3"
      />
      
      {/* Connecting element representing offering/service */}
      <ellipse
        cx="50"
        cy="60"
        rx="15"
        ry="8"
        fill="currentColor"
        opacity="0.6"
      />
    </svg>
  );
};

export default SevaIcon;