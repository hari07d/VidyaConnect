import React from 'react';

interface NavigationBlockerProps {
  children: React.ReactNode;
}

export const NavigationBlocker: React.FC<NavigationBlockerProps> = ({ children }) => {
  const handleClick = (e: React.MouseEvent) => {
    // Prevent any click events from bubbling up that might trigger navigation
    e.stopPropagation();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // Prevent Enter/Space from triggering navigation
    if (e.key === 'Enter' || e.key === ' ') {
      e.stopPropagation();
    }
  };

  return (
    <div onClick={handleClick} onKeyDown={handleKeyDown}>
      {children}
    </div>
  );
};