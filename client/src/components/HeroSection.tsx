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
    <div ref={heroRef} className="relative w-full bg-gradient-to-br from-amber-50 to-orange-50">
      {/* Full-Width Minimalist Hero */}
      <div className="relative w-full h-[70vh] min-h-[600px] max-h-[900px] overflow-hidden">
        
        {/* Background Image */}
        {currentImage && (
          <div 
            className={`absolute inset-0 transition-opacity duration-1000 ${
              isAnimating ? 'opacity-0' : 'opacity-100'
            }`}
            style={{
              transform: `translateY(${scrollY * 30}px) scale(${1 + scrollY * 0.05})`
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

        {/* Minimalist Gradient Overlay - Very subtle */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/50"></div>
        
        {/* Centered Content */}
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <div className="text-center text-white px-6 max-w-4xl space-y-6">
            
            {/* Om Symbol */}
            <div className="text-7xl md:text-8xl mb-4 animate-pulse">🕉️</div>
            
            {/* Main Title */}
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight leading-tight drop-shadow-2xl">
              {title ? (
                <span className="block">{title}</span>
              ) : (
                <TranslatedText textKey="heroTitle" as="span" className="block" />
              )}
            </h1>

            {/* Subtitle */}
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-light text-orange-100 drop-shadow-lg">
              {subtitle ? (
                <span className="block">{subtitle}</span>
              ) : (
                <TranslatedText textKey="heroSubtitle" as="span" className="block" />
              )}
            </h2>

            {/* Description */}
            {(description || !title) && (
              <p className="text-lg md:text-xl leading-relaxed text-white/90 max-w-2xl mx-auto drop-shadow-md">
                {description ? (
                  <span className="block">{description}</span>
                ) : (
                  <TranslatedText textKey="heroDescription" as="span" className="block" />
                )}
              </p>
            )}

            {/* CTA Button */}
            {showButton && (
              <div className="pt-6">
                <Button 
                  size="lg" 
                  className="h-16 px-10 bg-white/95 hover:bg-white text-orange-700 font-bold text-xl shadow-2xl border-2 border-white/50 hover:scale-110 transition-all duration-300 backdrop-blur-sm"
                  data-testid="button-hero-cta"
                >
                  {buttonText ? buttonText : <TranslatedText textKey="heroCTA" />}
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Navigation Controls - Minimalist */}
        {hasMultipleImages && (
          <>
            <button
              onClick={prevImage}
              disabled={isAnimating}
              className={`absolute left-4 md:left-8 top-1/2 transform -translate-y-1/2 z-30 ${
                isAnimating ? 'cursor-not-allowed opacity-30' : 'cursor-pointer hover:scale-110 opacity-60 hover:opacity-100'
              } bg-white/10 backdrop-blur-md hover:bg-white/20 text-white p-3 rounded-full shadow-lg transition-all duration-300`}
              aria-label="Previous image"
              data-testid="button-prev-image"
            >
              <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" strokeWidth={2} />
            </button>

            <button
              onClick={nextImage}
              disabled={isAnimating}
              className={`absolute right-4 md:right-8 top-1/2 transform -translate-y-1/2 z-30 ${
                isAnimating ? 'cursor-not-allowed opacity-30' : 'cursor-pointer hover:scale-110 opacity-60 hover:opacity-100'
              } bg-white/10 backdrop-blur-md hover:bg-white/20 text-white p-3 rounded-full shadow-lg transition-all duration-300`}
              aria-label="Next image"
              data-testid="button-next-image"
            >
              <ChevronRight className="w-6 h-6 md:w-8 md:h-8" strokeWidth={2} />
            </button>

            {/* Minimalist Dots */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 flex space-x-2 md:space-x-3">
              {validImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    if (index === currentImageIndex || isAnimating) return;
                    setIsAnimating(true);
                    setTimeout(() => setCurrentImageIndex(index), 300);
                    setTimeout(() => setIsAnimating(false), 1000);
                  }}
                  className={`rounded-full transition-all duration-500 ${
                    index === currentImageIndex 
                      ? 'w-10 md:w-12 h-2 md:h-3 bg-white shadow-lg' 
                      : 'w-2 md:w-3 h-2 md:h-3 bg-white/50 hover:bg-white/80'
                  } ${isAnimating ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                  aria-label={`Go to image ${index + 1}`}
                  disabled={isAnimating}
                  data-testid={`button-dot-${index}`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}