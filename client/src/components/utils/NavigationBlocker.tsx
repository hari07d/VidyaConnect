import React, { ReactNode } from 'react';

interface NavigationBlockerProps {
  children: ReactNode;
  className?: string;
}

/**
 * NavigationBlocker component completely prevents any navigation
 * that might be triggered by child components by creating a
 * wrapper that stops event propagation and prevents default behavior.
 */
export function NavigationBlocker({ children, className = '' }: NavigationBlockerProps) {
  const handleClick = (e: React.MouseEvent) => {
    // Stop event propagation
    e.stopPropagation();
    
    // If the target is an anchor tag or has an ancestor anchor tag, prevent default behavior
    let currentTarget: HTMLElement | null = e.target as HTMLElement;
    let preventNavigation = false;
    
    while (currentTarget) {
      if (currentTarget.tagName === 'A' && currentTarget.hasAttribute('href')) {
        preventNavigation = true;
        break;
      }
      currentTarget = currentTarget.parentElement;
    }
    
    if (preventNavigation) {
      e.preventDefault();
    }
  };

  return (
    <div
      className={className}
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          handleClick(e as unknown as React.MouseEvent);
        }
      }}
    >
      {children}
    </div>
  );
}