import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface SwipeIndicatorProps {
  direction?: 'left' | 'right' | null;
  isVisible?: boolean;
}

export default function SwipeIndicator({ direction, isVisible }: SwipeIndicatorProps) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (isVisible && direction) {
      setShow(true);
      const timer = setTimeout(() => setShow(false), 1500);
      return () => clearTimeout(timer);
    }
  }, [isVisible, direction]);

  if (!show || !direction) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-40">
      <div className={`bg-white/90 backdrop-blur-sm rounded-full p-4 shadow-lg transform transition-all duration-300 ${
        show ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
      }`}>
        <div className="flex items-center gap-2 text-orange-600">
          {direction === 'left' && (
            <>
              <ChevronLeft size={24} className="animate-bounce" />
              <span className="font-medium">Swipe Left</span>
            </>
          )}
          {direction === 'right' && (
            <>
              <span className="font-medium">Swipe Right</span>
              <ChevronRight size={24} className="animate-bounce" />
            </>
          )}
        </div>
      </div>
    </div>
  );
}