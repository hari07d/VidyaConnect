import { ReactNode } from 'react';
import MobileNavigation from './MobileNavigation';
import MobileTouchFeedback from './MobileTouchFeedback';

interface MobileOptimizedLayoutProps {
  children: ReactNode;
  className?: string;
}

export default function MobileOptimizedLayout({ children, className = '' }: MobileOptimizedLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <MobileNavigation />
      <MobileTouchFeedback />
      
      {/* Main Content Area */}
      <main className={`pb-20 md:pb-0 ${className}`}>
        {/* Mobile Content Wrapper */}
        <div className="px-4 md:px-6 lg:px-8 py-4">
          {children}
        </div>
      </main>


    </div>
  );
}