import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PageTransitionProps {
  children: React.ReactNode;
  location: string;
}

// Spiritual motifs as SVG components
const OmSymbol = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path 
      d="M20 60 C20 45, 30 35, 45 35 C60 35, 70 45, 70 60 C70 75, 60 85, 45 85 C30 85, 20 75, 20 60 Z M40 60 C40 50, 45 45, 50 45 C55 45, 60 50, 60 60" 
      stroke="currentColor" 
      strokeWidth="3" 
      fill="none"
      strokeLinecap="round"
    />
    <circle cx="75" cy="45" r="4" fill="currentColor" />
    <path d="M25 25 C35 25, 45 30, 50 40" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
  </svg>
);

const LotusFlower = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="lotusGradient" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="currentColor" stopOpacity="0.8" />
        <stop offset="100%" stopColor="currentColor" stopOpacity="0.3" />
      </radialGradient>
    </defs>
    {/* Outer petals */}
    <ellipse cx="50" cy="70" rx="8" ry="25" fill="url(#lotusGradient)" transform="rotate(0 50 70)" />
    <ellipse cx="50" cy="70" rx="8" ry="25" fill="url(#lotusGradient)" transform="rotate(45 50 70)" />
    <ellipse cx="50" cy="70" rx="8" ry="25" fill="url(#lotusGradient)" transform="rotate(90 50 70)" />
    <ellipse cx="50" cy="70" rx="8" ry="25" fill="url(#lotusGradient)" transform="rotate(135 50 70)" />
    <ellipse cx="50" cy="70" rx="8" ry="25" fill="url(#lotusGradient)" transform="rotate(180 50 70)" />
    <ellipse cx="50" cy="70" rx="8" ry="25" fill="url(#lotusGradient)" transform="rotate(225 50 70)" />
    <ellipse cx="50" cy="70" rx="8" ry="25" fill="url(#lotusGradient)" transform="rotate(270 50 70)" />
    <ellipse cx="50" cy="70" rx="8" ry="25" fill="url(#lotusGradient)" transform="rotate(315 50 70)" />
    {/* Inner petals */}
    <ellipse cx="50" cy="70" rx="5" ry="15" fill="currentColor" opacity="0.6" transform="rotate(22.5 50 70)" />
    <ellipse cx="50" cy="70" rx="5" ry="15" fill="currentColor" opacity="0.6" transform="rotate(67.5 50 70)" />
    <ellipse cx="50" cy="70" rx="5" ry="15" fill="currentColor" opacity="0.6" transform="rotate(112.5 50 70)" />
    <ellipse cx="50" cy="70" rx="5" ry="15" fill="currentColor" opacity="0.6" transform="rotate(157.5 50 70)" />
    <ellipse cx="50" cy="70" rx="5" ry="15" fill="currentColor" opacity="0.6" transform="rotate(202.5 50 70)" />
    <ellipse cx="50" cy="70" rx="5" ry="15" fill="currentColor" opacity="0.6" transform="rotate(247.5 50 70)" />
    <ellipse cx="50" cy="70" rx="5" ry="15" fill="currentColor" opacity="0.6" transform="rotate(292.5 50 70)" />
    <ellipse cx="50" cy="70" rx="5" ry="15" fill="currentColor" opacity="0.6" transform="rotate(337.5 50 70)" />
    {/* Center */}
    <circle cx="50" cy="70" r="6" fill="currentColor" opacity="0.8" />
  </svg>
);

const TempleIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Base */}
    <rect x="20" y="70" width="60" height="25" fill="currentColor" opacity="0.6" />
    {/* Pillars */}
    <rect x="25" y="45" width="8" height="25" fill="currentColor" opacity="0.7" />
    <rect x="42" y="45" width="8" height="25" fill="currentColor" opacity="0.7" />
    <rect x="59" y="45" width="8" height="25" fill="currentColor" opacity="0.7" />
    <rect x="76" y="45" width="8" height="25" fill="currentColor" opacity="0.7" />
    {/* Roof */}
    <polygon points="15,45 50,20 85,45" fill="currentColor" opacity="0.8" />
    {/* Spire */}
    <polygon points="45,20 50,5 55,20" fill="currentColor" />
    {/* Decorative elements */}
    <circle cx="50" cy="32" r="3" fill="currentColor" opacity="0.9" />
  </svg>
);

const DivaFlame = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="flameGradient" cx="50%" cy="80%" r="60%">
        <stop offset="0%" stopColor="currentColor" stopOpacity="1" />
        <stop offset="50%" stopColor="currentColor" stopOpacity="0.7" />
        <stop offset="100%" stopColor="currentColor" stopOpacity="0.3" />
      </radialGradient>
    </defs>
    {/* Diya base */}
    <ellipse cx="50" cy="80" rx="20" ry="8" fill="currentColor" opacity="0.6" />
    <ellipse cx="50" cy="78" rx="18" ry="6" fill="currentColor" opacity="0.8" />
    {/* Flame */}
    <path 
      d="M50 75 C45 70, 45 60, 48 50 C49 45, 50 40, 50 35 C50 40, 51 45, 52 50 C55 60, 55 70, 50 75 Z" 
      fill="url(#flameGradient)"
    />
    <path 
      d="M50 70 C47 65, 47 58, 49 52 C49.5 49, 50 46, 50 43 C50 46, 50.5 49, 51 52 C53 58, 53 65, 50 70 Z" 
      fill="currentColor" 
      opacity="0.8"
    />
    {/* Bright center */}
    <ellipse cx="50" cy="55" rx="1.5" ry="8" fill="white" opacity="0.9" />
  </svg>
);

