import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flower, Sun, Heart, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useQuery } from '@tanstack/react-query';

interface WelcomeQuote {
  id: number;
  englishText: string;
  sanskritText: string;
  author: string;
  isActive: boolean;
  displayOrder: number;
}

interface WelcomeSettings {
  id: number;
  isEnabled: boolean;
  animationDuration: number;
  quoteRotationSpeed: number;
  showParticles: boolean;
  showFloatingIcons: boolean;
}

const floatingIcons = [
  { Icon: Flower, delay: 0 },
  { Icon: Sun, delay: 0.5 },
  { Icon: Heart, delay: 1 },
  { Icon: Star, delay: 1.5 },
  { Icon: Flower, delay: 2 },
  { Icon: Sun, delay: 2.5 },
  { Icon: Heart, delay: 3 },
  { Icon: Star, delay: 3.5 },
];

interface WelcomeScreenProps {
  onClose: () => void;
  show: boolean;
}

export default function WelcomeScreen({ onClose, show }: WelcomeScreenProps) {
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);
  const [showQuote, setShowQuote] = useState(true);

  // Fetch welcome screen settings
  const { data: settings } = useQuery<WelcomeSettings>({
    queryKey: ["/api/welcome/settings"],
    enabled: show,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  // Fetch welcome screen quotes
  const { data: quotes = [] } = useQuery<WelcomeQuote[]>({
    queryKey: ["/api/welcome/quotes"],
    enabled: show,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  // Filter only active quotes and sort by display order
  const activeQuotes = quotes
    .filter(quote => quote.isActive)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  useEffect(() => {
    if (!show || activeQuotes.length === 0) return;

    const rotationSpeed = settings?.quoteRotationSpeed || 5000;
    
    const quoteInterval = setInterval(() => {
      setShowQuote(false);
      setTimeout(() => {
        setCurrentQuoteIndex((prev) => (prev + 1) % activeQuotes.length);
        setShowQuote(true);
      }, 600);
    }, rotationSpeed);

    // Auto-dismiss on scroll attempt
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      onClose();
    };

    // Auto-dismiss on escape key
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('wheel', handleWheel, { passive: false });
    document.addEventListener('keydown', handleEscape);

    return () => {
      clearInterval(quoteInterval);
      document.removeEventListener('wheel', handleWheel);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [show, activeQuotes.length, settings?.quoteRotationSpeed, onClose]);

  const currentQuote = activeQuotes[currentQuoteIndex];

  // Don't show welcome screen if not requested or if disabled by admin
  if (!show || (settings && !settings.isEnabled)) return null;

  // Don't render anything if quotes are still loading or empty
  if (!activeQuotes.length || !currentQuote) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-orange-200 via-amber-100 to-yellow-200 overflow-y-auto px-4 py-8"
      style={{
        backgroundImage: `
          radial-gradient(circle at 25% 25%, rgba(255, 183, 77, 0.3) 0%, transparent 50%),
          radial-gradient(circle at 75% 75%, rgba(255, 152, 0, 0.3) 0%, transparent 50%),
          radial-gradient(circle at 50% 50%, rgba(255, 193, 7, 0.2) 0%, transparent 50%)
        `
      }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="w-full h-full bg-repeat"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f97316' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Enhanced Floating Icons with Particles - Only show if enabled and fewer on mobile */}
      {(settings?.showFloatingIcons !== false) && floatingIcons.slice(0, typeof window !== 'undefined' && window.innerWidth < 768 ? 4 : 8).map(({ Icon, delay }, index) => (
        <motion.div
          key={index}
          initial={{ 
            opacity: 0, 
            scale: 0,
            x: 200 + (index * 200),
            y: 200 + (index * 150)
          }}
          animate={{ 
            opacity: [0.3, 0.9, 0.3], 
            scale: [1, 2, 1],
            x: [
              200 + (index * 200),
              400 + (index * 150),
              50 + (index * 180),
              200 + (index * 200)
            ],
            y: [
              200 + (index * 150),
              50 + (index * 120),
              350 + (index * 100),
              200 + (index * 150)
            ],
            rotate: [0, 360, 720]
          }}
          transition={{ 
            delay: delay,
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute pointer-events-none"
        >
          <motion.div 
            className="relative"
            animate={{
              filter: [
                "drop-shadow(0 0 10px rgba(255, 152, 0, 0.8)) hue-rotate(0deg)",
                "drop-shadow(0 0 30px rgba(255, 193, 7, 1)) hue-rotate(180deg)",
                "drop-shadow(0 0 10px rgba(255, 152, 0, 0.8)) hue-rotate(360deg)"
              ]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <Icon size={36} className="text-orange-500" />
            <motion.div
              className="absolute inset-0 rounded-full bg-gradient-to-r from-orange-300/30 to-amber-300/30"
              animate={{
                scale: [0.8, 2.5, 0.8],
                opacity: [0.6, 0, 0.6]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: delay * 0.3
              }}
            />
          </motion.div>
        </motion.div>
      ))}
      
      {/* Additional Particle Effects */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute w-1 h-1 bg-orange-300 rounded-full"
          initial={{ 
            x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 800),
            y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 600),
            opacity: 0 
          }}
          animate={{
            x: [
              Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 800),
              Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 800)
            ],
            y: [
              Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 600),
              Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 600)
            ],
            opacity: [0, 0.6, 0],
            scale: [0, 1, 0]
          }}
          transition={{
            duration: 8,
            delay: i * 0.5,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      ))}

      {/* Main Content */}
      <div className="relative z-10 max-w-xs sm:max-w-lg md:max-w-4xl mx-auto px-4 sm:px-8 text-center">
        {/* Enhanced Welcome Title */}
        <motion.div
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 1.2, ease: "easeOut" }}
          className="mb-12"
        >
          <div className="flex justify-center mb-8">
            <motion.div
              animate={{ 
                rotate: 360,
                scale: [1, 1.15, 1],
                boxShadow: [
                  "0 0 20px rgba(251, 146, 60, 0.3)",
                  "0 0 40px rgba(251, 146, 60, 0.6)",
                  "0 0 20px rgba(251, 146, 60, 0.3)"
                ]
              }}
              transition={{ 
                rotate: { duration: 25, repeat: Infinity, ease: "linear" },
                scale: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                boxShadow: { duration: 2, repeat: Infinity, ease: "easeInOut" }
              }}
              className="bg-gradient-to-br from-orange-400 via-amber-400 to-yellow-400 p-4 sm:p-6 md:p-8 rounded-full shadow-2xl relative"
            >
              <Flower className="w-8 h-8 sm:w-12 sm:h-12 md:w-14 md:h-14 text-white drop-shadow-lg" />
              {/* Pulsing ring */}
              <motion.div
                className="absolute inset-0 border-4 border-white rounded-full"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.8, 0.3, 0.8]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </motion.div>
          </div>
          
          <motion.h1 
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-600 bg-clip-text text-transparent mb-4 sm:mb-6"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ 
              scale: 1, 
              opacity: 1,
              textShadow: [
                "0 0 10px rgba(251, 146, 60, 0.3)",
                "0 0 20px rgba(251, 146, 60, 0.5)",
                "0 0 10px rgba(251, 146, 60, 0.3)"
              ]
            }}
            transition={{ 
              delay: 0.6, 
              duration: 1,
              textShadow: { duration: 3, repeat: Infinity, ease: "easeInOut" }
            }}
          >
            स्वागतम्
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="text-center"
          >
            <motion.p 
              className="text-lg sm:text-xl md:text-2xl text-orange-800 font-medium mb-2"
              animate={{ 
                opacity: [0.8, 1, 0.8]
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
            >
              श्री पेजावर अधोक्षज मठः
            </motion.p>
            
            <motion.p 
              className="text-base sm:text-lg md:text-xl text-gray-700 font-light"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3, duration: 0.8 }}
            >
              Poornaprajna Vidyapeetha
            </motion.p>
            
            <motion.div
              className="w-24 h-1 bg-gradient-to-r from-orange-400 to-amber-400 mx-auto mt-4 rounded-full"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.6, duration: 0.8, ease: "easeOut" }}
            />
          </motion.div>
        </motion.div>

        {/* Enhanced Quote Section */}
        <motion.div
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 2, duration: 1.2, ease: "easeOut" }}
          className="mb-8 sm:mb-12 min-h-[200px] sm:min-h-[280px] flex items-center justify-center"
        >
          <div className="relative">
            {/* Quote background decoration */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-orange-100/50 via-amber-50/50 to-yellow-100/50 rounded-3xl blur-xl"
              animate={{
                scale: [1, 1.05, 1],
                opacity: [0.3, 0.5, 0.3]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            
            <AnimatePresence mode="wait">
              {showQuote && (
                <motion.div
                  key={currentQuoteIndex}
                  initial={{ opacity: 0, y: 50, scale: 0.8, rotateX: 90, z: -100 }}
                  animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0, z: 0 }}
                  exit={{ opacity: 0, y: -50, scale: 0.8, rotateX: -90, z: -100 }}
                  transition={{ duration: 1.2, ease: "easeInOut" }}
                  className="text-center max-w-xs sm:max-w-lg md:max-w-2xl lg:max-w-4xl relative z-10 p-4 sm:p-6 md:p-8 backdrop-blur-sm bg-white/10 rounded-xl sm:rounded-2xl border border-orange-200/30"
                >
                  {currentQuote && currentQuote.sanskritText && (
                    <motion.div
                      className="mb-6"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2, duration: 0.6 }}
                    >
                      <motion.p 
                        className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-sanskrit text-orange-900 leading-relaxed mb-2"
                        animate={{
                          textShadow: [
                            "0 0 15px rgba(194, 65, 12, 0.4)",
                            "0 0 30px rgba(194, 65, 12, 0.6)",
                            "0 0 15px rgba(194, 65, 12, 0.4)"
                          ],
                          scale: [1, 1.02, 1]
                        }}
                        transition={{ 
                          textShadow: { duration: 3, repeat: Infinity },
                          scale: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                        }}
                      >
                        "{currentQuote?.sanskritText}"
                      </motion.p>
                      <motion.div
                        className="w-16 h-0.5 bg-gradient-to-r from-orange-400 to-amber-400 mx-auto rounded-full"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                      />
                    </motion.div>
                  )}
                  
                  <motion.p 
                    className="text-lg sm:text-xl md:text-2xl text-gray-800 mb-6 sm:mb-8 leading-relaxed italic font-medium"
                    initial={{ opacity: 0, y: 30, scale: 0.95 }}
                    animate={{ 
                      opacity: 1, 
                      y: 0, 
                      scale: 1,
                      filter: [
                        "brightness(1)",
                        "brightness(1.1)",
                        "brightness(1)"
                      ]
                    }}
                    transition={{ 
                      delay: 0.5, 
                      duration: 0.8,
                      filter: { duration: 3, repeat: Infinity, ease: "easeInOut" }
                    }}
                  >
                    "{currentQuote?.englishText}"
                  </motion.p>
                  
                  <motion.div
                    className="flex items-center justify-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                  >
                    <motion.div
                      className="w-8 h-0.5 bg-orange-400 mr-3"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: 1, duration: 0.5 }}
                    />
                    <motion.p 
                      className="text-lg text-orange-700 font-semibold"
                      animate={{ opacity: [0.7, 1, 0.7] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      {currentQuote?.author}
                    </motion.p>
                    <motion.div
                      className="w-8 h-0.5 bg-orange-400 ml-3"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: 1, duration: 0.5 }}
                    />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Progress Indicators */}
        <motion.div 
          className="flex justify-center space-x-2 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 0.8 }}
        >
          {activeQuotes.map((_, index) => (
            <motion.div
              key={index}
              className={`w-2 h-2 rounded-full ${
                index === currentQuoteIndex 
                  ? 'bg-orange-500' 
                  : 'bg-orange-200'
              }`}
              animate={index === currentQuoteIndex ? { scale: [1, 1.3, 1] } : {}}
              transition={{ duration: 0.5 }}
            />
          ))}
        </motion.div>

        {/* Enhanced Enter Button */}
        <motion.div
          initial={{ y: 60, opacity: 0, scale: 0.8 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ delay: 3.2, duration: 1.2, ease: "easeOut" }}
          className="relative"
        >
          {/* Enhanced Button glow effects */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-orange-400 to-amber-400 rounded-full blur-2xl"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.4, 0.8, 0.4]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-yellow-300 to-orange-300 rounded-full blur-lg"
            animate={{
              scale: [1.2, 1.8, 1.2],
              opacity: [0.2, 0.5, 0.2],
              rotate: [0, 180, 360]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          
          <Button
            onClick={onClose}
            size="lg"
            className="relative bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 hover:from-orange-600 hover:via-amber-600 hover:to-yellow-600 text-white px-8 sm:px-12 md:px-16 lg:px-20 py-4 sm:py-6 md:py-8 text-lg sm:text-xl md:text-2xl font-bold rounded-full shadow-2xl border-2 sm:border-3 md:border-4 border-white/30 backdrop-blur-sm transform hover:scale-110 sm:hover:scale-125 transition-all duration-700 hover:shadow-orange-500/50"
          >
            <motion.div
              className="flex items-center space-x-2 sm:space-x-3"
              animate={{ 
                textShadow: [
                  "0 0 5px rgba(255,255,255,0.5)",
                  "0 0 15px rgba(255,255,255,0.8)",
                  "0 0 5px rgba(255,255,255,0.5)"
                ]
              }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <Flower className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8" />
              </motion.div>
              <span className="tracking-wide text-sm sm:text-base md:text-lg lg:text-xl">Enter Sacred Space</span>
              <motion.div
                animate={{ 
                  rotate: [0, 360],
                  scale: [1, 1.3, 1]
                }}
                transition={{ 
                  rotate: { duration: 3, repeat: Infinity, ease: "linear" },
                  scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                }}
              >
                <Star className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" />
              </motion.div>
            </motion.div>
          </Button>
        </motion.div>

        {/* Skip Option */}
        <motion.button
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.5, duration: 0.8 }}
          className="absolute top-4 right-4 sm:top-6 sm:right-6 md:top-8 md:right-8 text-orange-600 hover:text-orange-800 transition-colors duration-300 text-xs sm:text-sm font-medium"
        >
          Skip Welcome
        </motion.button>
      </div>

      {/* Subtle Audio Wave Animation */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
      >
        <div className="flex space-x-1 items-end">
          {[...Array(7)].map((_, i) => (
            <motion.div
              key={i}
              className="w-1 bg-gradient-to-t from-orange-400 to-amber-400 rounded-full"
              animate={{
                height: [8, 20, 8],
                opacity: [0.4, 1, 0.4]
              }}
              transition={{
                duration: 1.5,
                delay: i * 0.1,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut"
              }}
            />
          ))}
        </div>
        <motion.p 
          className="text-xs text-orange-500 mt-2 text-center"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Sacred Vibrations
        </motion.p>
      </motion.div>
    </motion.div>
  );
}