import React from 'react';
import { cn } from '@/lib/utils';

interface SpiritualSpinnerProps {
  variant?: 'om' | 'lotus' | 'flame' | 'prayer' | 'wheel' | 'chakra' | 'mandala' | 'temple' | 'tilak';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  message?: string;
}

const sizeClasses = {
  sm: 'w-4 h-4',
  md: 'w-6 h-6',
  lg: 'w-8 h-8',
  xl: 'w-12 h-12'
};

const messages = {
  om: ['ॐ शांति शांति शांति', 'Om Shanti Shanti Shanti', 'Peace be with you'],
  lotus: ['Blooming with divine grace', 'Rising from sacred waters', 'Unfolding spiritual beauty'],
  flame: ['Lighting the path ahead', 'Sacred flame burning bright', 'Illuminating your journey'],
  prayer: ['Connecting with the divine', 'Your prayers are heard', 'Seeking divine blessings'],
  wheel: ['The dharma wheel turns', 'Cycling through sacred time', 'Eternal cosmic rhythm'],
  chakra: ['Aligning spiritual energy', 'Balancing cosmic forces', 'Harmonizing inner peace'],
  mandala: ['Creating sacred patterns', 'Weaving cosmic harmony', 'Sacred geometry unfolding'],
  temple: ['Entering sacred space', 'Preparing the sanctuary', 'Opening temple doors'],
  tilak: ['नमो नारायण', 'Divine blessings upon you', 'Blessed with sacred marks']
};

