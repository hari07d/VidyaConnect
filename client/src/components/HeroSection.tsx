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


  return (
    <div ref={heroRef} className="relative w-full bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100 overflow-hidden min-h-screen py-16 md:py-20">
      {/* Floating Cards Parallax Hero */}
      
      <div className="container mx-auto px-4 relative">
        
        {/* Centered Content - Above the cards */}
        <div className="relative z-30 text-center mb-16 md:mb-20">
          <div className="text-7xl md:text-8xl mb-6 animate-pulse">🕉️</div>
          
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-orange-800 mb-4 leading-tight">
            {title ? (
              <span className="block">{title}</span>
            ) : (
              <TranslatedText textKey="heroTitle" as="span" className="block" />
            )}
          </h1>

          <h2 className="text-2xl md:text-3xl lg:text-4xl text-orange-700 font-light mb-6">
            {subtitle ? (
              <span className="block">{subtitle}</span>
            ) : (
              <TranslatedText textKey="heroSubtitle" as="span" className="block" />
            )}
          </h2>

          {(description || !title) && (
            <p className="text-lg md:text-xl text-orange-900/80 max-w-3xl mx-auto mb-8">
              {description ? (
                <span className="block">{description}</span>
              ) : (
                <TranslatedText textKey="heroDescription" as="span" className="block" />
              )}
            </p>
          )}

          {showButton && (
            <Button 
              size="lg" 
              className="h-16 px-12 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xl shadow-2xl hover:scale-110 transition-all duration-300"
              data-testid="button-hero-cta"
            >
              {buttonText ? buttonText : <TranslatedText textKey="heroCTA" />}
            </Button>
          )}
        </div>

        {/* Floating Cards Container */}
        <div className="relative w-full max-w-6xl mx-auto" style={{ minHeight: '600px' }}>
          {validImages.map((image, index) => {
            const isActive = index === currentImageIndex;
            
            // Create different positions and depths for each card
            const positions = [
              { left: '5%', top: '10%', rotation: -3, scale: 1.0, zIndex: 24 },
              { left: '55%', top: '5%', rotation: 2, scale: 0.95, zIndex: 23 },
              { left: '25%', top: '35%', rotation: -2, scale: 0.9, zIndex: 22 },
              { left: '65%', top: '40%', rotation: 3, scale: 0.85, zIndex: 21 },
            ];
            
            const position = positions[index % positions.length];
            const parallaxOffset = scrollY * (20 + index * 5);
            
            return (
              <button
                key={image.id || index}
                onClick={() => {
                  if (index === currentImageIndex || isAnimating) return;
                  setIsAnimating(true);
                  setTimeout(() => setCurrentImageIndex(index), 300);
                  setTimeout(() => setIsAnimating(false), 800);
                }}
                disabled={isAnimating}
                className={`absolute transition-all duration-700 cursor-pointer group ${
                  isAnimating ? 'pointer-events-none' : ''
                }`}
                style={{
                  left: position.left,
                  top: position.top,
                  transform: `
                    translateY(${parallaxOffset}px) 
                    rotate(${position.rotation}deg) 
                    scale(${isActive ? 1.05 : position.scale})
                  `,
                  zIndex: isActive ? 25 : position.zIndex,
                  width: '45%',
                  maxWidth: '500px',
                }}
                aria-label={`View image ${index + 1}: ${image.title || 'Temple view'}`}
                data-testid={`float-card-${index}`}
              >
                <div className={`relative rounded-2xl overflow-hidden shadow-2xl transition-all duration-500 ${
                  isActive 
                    ? 'ring-4 ring-orange-500 shadow-orange-500/50' 
                    : 'hover:ring-4 hover:ring-orange-300 hover:shadow-orange-300/30'
                }`}>
                  {/* Card aspect ratio container */}
                  <div className="relative pb-[75%]">
                    <FormattedImage
                      src={image.imageUrl}
                      alt={image.altText || `Temple view ${index + 1}`}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      onLoad={() => setImageLoaded(true)}
                    />
                    
                    {/* Gradient overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition-opacity duration-500 ${
                      isActive ? 'opacity-40' : 'opacity-70 group-hover:opacity-50'
                    }`}></div>

                    {/* Card number badge */}
                    <div className="absolute top-4 left-4 bg-orange-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
                      {index + 1}
                    </div>

                    {/* Active badge */}
                    {isActive && (
                      <div className="absolute top-4 right-4 bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg animate-pulse">
                        Active
                      </div>
                    )}

                    {/* Title on hover or active */}
                    <div className={`absolute bottom-0 left-0 right-0 p-6 text-white transform transition-all duration-500 ${
                      isActive ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100'
                    }`}>
                      {image.title && (
                        <h3 className="text-xl md:text-2xl font-bold drop-shadow-lg mb-1">
                          {image.title}
                        </h3>
                      )}
                      {image.description && (
                        <p className="text-sm md:text-base text-white/90 drop-shadow-md">
                          {image.description}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Navigation Controls */}
        {hasMultipleImages && (
          <div className="relative z-30 flex items-center justify-center gap-6 mt-16">
            <button
              onClick={prevImage}
              disabled={isAnimating}
              className={`${
                isAnimating ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:scale-110'
              } bg-orange-600 hover:bg-orange-700 text-white p-4 rounded-full shadow-xl transition-all duration-300`}
              aria-label="Previous image"
              data-testid="button-prev-image"
            >
              <ChevronLeft className="w-6 h-6" strokeWidth={3} />
            </button>
            
            <div className="flex space-x-3">
              {validImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    if (index === currentImageIndex || isAnimating) return;
                    setIsAnimating(true);
                    setTimeout(() => setCurrentImageIndex(index), 300);
                    setTimeout(() => setIsAnimating(false), 800);
                  }}
                  disabled={isAnimating}
                  className={`transition-all duration-500 ${
                    index === currentImageIndex 
                      ? 'w-12 h-4 bg-orange-600 shadow-lg' 
                      : 'w-4 h-4 bg-orange-300 hover:bg-orange-400'
                  } rounded-full ${isAnimating ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                  aria-label={`Go to image ${index + 1}`}
                  data-testid={`button-dot-${index}`}
                />
              ))}
            </div>

            <button
              onClick={nextImage}
              disabled={isAnimating}
              className={`${
                isAnimating ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:scale-110'
              } bg-orange-600 hover:bg-orange-700 text-white p-4 rounded-full shadow-xl transition-all duration-300`}
              aria-label="Next image"
              data-testid="button-next-image"
            >
              <ChevronRight className="w-6 h-6" strokeWidth={3} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}