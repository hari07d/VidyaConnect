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
      {/* Split Screen Layout */}
      <div className="relative w-full min-h-[600px] md:min-h-[700px] lg:min-h-[800px] flex flex-col lg:flex-row overflow-hidden">
        
        {/* Left Side - Hero Image (60% on desktop) */}
        <div className="relative w-full lg:w-[60%] h-[400px] lg:h-auto overflow-hidden">
          {currentImage && (
            <>
              <div 
                className={`absolute inset-0 transition-all duration-1000 ${
                  isAnimating 
                    ? visualEffect === 'zoom' ? 'scale-125 opacity-40' 
                    : visualEffect === 'slide' ? 'translate-x-8 opacity-40'
                    : visualEffect === 'rotate' ? 'rotate-1 scale-105 opacity-40'
                    : visualEffect === 'blur' ? 'scale-105 opacity-30'
                    : visualEffect === 'spiral' ? 'rotate-12 scale-110 opacity-35'
                    : visualEffect === 'ripple' ? 'scale-150 opacity-25'
                    : visualEffect === 'wave' ? 'skew-x-3 scale-105 opacity-40'
                    : visualEffect === 'crystal' ? 'scale-110 rotate-2 opacity-30'
                    : visualEffect === 'phoenix' ? 'scale-120 rotate-6 opacity-20'
                    : 'scale-110 opacity-50'
                    : 'scale-100 opacity-100'
                }`}
                style={{
                  transform: `translateY(${scrollY * 50}px) scale(${1 + scrollY * 0.1})`
                }}
              >
                {currentImage?.imageUrl?.includes('.mp4') || currentImage?.imageUrl?.includes('.webm') || 
                   currentImage?.imageUrl?.includes('.mov') ? (
                    <video
                      key={currentImageIndex}
                      src={currentImage?.imageUrl}
                      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${fadeClass}`}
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
                      className="w-full h-full object-cover transition-all duration-1000"
                      onLoad={() => setImageLoaded(true)}
                      onError={() => {
                        console.error('Failed to load hero image:', currentImage?.imageUrl || fallbackImage);
                        setImageLoaded(true);
                      }}
                    />
                  )}
              </div>

              {/* Elegant gradient overlay for split screen */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/10 to-orange-900/30 lg:to-orange-900/60"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent lg:from-transparent"></div>

              {/* Navigation controls for split screen */}
              {hasMultipleImages && (
                <>
                  <button
                    onClick={prevImage}
                    disabled={isAnimating}
                    className={`absolute left-4 top-1/2 transform -translate-y-1/2 z-30 ${
                      isAnimating ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:scale-110'
                    } bg-black/50 backdrop-blur-sm hover:bg-black/70 text-white p-3 rounded-full shadow-lg border border-white/20 transition-all duration-300`}
                    aria-label="Previous image"
                    data-testid="button-prev-image"
                  >
                    <ChevronLeft className="w-6 h-6" strokeWidth={3} />
                  </button>

                  <button
                    onClick={nextImage}
                    disabled={isAnimating}
                    className={`absolute right-4 top-1/2 transform -translate-y-1/2 z-30 ${
                      isAnimating ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:scale-110'
                    } bg-black/50 backdrop-blur-sm hover:bg-black/70 text-white p-3 rounded-full shadow-lg border border-white/20 transition-all duration-300`}
                    aria-label="Next image"
                    data-testid="button-next-image"
                  >
                    <ChevronRight className="w-6 h-6" strokeWidth={3} />
                  </button>

                  {/* Image dots - positioned at bottom */}
                  <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-30 flex space-x-3 bg-black/40 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10 shadow-lg">
                    {validImages.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          if (index === currentImageIndex || isAnimating) return;
                          setIsAnimating(true);
                          setTimeout(() => setCurrentImageIndex(index), 200);
                          setTimeout(() => setIsAnimating(false), 1000);
                        }}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${
                          index === currentImageIndex 
                            ? 'bg-gradient-to-r from-orange-500 to-yellow-500 scale-125 ring-2 ring-white shadow-lg' 
                            : 'bg-white/70 hover:bg-gradient-to-r hover:from-orange-400 hover:to-yellow-400 hover:scale-110'
                        } ${isAnimating ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                        aria-label={`Go to image ${index + 1}`}
                        disabled={isAnimating}
                        data-testid={`button-dot-${index}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </>
          )}
        </div>

        {/* Right Side - Content (40% on desktop) */}
        <div 
          className="relative w-full lg:w-[40%] bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 flex items-center justify-center px-6 py-12 lg:py-16"
          style={{
            transform: `translateY(${scrollY * -30}px)`
          }}
        >
          {/* Decorative elements */}
          <div className="absolute top-8 right-8 text-6xl opacity-10">🕉️</div>
          <div className="absolute bottom-8 left-8 text-6xl opacity-10">🪷</div>
          
          <div className="relative z-10 max-w-lg space-y-6">
            {/* Decorative divider */}
            <div className="relative h-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t-2 border-orange-300"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="bg-amber-50 px-4 text-4xl text-orange-600">🕉️</span>
              </div>
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-orange-800 leading-tight">
              {title ? (
                <span className="block">{title}</span>
              ) : (
                <TranslatedText textKey="heroTitle" as="span" className="block" />
              )}
            </h1>

            <h2 className="text-xl md:text-2xl lg:text-3xl text-orange-700 font-semibold">
              {subtitle ? (
                <span className="block">{subtitle}</span>
              ) : (
                <TranslatedText textKey="heroSubtitle" as="span" className="block" />
              )}
            </h2>

            {(description || !title) && (
              <p className="text-base md:text-lg leading-relaxed text-orange-900/80">
                {description ? (
                  <span className="block">{description}</span>
                ) : (
                  <TranslatedText textKey="heroDescription" as="span" className="block" />
                )}
              </p>
            )}

            {showButton && (
              <div className="flex flex-col items-start gap-4 pt-4">
                <Button 
                  size="lg" 
                  className="h-14 px-8 bg-orange-600 hover:bg-orange-700 text-white font-bold text-lg shadow-xl border border-orange-300/20 hover:scale-105 transition-transform"
                  data-testid="button-hero-cta"
                >
                  {buttonText ? buttonText : <TranslatedText textKey="heroCTA" />}
                </Button>
                <div className="text-orange-700 italic font-medium text-base">
                  <TranslatedText textKey="spiritualJourneyBegins" />
                </div>
              </div>
            )}

            {/* Decorative bottom accent */}
            <div className="pt-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-gradient-to-r from-orange-300 to-transparent"></div>
              <span className="text-orange-500 text-2xl">✨</span>
              <div className="h-px flex-1 bg-gradient-to-l from-orange-300 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}