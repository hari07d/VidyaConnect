import { useEffect, useState } from 'react';

interface TouchPoint {
  id: string;
  x: number;
  y: number;
  timestamp: number;
}

export default function MobileTouchFeedback() {
  const [touchPoints, setTouchPoints] = useState<TouchPoint[]>([]);

  useEffect(() => {
    const handleTouchStart = (e: TouchEvent) => {
      const newTouchPoints: TouchPoint[] = [];
      
      for (let i = 0; i < e.touches.length; i++) {
        const touch = e.touches[i];
        newTouchPoints.push({
          id: `touch-${touch.identifier}-${Date.now()}`,
          x: touch.clientX,
          y: touch.clientY,
          timestamp: Date.now()
        });
      }
      
      setTouchPoints(prev => [...prev, ...newTouchPoints]);
    };

    const handleTouchEnd = () => {
      // Clear old touch points after animation
      setTimeout(() => {
        setTouchPoints([]);
      }, 600);
    };

    document.addEventListener('touchstart', handleTouchStart, { passive: true });
    document.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-50">
      {touchPoints.map((point) => (
        <div
          key={point.id}
          className="absolute w-12 h-12 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          style={{
            left: point.x,
            top: point.y,
          }}
        >
          <div className="w-full h-full rounded-full bg-orange-400/30 animate-ping"></div>
          <div className="absolute inset-2 rounded-full bg-orange-500/50 animate-pulse"></div>
        </div>
      ))}
    </div>
  );
}