// Animation variants
const pageVariants = {
  initial: { 
    opacity: 0, 
    scale: 0.95,
    filter: "blur(10px)"
  },
  in: { 
    opacity: 1, 
    scale: 1,
    filter: "blur(0px)"
  },
  out: { 
    opacity: 0, 
    scale: 1.05,
    filter: "blur(10px)"
  }
};

const pageTransition = {
  type: "tween",
  ease: "anticipate",
  duration: 0.8
};

// Spiritual motif animations
const spiritualMotifs = [
  { Component: OmSymbol, name: 'om' },
  { Component: LotusFlower, name: 'lotus' },
  { Component: TempleIcon, name: 'temple' },
  { Component: DivaFlame, name: 'diva' }
];

const motifVariants = {
  initial: { 
    opacity: 0, 
    scale: 0.3, 
    rotate: -180,
    y: 50
  },
  animate: { 
    opacity: [0, 1, 1, 0], 
    scale: [0.3, 1.2, 1, 0.8], 
    rotate: [0, 360, 540],
    y: [50, 0, -20, -50]
  },
  exit: { 
    opacity: 0, 
    scale: 0.2, 
    rotate: 720,
    y: -100
  }
};

export const PageTransition: React.FC<PageTransitionProps> = ({ children, location }) => {
  const [currentMotif, setCurrentMotif] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    setIsTransitioning(true);
    // Cycle through motifs based on location
    const motifIndex = Math.abs(location.split('').reduce((a, b) => a + b.charCodeAt(0), 0)) % spiritualMotifs.length;
    setCurrentMotif(motifIndex);
    
    const timer = setTimeout(() => setIsTransitioning(false), 1000);
    return () => clearTimeout(timer);
  }, [location]);

  const CurrentMotif = spiritualMotifs[currentMotif].Component;

  return (
    <div className="relative min-h-screen">
      {/* Spiritual transition overlay */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Background with temple-inspired gradient */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-orange-100/90 via-yellow-50/95 to-orange-200/90 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            
            {/* Multiple floating motifs */}
            <div className="relative z-10 flex items-center justify-center">
              {/* Central main motif */}
              <motion.div
                variants={motifVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{
                  duration: 1.2,
                  ease: "easeInOut",
                  times: [0, 0.3, 0.7, 1]
                }}
                className="text-orange-600"
              >
                <CurrentMotif className="w-24 h-24" />
              </motion.div>

              {/* Surrounding smaller motifs */}
              {spiritualMotifs.map((motif, index) => {
                if (index === currentMotif) return null;
                
                const angle = (index * 120) - 60; // Spread around the center
                const radius = 120;
                const x = Math.cos(angle * Math.PI / 180) * radius;
                const y = Math.sin(angle * Math.PI / 180) * radius;

                return (
                  <motion.div
                    key={`${motif.name}-${index}`}
                    className="absolute text-orange-400/60"
                    style={{
                      left: '50%',
                      top: '50%',
                      marginLeft: `${x}px`,
                      marginTop: `${y}px`
                    }}
                    initial={{ 
                      opacity: 0, 
                      scale: 0.2, 
                      rotate: -90 
                    }}
                    animate={{ 
                      opacity: [0, 0.7, 0.3, 0], 
                      scale: [0.2, 0.8, 0.6, 0.3], 
                      rotate: [0, 180, 360],
                      x: [0, x * 0.3, x * 0.6, x],
                      y: [0, y * 0.3, y * 0.6, y]
                    }}
                    transition={{
                      duration: 1.4,
                      delay: index * 0.15,
                      ease: "easeOut",
                      times: [0, 0.4, 0.8, 1]
                    }}
                  >
                    <motif.Component className="w-12 h-12" />
                  </motion.div>
                );
              })}
            </div>

            {/* Sacred geometry patterns */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              initial={{ opacity: 0, rotate: 0 }}
              animate={{ opacity: [0, 0.3, 0], rotate: 360 }}
              transition={{ duration: 1.5, ease: "linear" }}
            >
              {/* Outer ring */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-96 h-96 border border-orange-300/30 rounded-full"></div>
              </div>
              {/* Inner ring */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-64 border border-orange-400/40 rounded-full"></div>
              </div>
              {/* Center ring */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-32 h-32 border border-orange-500/50 rounded-full"></div>
              </div>
            </motion.div>

            {/* Floating particles */}
            {Array.from({ length: 12 }).map((_, i) => (
              <motion.div
                key={`particle-${i}`}
                className="absolute w-2 h-2 bg-orange-400/60 rounded-full"
                style={{
                  left: '50%',
                  top: '50%',
                }}
                initial={{ 
                  opacity: 0,
                  scale: 0,
                  x: 0,
                  y: 0
                }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0.5],
                  x: Math.cos(i * 30 * Math.PI / 180) * (150 + i * 10),
                  y: Math.sin(i * 30 * Math.PI / 180) * (150 + i * 10)
                }}
                transition={{
                  duration: 1.2,
                  delay: i * 0.1,
                  ease: "easeOut"
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page content with transition */}
      <motion.div
        key={location}
        initial="initial"
        animate="in"
        exit="out"
        variants={pageVariants}
        transition={pageTransition}
        className="relative z-10"
      >
        {children}
      </motion.div>
    </div>
  );
};

export default PageTransition;