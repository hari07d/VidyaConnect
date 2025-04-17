import React from 'react';
import { useLanguage, type Language, languageLabels } from '@/hooks/use-language';
import { cn } from '@/lib/utils';

interface LanguageIndicatorProps {
  showLabel?: boolean;
  showCode?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function LanguageIndicator({ 
  showLabel = true, 
  showCode = false,
  size = 'md',
  className = ''
}: LanguageIndicatorProps) {
  const { currentLanguage } = useLanguage();
  
  // Size-specific classes
  const sizeClasses = {
    sm: 'h-4 px-1 text-[10px]',
    md: 'h-5 px-1.5 text-xs',
    lg: 'h-6 px-2 text-sm'
  };
  
  return (
    <div 
      className={cn(
        `language-indicator language-indicator-${currentLanguage}`,
        sizeClasses[size],
        className
      )}
    >
      {showCode && (
        <span className="font-mono uppercase">{currentLanguage}</span>
      )}
      {showCode && showLabel && <span className="mx-0.5">·</span>}
      {showLabel && (
        <span>{languageLabels[currentLanguage]}</span>
      )}
    </div>
  );
}