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
    <div ref={heroRef} className="relative w-full bg-black overflow-hidden">
      {/* Cinematic Widescreen Hero */}
      
      {/* Letterbox bars */}
      <div className="absolute top-0 left-0 right-0 h-12 md:h-20 bg-black z-40"></div>
      <div className="absolute bottom-0 left-0 right-0 h-12 md:h-20 bg-black z-40"></div>
      
      <div className="relative w-full" style={{ aspectRatio: '21/9', minHeight: '70vh', maxHeight: '85vh' }}>
        
        {/* Ultra-wide Background Image */}
        <div className="absolute inset-0 overflow-hidden">
          {currentImage && (
            <div 
              className={`absolute inset-0 transition-all duration-1000 ${
                isAnimating ? 'opacity-0 scale-110' : 'opacity-100 scale-100'
              }`}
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
          
          {/* Cinematic vignette and gradients */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/80"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40"></div>
          <div className="absolute inset-0" style={{
            background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.6) 100%)'
          }}></div>
        </div>

        {/* Content - Positioned for cinematic effect */}
        <div className="absolute inset-0 flex items-end justify-start z-20 px-8 md:px-16 lg:px-24 pb-12 md:pb-16">
          
          <div className="max-w-4xl">
            
            {/* Om Symbol - Left aligned */}
            <div className="text-4xl md:text-5xl lg:text-6xl mb-4 opacity-90">🕉️</div>
            
            {/* Title - Large, cinematic */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-black text-white leading-[1.1] mb-4 tracking-tight drop-shadow-2xl">
              {title ? (
                <span className="block">{title}</span>
              ) : (
                <TranslatedText textKey="heroTitle" as="span" className="block" />
              )}
            </h1>

            {/* Subtitle with orange accent */}
            <h2 className="text-xl md:text-2xl lg:text-3xl font-light text-orange-400 mb-6">
              {subtitle ? (
                <span className="block">{subtitle}</span>
              ) : (
                <TranslatedText textKey="heroSubtitle" as="span" className="block" />
              )}
            </h2>

            {/* Description */}
            {(description || !title) && (
              <p className="text-base md:text-lg lg:text-xl text-white/90 max-w-2xl leading-relaxed mb-8">
                {description ? (
                  <span className="block">{description}</span>
                ) : (
                  <TranslatedText textKey="heroDescription" as="span" className="block" />
                )}
              </p>
            )}

            {/* CTA Button */}
            {showButton && (
              <div>
                <Button 
                  size="lg" 
                  className="h-14 px-10 bg-orange-600 hover:bg-orange-700 text-white font-bold text-lg shadow-2xl hover:shadow-orange-900/70 hover:scale-105 transition-all duration-300"
                  data-testid="button-hero-cta"
                >
                  {buttonText ? buttonText : <TranslatedText textKey="heroCTA" />}
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Navigation Controls - Bottom right corner */}
        {hasMultipleImages && (
          <div className="absolute bottom-8 right-8 md:bottom-12 md:right-12 z-30 flex items-center gap-3">
            {/* Prev/Next Buttons */}
            <button
              onClick={prevImage}
              disabled={isAnimating}
              className={`${
                isAnimating ? 'cursor-not-allowed opacity-30' : 'cursor-pointer hover:bg-orange-600'
              } bg-white/10 backdrop-blur-md border border-white/30 text-white p-3 rounded-lg shadow-xl transition-all duration-300`}
              aria-label="Previous image"
              data-testid="button-prev-image"
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={2.5} />
            </button>

            {/* Page indicator */}
            <div className="bg-white/10 backdrop-blur-md border border-white/30 px-4 py-3 rounded-lg">
              <span className="text-white font-bold text-sm">
                {currentImageIndex + 1} / {validImages.length}
              </span>
            </div>

            <button
              onClick={nextImage}
              disabled={isAnimating}
              className={`${
                isAnimating ? 'cursor-not-allowed opacity-30' : 'cursor-pointer hover:bg-orange-600'
              } bg-white/10 backdrop-blur-md border border-white/30 text-white p-3 rounded-lg shadow-xl transition-all duration-300`}
              aria-label="Next image"
              data-testid="button-next-image"
            >
              <ChevronRight className="w-5 h-5" strokeWidth={2.5} />
            </button>
          </div>
        )}

        {/* Film strip preview - Bottom left */}
        {hasMultipleImages && (
          <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 z-30 flex items-center gap-2">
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
                  className={`group relative overflow-hidden transition-all duration-300 ${
                    isActive 
                      ? 'ring-2 ring-orange-500 w-20 h-12 md:w-24 md:h-14' 
                      : 'ring-1 ring-white/40 w-16 h-10 md:w-20 md:h-12 hover:ring-orange-400 hover:scale-105'
                  } ${isAnimating ? 'cursor-not-allowed opacity-40' : 'cursor-pointer'}`}
                  data-testid={`filmstrip-${index}`}
                >
                  <FormattedImage
                    src={image.imageUrl}
                    alt={image.altText || `Preview ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <div className={`absolute inset-0 transition-opacity duration-300 ${
                    isActive ? 'bg-orange-500/20' : 'bg-black/40 group-hover:bg-black/20'
                  }`}></div>
                  
                  {isActive && (
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-orange-500"></div>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Info bar below letterbox */}
      {currentImage?.title && (
        <div className="bg-gradient-to-r from-orange-900/20 to-transparent px-8 md:px-16 lg:px-24 py-4 border-t border-orange-500/20">
          <p className="text-orange-400 font-semibold text-sm uppercase tracking-wider">
            {currentImage.title}
            {currentImage.description && (
              <span className="text-white/60 font-normal ml-3 normal-case tracking-normal">
                {currentImage.description}
              </span>
            )}
          </p>
        </div>
      )}
    </div>
  );
}