export function SpiritualSpinner({ 
  variant = 'om', 
  size = 'md', 
  className, 
  message 
}: SpiritualSpinnerProps) {
  const randomMessage = React.useMemo(() => {
    const variantMessages = messages[variant];
    return variantMessages[Math.floor(Math.random() * variantMessages.length)];
  }, [variant]);

  const displayMessage = message || randomMessage;

  const renderSpinner = () => {
    switch (variant) {
      case 'om':
        return (
          <div className={cn("relative", sizeClasses[size])}>
            <div className="absolute inset-0 animate-spin">
              <svg viewBox="0 0 24 24" className="w-full h-full text-orange-500">
                <text x="12" y="16" textAnchor="middle" className="text-lg font-bold fill-current">
                  ॐ
                </text>
              </svg>
            </div>
            <div className="absolute inset-0 animate-pulse">
              <div className="w-full h-full rounded-full bg-orange-200/30"></div>
            </div>
          </div>
        );

      case 'lotus':
        return (
          <div className={cn("relative", sizeClasses[size])}>
            <div className="absolute inset-0 animate-spin">
              <svg viewBox="0 0 24 24" className="w-full h-full text-pink-500">
                <path
                  d="M12 2c-1 0-2 1-2 2s1 2 2 2 2-1 2-2-1-2-2-2zm-3 3c-1 0-2 1-2 2s1 2 2 2 2-1 2-2-1-2-2-2zm6 0c-1 0-2 1-2 2s1 2 2 2 2-1 2-2-1-2-2-2zm-6 4c-1 0-2 1-2 2s1 2 2 2 2-1 2-2-1-2-2-2zm6 0c-1 0-2 1-2 2s1 2 2 2 2-1 2-2-1-2-2-2zm-3 3c-1 0-2 1-2 2s1 2 2 2 2-1 2-2-1-2-2-2z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <div className="absolute inset-0 animate-ping">
              <div className="w-full h-full rounded-full bg-pink-200/50"></div>
            </div>
          </div>
        );

      case 'flame':
        return (
          <div className={cn("relative", sizeClasses[size])}>
            <div className="absolute inset-0 animate-bounce">
              <svg viewBox="0 0 24 24" className="w-full h-full text-red-500">
                <path
                  d="M12 2c-4 0-7 3-7 7 0 3 2 5 4 6v2c0 1 1 2 2 2h2c1 0 2-1 2-2v-2c2-1 4-3 4-6 0-4-3-7-7-7z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <div className="absolute inset-0 animate-pulse">
              <div className="w-full h-full rounded-full bg-red-200/40"></div>
            </div>
          </div>
        );

      case 'prayer':
        return (
          <div className={cn("relative", sizeClasses[size])}>
            <div className="absolute inset-0 animate-pulse">
              <svg viewBox="0 0 24 24" className="w-full h-full text-blue-500">
                <path
                  d="M12 2l2 6h6l-5 4 2 6-5-4-5 4 2-6-5-4h6l2-6z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <div className="absolute inset-0 animate-spin">
              <div className="w-full h-full rounded-full border-2 border-blue-200 border-t-blue-500"></div>
            </div>
          </div>
        );

      case 'wheel':
        return (
          <div className={cn("relative", sizeClasses[size])}>
            <div className="absolute inset-0 animate-spin">
              <svg viewBox="0 0 24 24" className="w-full h-full text-amber-600">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none"/>
                <circle cx="12" cy="12" r="2" fill="currentColor"/>
                <line x1="12" y1="2" x2="12" y2="6" stroke="currentColor" strokeWidth="2"/>
                <line x1="12" y1="18" x2="12" y2="22" stroke="currentColor" strokeWidth="2"/>
                <line x1="22" y1="12" x2="18" y2="12" stroke="currentColor" strokeWidth="2"/>
                <line x1="6" y1="12" x2="2" y2="12" stroke="currentColor" strokeWidth="2"/>
                <line x1="19.07" y1="4.93" x2="16.24" y2="7.76" stroke="currentColor" strokeWidth="2"/>
                <line x1="7.76" y1="16.24" x2="4.93" y2="19.07" stroke="currentColor" strokeWidth="2"/>
                <line x1="19.07" y1="19.07" x2="16.24" y2="16.24" stroke="currentColor" strokeWidth="2"/>
                <line x1="7.76" y1="7.76" x2="4.93" y2="4.93" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </div>
          </div>
        );

      case 'chakra':
        return (
          <div className={cn("relative", sizeClasses[size])}>
            <div className="absolute inset-0 animate-spin">
              <svg viewBox="0 0 24 24" className="w-full h-full text-purple-500">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1" fill="none"/>
                <circle cx="12" cy="12" r="6" stroke="currentColor" strokeWidth="1" fill="none"/>
                <circle cx="12" cy="12" r="2" fill="currentColor"/>
                {[0, 60, 120, 180, 240, 300].map(angle => (
                  <line
                    key={angle}
                    x1="12"
                    y1="12"
                    x2={12 + 8 * Math.cos((angle * Math.PI) / 180)}
                    y2={12 + 8 * Math.sin((angle * Math.PI) / 180)}
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                ))}
              </svg>
            </div>
            <div className="absolute inset-0 animate-pulse">
              <div className="w-full h-full rounded-full bg-purple-200/30"></div>
            </div>
          </div>
        );

      case 'mandala':
        return (
          <div className={cn("relative", sizeClasses[size])}>
            <div className="absolute inset-0 animate-spin">
              <svg viewBox="0 0 24 24" className="w-full h-full text-indigo-500">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="0.5" fill="none"/>
                <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="0.5" fill="none"/>
                <circle cx="12" cy="12" r="6" stroke="currentColor" strokeWidth="0.5" fill="none"/>
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="0.5" fill="none"/>
                <circle cx="12" cy="12" r="2" stroke="currentColor" strokeWidth="0.5" fill="none"/>
                <circle cx="12" cy="12" r="1" fill="currentColor"/>
                {[0, 45, 90, 135, 180, 225, 270, 315].map(angle => (
                  <line
                    key={angle}
                    x1="12"
                    y1="12"
                    x2={12 + 10 * Math.cos((angle * Math.PI) / 180)}
                    y2={12 + 10 * Math.sin((angle * Math.PI) / 180)}
                    stroke="currentColor"
                    strokeWidth="0.5"
                  />
                ))}
              </svg>
            </div>
          </div>
        );

      case 'temple':
        return (
          <div className={cn("relative", sizeClasses[size])}>
            <div className="absolute inset-0 animate-pulse">
              <svg viewBox="0 0 24 24" className="w-full h-full text-amber-700">
                <path
                  d="M12 2l8 6v12H4V8l8-6z M8 10h2v8H8v-8z M14 10h2v8h-2v-8z M11 14h2v4h-2v-4z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <div className="absolute inset-0 animate-bounce">
              <div className="w-full h-full rounded-full bg-amber-200/20"></div>
            </div>
          </div>
        );

      case 'tilak':
        return (
          <div className={cn("relative", sizeClasses[size])}>
            <div className="absolute inset-0 animate-pulse">
              <svg viewBox="0 0 100 140" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
                {/* U-shaped golden lines (Urdhva Pundra) */}
                <path
                  d="M 30 25 L 30 95 Q 30 110, 50 110 Q 70 110, 70 95 L 70 25"
                  stroke="#D4AF37"
                  strokeWidth="5"
                  fill="none"
                  strokeLinecap="round"
                />
                
                {/* Central dark green/black flame (teardrop shape) */}
                <path
                  d="M 50 30 Q 45 35, 45 55 Q 45 75, 50 85 Q 55 75, 55 55 Q 55 35, 50 30 Z"
                  fill="#0A3B2C"
                />
                
                {/* Red kumkum dot at bottom */}
                <circle cx="50" cy="105" r="6" fill="#8B0000"/>
              </svg>
            </div>
            <div className="absolute inset-0 animate-ping opacity-20">
              <div className="w-full h-full rounded-full bg-orange-200/50"></div>
            </div>
          </div>
        );

      default:
        return (
          <div className={cn("animate-spin rounded-full border-2 border-gray-300 border-t-blue-600", sizeClasses[size])}></div>
        );
    }
  };

  return (
    <div className={cn("flex flex-col items-center justify-center gap-3", className)}>
      {renderSpinner()}
      {displayMessage && (
        <p className="text-sm text-gray-600 text-center animate-pulse font-medium">
          {displayMessage}
        </p>
      )}
    </div>
  );
}

