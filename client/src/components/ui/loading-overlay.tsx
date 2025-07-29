import React from 'react';
import { cn } from '@/lib/utils';
import { SpiritualSpinner } from './spiritual-spinner';

interface LoadingOverlayProps {
  isLoading: boolean;
  variant?: 'om' | 'lotus' | 'flame' | 'prayer' | 'wheel' | 'chakra' | 'mandala' | 'temple';
  message?: string;
  children: React.ReactNode;
  className?: string;
  overlayClassName?: string;
  spinnerSize?: 'sm' | 'md' | 'lg' | 'xl';
}

export function LoadingOverlay({
  isLoading,
  variant = 'om',
  message,
  children,
  className,
  overlayClassName,
  spinnerSize = 'lg'
}: LoadingOverlayProps) {
  return (
    <div className={cn("relative", className)}>
      {children}
      {isLoading && (
        <div className={cn(
          "absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-50",
          overlayClassName
        )}>
          <div className="bg-white/90 rounded-lg p-6 shadow-lg border border-gray-200/50">
            <SpiritualSpinner 
              variant={variant} 
              size={spinnerSize} 
              message={message}
              className="text-center"
            />
          </div>
        </div>
      )}
    </div>
  );
}

// Convenience components for different contexts
export function PageLoadingOverlay({ isLoading, children }: { isLoading: boolean; children: React.ReactNode }) {
  return (
    <LoadingOverlay
      isLoading={isLoading}
      variant="temple"
      spinnerSize="xl"
      message="Preparing sacred space..."
      overlayClassName="bg-gradient-to-b from-orange-50/95 to-amber-50/95"
    >
      {children}
    </LoadingOverlay>
  );
}

export function FormLoadingOverlay({ isLoading, children }: { isLoading: boolean; children: React.ReactNode }) {
  return (
    <LoadingOverlay
      isLoading={isLoading}
      variant="prayer"
      spinnerSize="md"
      message="Processing your request..."
      overlayClassName="bg-blue-50/90"
    >
      {children}
    </LoadingOverlay>
  );
}

export function DataLoadingOverlay({ isLoading, children }: { isLoading: boolean; children: React.ReactNode }) {
  return (
    <LoadingOverlay
      isLoading={isLoading}
      variant="wheel"
      spinnerSize="lg"
      message="Loading sacred data..."
      overlayClassName="bg-amber-50/85"
    >
      {children}
    </LoadingOverlay>
  );
}

export function MediaLoadingOverlay({ isLoading, children }: { isLoading: boolean; children: React.ReactNode }) {
  return (
    <LoadingOverlay
      isLoading={isLoading}
      variant="lotus"
      spinnerSize="lg"
      message="Loading spiritual media..."
      overlayClassName="bg-pink-50/85"
    >
      {children}
    </LoadingOverlay>
  );
}