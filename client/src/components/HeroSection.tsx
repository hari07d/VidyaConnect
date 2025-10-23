import React, { useState, useEffect, useMemo, useRef } from "react";
import { Button } from "@/components/ui/button";
import TranslatedText from "@/components/TranslatedText";
import { formatImageUrl } from "@/lib/utils";
import { FormattedImage } from "@/components/ui/formatted-image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { HeroImage } from "@shared/schema";
import { ReactNode } from "react";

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


  // Ken Burns animation - different zoom/pan for each image
  const kenBurnsAnimations = [
    { from: 'scale(1) translate(0%, 0%)', to: 'scale(1.15) translate(-3%, -2%)' },
    { from: 'scale(1.1) translate(2%, 3%)', to: 'scale(1) translate(0%, 0%)' },
    { from: 'scale(1) translate(-2%, 2%)', to: 'scale(1.12) translate(1%, -1%)' },
    { from: 'scale(1.08) translate(0%, -2%)', to: 'scale(1) translate(2%, 1%)' },
  ];

  const currentAnimation = kenBurnsAnimations[currentImageIndex % kenBurnsAnimations.length];

  return (
    <div ref={heroRef} className="relative w-full bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100 overflow-hidden min-h-screen">
      {/* Ken Burns Effect Hero */}
      
      <div className="relative w-full min-h-screen flex items-center justify-center">
        
        {/* Animated Background Images */}
        <div className="absolute inset-0 overflow-hidden">
          {currentImage && (
            <div 
              className={`absolute inset-0 transition-opacity duration-[2000ms] ${
                isAnimating ? 'opacity-0' : 'opacity-100'
              }`}
              style={{
                animation: isAnimating ? 'none' : 'kenBurns 20s ease-in-out infinite alternate',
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
          
          {/* Elegant gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/70"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-orange-900/30 via-transparent to-amber-900/30"></div>
        </div>

        {/* Content Container */}
        <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-20 text-center">
          
          {/* Main Content */}
          <div className="space-y-8 mb-16">
            {/* Om Symbol */}
            <div 
              className="text-7xl md:text-8xl lg:text-9xl mb-8 inline-block"
              style={{
                animation: 'float 6s ease-in-out infinite',
                filter: 'drop-shadow(0 0 40px rgba(251, 191, 36, 0.6))',
              }}
            >
              🕉️
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-8xl font-bold text-white leading-tight mb-6 drop-shadow-2xl">
              {title ? (
                <span className="block">{title}</span>
              ) : (
                <TranslatedText textKey="heroTitle" as="span" className="block" />
              )}
            </h1>

            {/* Decorative divider */}
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-24 bg-gradient-to-r from-transparent to-orange-400"></div>
              <div className="w-3 h-3 rounded-full bg-orange-500 shadow-lg shadow-orange-500/50"></div>
              <div className="h-px w-24 bg-gradient-to-l from-transparent to-orange-400"></div>
            </div>

            <h2 className="text-2xl md:text-3xl lg:text-5xl font-light text-orange-100 mb-8">
              {subtitle ? (
                <span className="block">{subtitle}</span>
              ) : (
                <TranslatedText textKey="heroSubtitle" as="span" className="block" />
              )}
            </h2>

            {(description || !title) && (
              <p className="text-xl md:text-2xl text-white/95 max-w-4xl mx-auto leading-relaxed mb-10 drop-shadow-lg">
                {description ? (
                  <span className="block">{description}</span>
                ) : (
                  <TranslatedText textKey="heroDescription" as="span" className="block" />
                )}
              </p>
            )}

            {showButton && (
              <div className="pt-6">
                <Button 
                  size="lg" 
                  className="h-20 px-16 bg-orange-600 hover:bg-orange-700 text-white font-bold text-2xl shadow-2xl shadow-orange-900/50 hover:shadow-orange-900/70 hover:scale-110 transition-all duration-500 rounded-full"
                  data-testid="button-hero-cta"
                >
                  {buttonText ? buttonText : <TranslatedText textKey="heroCTA" />}
                </Button>
              </div>
            )}
          </div>

          {/* Image Thumbnails */}
          {hasMultipleImages && (
            <div className="flex items-center justify-center gap-4 flex-wrap max-w-4xl mx-auto">
              {validImages.map((image, index) => {
                const isActive = index === currentImageIndex;
                return (
                  <button
                    key={image.id || index}
                    onClick={() => {
                      if (index === currentImageIndex || isAnimating) return;
                      setIsAnimating(true);
                      setTimeout(() => setCurrentImageIndex(index), 500);
                      setTimeout(() => setIsAnimating(false), 2000);
                    }}
                    disabled={isAnimating}
                    className={`group relative overflow-hidden rounded-xl transition-all duration-500 ${
                      isActive 
                        ? 'ring-4 ring-orange-500 shadow-2xl shadow-orange-500/50 w-32 h-24 md:w-40 md:h-28' 
                        : 'ring-2 ring-white/30 hover:ring-orange-400 w-24 h-16 md:w-28 md:h-20 hover:scale-110'
                    } ${isAnimating ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
                    data-testid={`thumbnail-${index}`}
                  >
                    <FormattedImage
                      src={image.imageUrl}
                      alt={image.altText || `Thumbnail ${index + 1}`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-125"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t from-black/70 to-transparent transition-opacity duration-300 ${
                      isActive ? 'opacity-30' : 'opacity-60 group-hover:opacity-40'
                    }`}></div>
                    
                    {isActive && (
                      <div className="absolute inset-0 flex items-center justify-center bg-orange-500/20 backdrop-blur-sm">
                        <div className="w-3 h-3 rounded-full bg-orange-500 animate-pulse shadow-lg shadow-orange-500/50"></div>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Navigation Arrows - Side positioned */}
        {hasMultipleImages && (
          <>
            <button
              onClick={prevImage}
              disabled={isAnimating}
              className={`absolute left-6 md:left-12 top-1/2 -translate-y-1/2 z-30 ${
                isAnimating ? 'cursor-not-allowed opacity-20' : 'cursor-pointer hover:scale-125'
              } bg-white/20 backdrop-blur-lg border border-white/40 text-white p-4 md:p-5 rounded-full shadow-2xl transition-all duration-300 hover:bg-orange-600/80`}
              aria-label="Previous image"
              data-testid="button-prev-image"
            >
              <ChevronLeft className="w-8 h-8" strokeWidth={2.5} />
            </button>

            <button
              onClick={nextImage}
              disabled={isAnimating}
              className={`absolute right-6 md:right-12 top-1/2 -translate-y-1/2 z-30 ${
                isAnimating ? 'cursor-not-allowed opacity-20' : 'cursor-pointer hover:scale-125'
              } bg-white/20 backdrop-blur-lg border border-white/40 text-white p-4 md:p-5 rounded-full shadow-2xl transition-all duration-300 hover:bg-orange-600/80`}
              aria-label="Next image"
              data-testid="button-next-image"
            >
              <ChevronRight className="w-8 h-8" strokeWidth={2.5} />
            </button>
          </>
        )}

        {/* Progress indicator dots - Bottom */}
        {hasMultipleImages && (
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 bg-black/40 backdrop-blur-lg px-6 py-3 rounded-full border border-white/20">
            {validImages.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  if (index === currentImageIndex || isAnimating) return;
                  setIsAnimating(true);
                  setTimeout(() => setCurrentImageIndex(index), 500);
                  setTimeout(() => setIsAnimating(false), 2000);
                }}
                disabled={isAnimating}
                className={`transition-all duration-700 ${
                  index === currentImageIndex 
                    ? 'w-10 h-3 bg-orange-500 shadow-lg shadow-orange-500/50' 
                    : 'w-3 h-3 bg-white/50 hover:bg-white/90 hover:scale-125'
                } rounded-full ${isAnimating ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                aria-label={`Go to image ${index + 1}`}
                data-testid={`button-dot-${index}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* CSS Keyframes for Ken Burns effect */}
      <style>{`
        @keyframes kenBurns {
          0% {
            transform: ${currentAnimation.from};
          }
          100% {
            transform: ${currentAnimation.to};
          }
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
      `}</style>
    </div>
  );
}