// Preset loading components for common use cases
export function OmSpinner({ size = 'md', className }: { size?: 'sm' | 'md' | 'lg' | 'xl', className?: string }) {
  return <SpiritualSpinner variant="om" size={size} className={className} />;
}

export function LotusSpinner({ size = 'md', className }: { size?: 'sm' | 'md' | 'lg' | 'xl', className?: string }) {
  return <SpiritualSpinner variant="lotus" size={size} className={className} />;
}

export function FlameSpinner({ size = 'md', className }: { size?: 'sm' | 'md' | 'lg' | 'xl', className?: string }) {
  return <SpiritualSpinner variant="flame" size={size} className={className} />;
}

export function PrayerSpinner({ size = 'md', className }: { size?: 'sm' | 'md' | 'lg' | 'xl', className?: string }) {
  return <SpiritualSpinner variant="prayer" size={size} className={className} />;
}

export function WheelSpinner({ size = 'md', className }: { size?: 'sm' | 'md' | 'lg' | 'xl', className?: string }) {
  return <SpiritualSpinner variant="wheel" size={size} className={className} />;
}

export function ChakraSpinner({ size = 'md', className }: { size?: 'sm' | 'md' | 'lg' | 'xl', className?: string }) {
  return <SpiritualSpinner variant="chakra" size={size} className={className} />;
}

export function MandalaSpinner({ size = 'md', className }: { size?: 'sm' | 'md' | 'lg' | 'xl', className?: string }) {
  return <SpiritualSpinner variant="mandala" size={size} className={className} />;
}

export function TempleSpinner({ size = 'md', className }: { size?: 'sm' | 'md' | 'lg' | 'xl', className?: string }) {
  return <SpiritualSpinner variant="temple" size={size} className={className} />;
}

export function TilakSpinner({ size = 'md', className }: { size?: 'sm' | 'md' | 'lg' | 'xl', className?: string }) {
  return <SpiritualSpinner variant="tilak" size={size} className={className} />;
}