import { ReactNode } from 'react';
import MobileNavigation from './MobileNavigation';
import MobileTouchFeedback from './MobileTouchFeedback';

interface MobileOptimizedLayoutProps {
  children: ReactNode;
  className?: string;
}

export default function MobileOptimizedLayout({ children, className = '' }: MobileOptimizedLayoutProps) {
  return (
    <>
      <MobileNavigation />
      <MobileTouchFeedback />
      {children}
    </>
  );
}