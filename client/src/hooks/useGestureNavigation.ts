import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'wouter';

interface GestureConfig {
  swipeThreshold?: number;
  velocityThreshold?: number;
  enableSwipeBack?: boolean;
  enableSwipeForward?: boolean;
  preventScrollOnSwipe?: boolean;
  enabledPaths?: string[]; // Only enable gestures on these paths
  disabled?: boolean; // Completely disable gestures
}

interface TouchPoint {
  x: number;
  y: number;
  timestamp: number;
}

export function useGestureNavigation(config: GestureConfig = {}) {
  const [location, setLocation] = useLocation();
  const touchStartRef = useRef<TouchPoint | null>(null);
  const touchEndRef = useRef<TouchPoint | null>(null);
  const [isGesturing, setIsGesturing] = useState(false);

  const {
    swipeThreshold = 100,
    velocityThreshold = 0.5,
    enableSwipeBack = true,
    enableSwipeForward = true,
    preventScrollOnSwipe = true,
    enabledPaths = null, // null means enabled on all paths
    disabled = false
  } = config;

  // Navigation routes for gesture navigation
  const navigationRoutes = [
    '/',
    '/devotees',
    '/sevas',
    '/donations',
    '/events',
    '/live-stream',
    '/gallery',
    '/admin'
  ];

  const getCurrentRouteIndex = () => {
    const currentPath = window.location.pathname;
    return navigationRoutes.findIndex(route => currentPath === route || currentPath.startsWith(route));
  };

  const navigateToRoute = (direction: 'next' | 'prev') => {
    const currentIndex = getCurrentRouteIndex();
    if (currentIndex === -1) return;

    let newIndex;
    if (direction === 'next' && enableSwipeForward) {
      newIndex = (currentIndex + 1) % navigationRoutes.length;
    } else if (direction === 'prev' && enableSwipeBack) {
      newIndex = currentIndex === 0 ? navigationRoutes.length - 1 : currentIndex - 1;
    } else {
      return;
    }

    setLocation(navigationRoutes[newIndex]);
  };

  const isGestureEnabledForCurrentPath = () => {
    if (disabled) return false;
    if (!enabledPaths) return true; // Enabled on all paths
    return enabledPaths.some(path => location === path || location.startsWith(path));
  };

  const handleTouchStart = (e: TouchEvent) => {
    if (!isGestureEnabledForCurrentPath()) return;
    
    const touch = e.touches[0];
    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
      timestamp: Date.now()
    };
    touchEndRef.current = null;
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!touchStartRef.current || !isGestureEnabledForCurrentPath()) return;

    const touch = e.touches[0];
    touchEndRef.current = {
      x: touch.clientX,
      y: touch.clientY,
      timestamp: Date.now()
    };

    const deltaX = Math.abs(touch.clientX - touchStartRef.current.x);
    const deltaY = Math.abs(touch.clientY - touchStartRef.current.y);

    // If horizontal swipe is more significant than vertical, prevent scrolling
    if (preventScrollOnSwipe && deltaX > deltaY && deltaX > 30) {
      e.preventDefault();
      setIsGesturing(true);
    }
  };

  const handleTouchEnd = (e: TouchEvent) => {
    if (!touchStartRef.current || !touchEndRef.current) {
      setIsGesturing(false);
      return;
    }

    const deltaX = touchEndRef.current.x - touchStartRef.current.x;
    const deltaY = Math.abs(touchEndRef.current.y - touchStartRef.current.y);
    const deltaTime = touchEndRef.current.timestamp - touchStartRef.current.timestamp;
    const velocity = Math.abs(deltaX) / deltaTime;

    // Check if this is a horizontal swipe (more horizontal than vertical movement)
    if (Math.abs(deltaX) > deltaY && Math.abs(deltaX) > swipeThreshold && velocity > velocityThreshold) {
      if (deltaX > 0) {
        // Swipe right - go to previous page
        navigateToRoute('prev');
      } else {
        // Swipe left - go to next page
        navigateToRoute('next');
      }
    }

    touchStartRef.current = null;
    touchEndRef.current = null;
    setIsGesturing(false);
  };

  useEffect(() => {
    if (disabled) return;
    
    const element = document.body;
    
    element.addEventListener('touchstart', handleTouchStart, { passive: false });
    element.addEventListener('touchmove', handleTouchMove, { passive: false });
    element.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      element.removeEventListener('touchstart', handleTouchStart);
      element.removeEventListener('touchmove', handleTouchMove);
      element.removeEventListener('touchend', handleTouchEnd);
    };
  }, [swipeThreshold, velocityThreshold, enableSwipeBack, enableSwipeForward, disabled, location, enabledPaths]);

  return {
    isGesturing,
    currentRouteIndex: getCurrentRouteIndex(),
    totalRoutes: navigationRoutes.length,
    navigationRoutes
  };
}