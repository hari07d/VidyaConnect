import { RefreshCw } from 'lucide-react';
import { usePullToRefresh } from '@/hooks/useSwipeGesture';

interface PullToRefreshProps {
  onRefresh: () => Promise<void>;
  children: React.ReactNode;
}

export function PullToRefresh({ onRefresh, children }: PullToRefreshProps) {
  const { isPulling, pullDistance } = usePullToRefresh(onRefresh);

  return (
    <>
      {isPulling && (
        <div
          className="fixed top-0 left-0 right-0 flex items-center justify-center bg-gradient-to-b from-orange-50 to-transparent z-40 transition-all duration-200"
          style={{
            height: `${pullDistance}px`,
            opacity: Math.min(pullDistance / 80, 1),
          }}
        >
          <RefreshCw
            className="text-orange-600"
            style={{
              transform: `rotate(${pullDistance * 3}deg)`,
            }}
          />
        </div>
      )}
      {children}
    </>
  );
}
