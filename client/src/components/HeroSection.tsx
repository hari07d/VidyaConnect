import React, { useState, useEffect, useMemo, useRef } from "react";
import { Button } from "@/components/ui/button";
import TranslatedText from "@/components/TranslatedText";
import { formatImageUrl } from "@/lib/utils";
import { FormattedImage } from "@/components/ui/formatted-image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { HeroImage, HeroTickerMessage } from "@shared/schema";
import { ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";

interface HeroSectionProps {
  title?: ReactNode;
  subtitle?: ReactNode;
  description?: ReactNode;
  imageUrl?: string;
  images?: HeroImage[];
  showButton?: boolean;
  buttonText?: string;
  height?: 'sm' | 'md' | 'lg';
  fallbackImage?: string;
  isLoading?: boolean;
}

export default function HeroSection({
  title,
  subtitle,
  description,
  imageUrl,
  images = [],
  showButton = true,
  buttonText,
  height = 'lg',
  fallbackImage,
  isLoading = false,
}: HeroSectionProps) {
  const heightClasses = {
    sm: 'h-[300px] sm:h-[350px] md:h-[400px] lg:h-[450px] xl:h-[500px]',
    md: 'h-[400px] sm:h-[450px] md:h-[500px] lg:h-[550px] xl:h-[580px] 2xl:h-[600px]',
    lg: 'h-[500px] sm:h-[520px] md:h-[540px] lg:h-[560px] xl:h-[580px] 2xl:h-[600px]',
  };

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [imageAspectRatio, setImageAspectRatio] = useState<'landscape' | 'portrait' | 'square'>('landscape');
  const [visualEffect, setVisualEffect] = useState<'fade' | 'slide' | 'zoom' | 'blur' | 'rotate' | 'spiral' | 'ripple' | 'wave' | 'crystal' | 'phoenix'>('fade');
  const [overlayEffect, setOverlayEffect] = useState<'gradient' | 'particles' | 'divine' | 'classic' | 'cosmic' | 'temple' | 'mystical' | 'aurora' | 'mandala'>('classic');
  const [scrollY, setScrollY] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

  const heroImages = images;
  const hasMultipleImages = heroImages && heroImages.length > 1;
  const [imageLoaded, setImageLoaded] = useState(false);
  const fadeClass = imageLoaded ? 'opacity-100' : 'opacity-0';

  // Fetch ticker messages for this page
  const { data: tickerMessages = [] } = useQuery({
    queryKey: ["/api/hero-ticker-messages", "home"],
    queryFn: async () => {
      const response = await fetch("/api/hero-ticker-messages?page=home", {
        credentials: "include",
      });
      if (!response.ok) return [];
      const data = await response.json() as HeroTickerMessage[];
      console.log("Ticker messages raw data:", data);
      const filtered = data.filter(msg => msg.isActive).sort((a, b) => a.position - b.position);
      console.log("Ticker messages filtered:", filtered);
      return filtered;
    },
    staleTime: 60000,
  });
  
  console.log("Ticker messages in component:", tickerMessages);
    // Filter and validate images
  const validImages = useMemo(() => {
    if (!heroImages || heroImages.length === 0) {
      return [];
    }

    return heroImages.filter(image => {
      // Check if image object is valid
      if (!image || typeof image !== 'object') {
        console.warn('Invalid image object:', image);
        return false;
      }

      // Check if imageUrl exists and is valid
      if (!image.imageUrl || typeof image.imageUrl !== 'string') {
        console.warn('Invalid or missing imageUrl:', image);
        return false;
      }

      // Check if imageUrl is not a blob URL (these shouldn't be in the database)
      if (image.imageUrl.startsWith('blob:')) {
        console.warn('Found blob URL in database, skipping:', image.imageUrl);
        return false;
      }

      return true;
    });
  }, [heroImages]);

  // Reset current index if it's out of bounds or validImages changes
  useEffect(() => {
    if (validImages.length === 0) {
      setCurrentImageIndex(0);
    } else if (currentImageIndex >= validImages.length) {
      setCurrentImageIndex(0);
    }
  }, [validImages.length, currentImageIndex]);

  // Set up image cycling
  useEffect(() => {
    if (validImages.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => {
        const nextIndex = (prev + 1) % validImages.length;
        return nextIndex;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [validImages.length]);

  // Parallax scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        const scrollProgress = Math.max(0, Math.min(1, -rect.top / rect.height));
        setScrollY(scrollProgress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Get current image with safe fallback
  const currentImage = validImages.length > 0 && currentImageIndex < validImages.length 
    ? validImages[currentImageIndex] 
    : null;

  useEffect(() => {
    if (currentImage) {
      detectImageAspectRatio(formatImageUrl(currentImage.imageUrl));
    } else if (imageUrl) {
      detectImageAspectRatio(formatImageUrl(imageUrl));
    }
  }, [currentImage, imageUrl]);

  const detectImageAspectRatio = (imgSrc: string) => {
    const img = new Image();
    img.onload = () => {
      const ratio = img.width / img.height;
      if (ratio > 1.3) {
        setImageAspectRatio('landscape');
      } else if (ratio < 0.8) {
        setImageAspectRatio('portrait');
      } else {
        setImageAspectRatio('square');
      }
    };
    img.src = imgSrc;
  };

  const nextImage = () => {
    if (isAnimating || !hasMultipleImages) return;
    setIsAnimating(true);

    setTimeout(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % validImages.length);
    }, 200);

    setTimeout(() => {
      setIsAnimating(false);
    }, 1000);
  };

  const prevImage = () => {
    if (isAnimating || !hasMultipleImages) return;
    setIsAnimating(true);

    setTimeout(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex - 1 + validImages.length) % validImages.length);
    }, 200);

    setTimeout(() => {
      setIsAnimating(false);
    }, 1000);
  };

  const dynamicHeightClass = heightClasses[height];
    const heightClass = heightClasses[height];
  // Show loading state while images are being fetched
  if (isLoading) {
    return (
      <div className="relative w-full bg-amber-50">
      <div className={`relative w-full ${dynamicHeightClass} overflow-hidden bg-gradient-to-br from-orange-50 to-amber-100`}>
      <section 
        className={`relative overflow-hidden bg-gradient-to-r from-orange-600 to-orange-800 ${heightClass}`}
        role="banner"
        aria-label="Hero section - Loading"
      >
        <div className="absolute inset-0 bg-black/20" />

        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="text-center text-white px-4">
            <div className="animate-pulse mb-4">
              <div className="h-12 bg-white/20 rounded mb-4"></div>
              <div className="h-6 bg-white/20 rounded"></div>
            </div>
          </div>
        </div>
      </section>
      </div>
      </div>
    );
  }

  // If no valid images and no fallback, show a simple colored background
  if (!currentImage && !fallbackImage) {
    return (
      <div className="relative w-full bg-amber-50">
      <div className={`relative w-full ${dynamicHeightClass} overflow-hidden bg-gradient-to-br from-orange-50 to-amber-100`}>
      <section 
        className={`relative overflow-hidden bg-gradient-to-r from-orange-600 to-orange-800 ${heightClass}`}
        role="banner"
        aria-label="Hero section"
      >
        <div className="absolute inset-0 bg-black/20" />

        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">{title}</h1>
            {subtitle && (
              <p className="text-xl md:text-2xl text-orange-100">{subtitle}</p>
            )}
          </div>
        </div>
      </section>
      </div>
      </div>
    );
  }


  return (
    <div ref={heroRef} className="relative w-full bg-black">
      {/* Premium Full-Frame Cinematic Hero */}
      
      <div className="relative w-full h-[70vh] md:h-[80vh] lg:h-[90vh] rounded-t-lg sm:rounded-t-xl overflow-hidden">
        
        {/* Ultra-wide Background Image with Ken Burns Effect */}
        <div className="absolute inset-0 overflow-hidden">
          {currentImage && (
            <div 
              className={`absolute inset-0 transition-all duration-[2000ms] ease-out ${
                isAnimating ? 'opacity-0 scale-105 blur-sm' : 'opacity-100 scale-110 blur-0'
              }`}
              style={{
                animation: isAnimating ? 'none' : 'kenBurns 20s ease-in-out infinite alternate'
              }}
            >
              {currentImage?.imageUrl?.includes('.mp4') || currentImage?.imageUrl?.includes('.webm') || 
                 currentImage?.imageUrl?.includes('.mov') ? (
                  <video
                    key={currentImageIndex}
                    src={currentImage?.imageUrl}
                    className="absolute inset-0 w-full h-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                    onLoadedData={() => setImageLoaded(true)}
                  />
                ) : (
                  <FormattedImage
                    src={currentImage?.imageUrl || fallbackImage || '/images/temple-logo.jpeg'}
                    alt={currentImage?.altText || `${title} - Temple view`}
                    className="w-full h-full object-cover"
                    onLoad={() => setImageLoaded(true)}
                    onError={() => {
                      console.error('Failed to load hero image:', currentImage?.imageUrl || fallbackImage);
                      setImageLoaded(true);
                    }}
                  />
                )}
            </div>
          )}
          
          {/* Film grain texture overlay */}
          <div className="absolute inset-0 opacity-[0.08] mix-blend-overlay pointer-events-none z-20" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            animation: 'grain 8s steps(10) infinite'
          }}></div>
          
          {/* Subtle cinematic vignette - reduced opacity */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/30 z-10"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/15 via-transparent to-black/15 z-10"></div>
          <div className="absolute inset-0 z-10" style={{
            background: 'radial-gradient(ellipse 80% 60% at 50% 50%, transparent 0%, rgba(0,0,0,0.15) 70%, rgba(0,0,0,0.35) 100%)'
          }}></div>
          
          {/* Subtle corner darkening for depth */}
          <div className="absolute top-0 left-0 w-1/4 h-1/4 bg-gradient-to-br from-black/25 to-transparent z-10"></div>
          <div className="absolute top-0 right-0 w-1/4 h-1/4 bg-gradient-to-bl from-black/25 to-transparent z-10"></div>
        </div>


        {/* Premium Navigation Controls - Bottom right with enhanced glass morphism */}
        {hasMultipleImages && (
          <div className="absolute bottom-8 right-8 md:bottom-12 md:right-12 z-30 flex items-center gap-3 animate-float">
            <button
              onClick={prevImage}
              disabled={isAnimating}
              className={`${
                isAnimating ? 'cursor-not-allowed opacity-30' : 'cursor-pointer hover:bg-gradient-to-br hover:from-orange-600 hover:to-orange-700 hover:scale-110 hover:shadow-orange-500/50'
              } bg-black/30 backdrop-blur-xl border border-white/40 text-white p-3.5 rounded-xl shadow-2xl transition-all duration-300 hover:-translate-y-0.5`}
              aria-label="Previous image"
              data-testid="button-prev-image"
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={2.5} />
            </button>

            {/* Enhanced page indicator with glow */}
            <div className="bg-black/30 backdrop-blur-xl border border-white/40 px-5 py-3 rounded-xl shadow-2xl">
              <span className="text-white font-bold text-sm tracking-wider drop-shadow-lg">
                {currentImageIndex + 1} / {validImages.length}
              </span>
            </div>

            <button
              onClick={nextImage}
              disabled={isAnimating}
              className={`${
                isAnimating ? 'cursor-not-allowed opacity-30' : 'cursor-pointer hover:bg-gradient-to-br hover:from-orange-600 hover:to-orange-700 hover:scale-110 hover:shadow-orange-500/50'
              } bg-black/30 backdrop-blur-xl border border-white/40 text-white p-3.5 rounded-xl shadow-2xl transition-all duration-300 hover:-translate-y-0.5`}
              aria-label="Next image"
              data-testid="button-next-image"
            >
              <ChevronRight className="w-5 h-5" strokeWidth={2.5} />
            </button>
          </div>
        )}

        {/* Premium Film strip preview with enhanced effects */}
        {hasMultipleImages && (
          <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 z-30 flex items-center gap-2.5 animate-float" style={{ animationDelay: '0.5s' }}>
            {validImages.map((image, index) => {
              const isActive = index === currentImageIndex;
              return (
                <button
                  key={image.id || index}
                  onClick={() => {
                    if (index === currentImageIndex || isAnimating) return;
                    setIsAnimating(true);
                    setTimeout(() => setCurrentImageIndex(index), 300);
                    setTimeout(() => setIsAnimating(false), 1000);
                  }}
                  disabled={isAnimating}
                  className={`group relative overflow-hidden rounded-sm transition-all duration-500 ${
                    isActive 
                      ? 'ring-2 ring-orange-500 w-24 h-14 md:w-28 md:h-16 shadow-2xl shadow-orange-500/50 scale-110' 
                      : 'ring-1 ring-white/50 w-20 h-12 md:w-24 md:h-14 hover:ring-2 hover:ring-orange-400 hover:scale-105 shadow-xl hover:shadow-orange-400/30'
                  } ${isAnimating ? 'cursor-not-allowed opacity-40' : 'cursor-pointer'}`}
                  data-testid={`filmstrip-${index}`}
                >
                  <FormattedImage
                    src={image.imageUrl}
                    alt={image.altText || `Preview ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <div className={`absolute inset-0 transition-all duration-500 ${
                    isActive ? 'bg-gradient-to-t from-orange-500/30 to-transparent' : 'bg-black/50 group-hover:bg-black/30'
                  }`}></div>
                  
                  {/* Film perforation holes effect */}
                  <div className="absolute left-0 top-0 bottom-0 w-1 flex flex-col justify-around py-1">
                    <div className="w-1 h-1 bg-black/60 rounded-full"></div>
                    <div className="w-1 h-1 bg-black/60 rounded-full"></div>
                    <div className="w-1 h-1 bg-black/60 rounded-full"></div>
                  </div>
                  <div className="absolute right-0 top-0 bottom-0 w-1 flex flex-col justify-around py-1">
                    <div className="w-1 h-1 bg-black/60 rounded-full"></div>
                    <div className="w-1 h-1 bg-black/60 rounded-full"></div>
                    <div className="w-1 h-1 bg-black/60 rounded-full"></div>
                  </div>
                  
                  {isActive && (
                    <>
                      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-400 via-orange-500 to-orange-400 shadow-lg shadow-orange-500/50"></div>
                      <div className="absolute inset-0 ring-1 ring-inset ring-white/20"></div>
                    </>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Enhanced info bar with cinematic glow */}
      {currentImage?.title && (
        <div className="relative bg-gradient-to-r from-orange-900/30 via-orange-900/20 to-transparent px-8 md:px-16 lg:px-24 py-5 border-t border-orange-500/30 backdrop-blur-sm">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20"></div>
          <p className="relative text-orange-400 font-semibold text-sm uppercase tracking-[0.2em] drop-shadow-lg">
            <span className="inline-block animate-pulse-glow">{currentImage.title}</span>
            {currentImage.description && (
              <span className="text-white/70 font-normal ml-4 normal-case tracking-normal text-xs md:text-sm">
                {currentImage.description}
              </span>
            )}
          </p>
        </div>
      )}

      {/* Scrolling Ticker Messages - Enhanced Visibility */}
      {tickerMessages.length > 0 && (
        <div className="relative w-full overflow-hidden rounded-b-lg sm:rounded-b-xl bg-black shadow-2xl" data-testid="ticker-container">
          {tickerMessages.map((ticker, index) => (
            <div 
              key={ticker.id}
              className={`relative ${ticker.backgroundColor} ${ticker.textColor} py-4 md:py-5 overflow-hidden whitespace-nowrap shadow-inner`}
              data-testid={`ticker-${ticker.id}`}
              style={{ minHeight: '56px' }}
            >
              {/* Top gradient border */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-yellow-400/70 to-transparent"></div>
              
              {/* Scrolling content with better visibility */}
              <div 
                className={`inline-block animate-scroll-ticker ticker-speed-${ticker.speed || 50}`}
              >
                <span className="inline-block px-16 font-extrabold text-lg md:text-2xl tracking-wider" style={{ 
                  textShadow: '0 2px 8px rgba(0,0,0,0.6), 0 0 20px rgba(255,215,0,0.3)',
                  letterSpacing: '0.05em'
                }}>
                  ✦ {ticker.message}
                </span>
                <span className="inline-block px-16 font-extrabold text-lg md:text-2xl tracking-wider" style={{ 
                  textShadow: '0 2px 8px rgba(0,0,0,0.6), 0 0 20px rgba(255,215,0,0.3)',
                  letterSpacing: '0.05em'
                }}>
                  ✦ {ticker.message}
                </span>
                <span className="inline-block px-16 font-extrabold text-lg md:text-2xl tracking-wider" style={{ 
                  textShadow: '0 2px 8px rgba(0,0,0,0.6), 0 0 20px rgba(255,215,0,0.3)',
                  letterSpacing: '0.05em'
                }}>
                  ✦ {ticker.message}
                </span>
                <span className="inline-block px-16 font-extrabold text-lg md:text-2xl tracking-wider" style={{ 
                  textShadow: '0 2px 8px rgba(0,0,0,0.6), 0 0 20px rgba(255,215,0,0.3)',
                  letterSpacing: '0.05em'
                }}>
                  ✦ {ticker.message}
                </span>
              </div>
              
              {/* Bottom gradient border */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-yellow-400/70 to-transparent"></div>
            </div>
          ))}
        </div>
      )}
      
      <style>{`
        @keyframes kenBurns {
          0%, 100% { transform: scale(1.1) translate(0, 0); }
          50% { transform: scale(1.15) translate(-2%, -1%); }
        }
        
        @keyframes grain {
          0%, 100% { transform: translate(0, 0); }
          10% { transform: translate(-5%, -10%); }
          20% { transform: translate(-15%, 5%); }
          30% { transform: translate(7%, -25%); }
          40% { transform: translate(-5%, 25%); }
          50% { transform: translate(-15%, 10%); }
          60% { transform: translate(15%, 0%); }
          70% { transform: translate(0%, 15%); }
          80% { transform: translate(3%, 35%); }
          90% { transform: translate(-10%, 10%); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        
        @keyframes pulse-glow {
          0%, 100% { text-shadow: 0 0 10px rgba(251, 146, 60, 0.5); }
          50% { text-shadow: 0 0 20px rgba(251, 146, 60, 0.8), 0 0 30px rgba(251, 146, 60, 0.4); }
        }
        
        @keyframes scroll-ticker {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-33.333%); }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-pulse-glow {
          animation: pulse-glow 3s ease-in-out infinite;
        }
        
        .animate-scroll-ticker {
          animation: scroll-ticker 20s linear infinite;
          display: inline-block;
        }
        
        .ticker-speed-10 { animation-duration: 100s; }
        .ticker-speed-20 { animation-duration: 50s; }
        .ticker-speed-30 { animation-duration: 33s; }
        .ticker-speed-40 { animation-duration: 25s; }
        .ticker-speed-50 { animation-duration: 20s; }
        .ticker-speed-60 { animation-duration: 16s; }
        .ticker-speed-70 { animation-duration: 14s; }
        .ticker-speed-80 { animation-duration: 12s; }
        .ticker-speed-90 { animation-duration: 11s; }
        .ticker-speed-100 { animation-duration: 10s; }
        .ticker-speed-150 { animation-duration: 7s; }
        .ticker-speed-200 { animation-duration: 5s; }
      `}</style>
    </div>
  );
}